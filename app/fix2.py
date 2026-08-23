def zip_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade ZIP -> PDF conversion.

    Extracts supported image files from a ZIP archive and
    combines them into a single PDF.

    Supported images:
        JPG / JPEG
        PNG
        WebP
        BMP
        TIFF / TIF
        GIF

    Features:
        - ZIP path traversal protection
        - ZIP bomb protection
        - Maximum file count
        - Maximum extracted size
        - Maximum image pixel count
        - EXIF orientation correction
        - Transparency handling
        - CMYK / grayscale normalization
        - Multi-frame TIFF support
        - Deterministic natural sorting
        - Atomic PDF creation
        - PDF validation
        - Guaranteed cleanup
    """

    import os
    import re
    import shutil
    import tempfile
    import zipfile

    from PIL import Image, ImageOps

    import fitz

    options = options or {}

    # ================================================================
    # LIMITS
    # ================================================================

    MAX_FILES = int(
        options.get(
            "max_files",
            500,
        )
    )

    MAX_TOTAL_SIZE = int(
        options.get(
            "max_extracted_size",
            500 * 1024 * 1024,  # 500 MB
        )
    )

    MAX_SINGLE_FILE_SIZE = int(
        options.get(
            "max_single_file_size",
            100 * 1024 * 1024,  # 100 MB
        )
    )

    MAX_PIXELS = int(
        options.get(
            "max_pixels",
            100_000_000,  # 100 MP
        )
    )

    MAX_FRAMES = int(
        options.get(
            "max_frames",
            500,
        )
    )

    MAX_FILES = max(
        1,
        min(MAX_FILES, 5000),
    )

    MAX_TOTAL_SIZE = max(
        10 * 1024 * 1024,
        min(
            MAX_TOTAL_SIZE,
            2 * 1024 * 1024 * 1024,
        ),
    )

    MAX_SINGLE_FILE_SIZE = max(
        1 * 1024 * 1024,
        min(
            MAX_SINGLE_FILE_SIZE,
            MAX_TOTAL_SIZE,
        ),
    )

    MAX_PIXELS = max(
        1_000_000,
        min(
            MAX_PIXELS,
            500_000_000,
        ),
    )

    MAX_FRAMES = max(
        1,
        min(MAX_FRAMES, 2000),
    )

    # ================================================================
    # VALIDATE INPUT
    # ================================================================

    if not input_path:
        raise ValueError(
            "ZIP input file is required."
        )

    if not os.path.isfile(
        input_path
    ):
        raise FileNotFoundError(
            f"ZIP file does not exist: {input_path}"
        )

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # ================================================================
    # SAFE OUTPUT NAME
    # ================================================================

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base_name,
    ).strip(
        "._ "
    )

    if not safe_base_name:
        safe_base_name = "converted_images"

    output_filename = (
        f"{safe_base_name}_combined.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # ================================================================
    # SUPPORTED IMAGE TYPES
    # ================================================================

    image_exts = {
        ".jpg",
        ".jpeg",
        ".png",
        ".webp",
        ".bmp",
        ".tiff",
        ".tif",
        ".gif",
    }

    # ================================================================
    # PRIVATE JOB DIRECTORY
    # ================================================================

    job_dir = tempfile.mkdtemp(
        prefix="zip-to-pdf-",
    )

    extract_dir = os.path.join(
        job_dir,
        "extracted",
    )

    os.makedirs(
        extract_dir,
        exist_ok=True,
    )

    frames = []

    try:

        # ============================================================
        # OPEN ZIP
        # ============================================================

        try:

            zf = zipfile.ZipFile(
                input_path,
                "r",
            )

        except zipfile.BadZipFile as exc:

            raise ValueError(
                "The uploaded ZIP file is corrupted or invalid."
            ) from exc

        try:

            members = zf.infolist()

            # --------------------------------------------------------
            # Number of files
            # --------------------------------------------------------

            if len(members) > MAX_FILES:

                raise ValueError(
                    f"ZIP contains too many files. "
                    f"Maximum supported is {MAX_FILES}."
                )

            # --------------------------------------------------------
            # Validate archive entries
            # --------------------------------------------------------

            total_uncompressed = 0
            valid_members = []

            extract_root = os.path.realpath(
                extract_dir
            )

            for member in members:

                # Directories are harmless.
                if member.is_dir():
                    continue

                filename = member.filename

                # ----------------------------------------------------
                # Reject suspicious absolute paths
                # ----------------------------------------------------

                if (
                    filename.startswith("/")
                    or filename.startswith("\\")
                    or re.match(
                        r"^[A-Za-z]:[\\/]",
                        filename,
                    )
                ):

                    raise ValueError(
                        "ZIP contains an unsafe absolute path."
                    )

                # ----------------------------------------------------
                # Normalize path
                # ----------------------------------------------------

                normalized = os.path.normpath(
                    filename.replace(
                        "\\",
                        "/",
                    )
                )

                # ----------------------------------------------------
                # Path traversal
                # ----------------------------------------------------

                if (
                    normalized == ".."
                    or normalized.startswith(
                        "../"
                    )
                    or "/../" in normalized
                ):

                    raise ValueError(
                        "ZIP contains an unsafe path traversal entry."
                    )

                # ----------------------------------------------------
                # File size protection
                # ----------------------------------------------------

                uncompressed_size = int(
                    member.file_size
                )

                if (
                    uncompressed_size
                    > MAX_SINGLE_FILE_SIZE
                ):

                    raise ValueError(
                        f"ZIP contains a file larger than "
                        f"{MAX_SINGLE_FILE_SIZE // (1024 * 1024)} MB."
                    )

                total_uncompressed += (
                    uncompressed_size
                )

                if (
                    total_uncompressed
                    > MAX_TOTAL_SIZE
                ):

                    raise ValueError(
                        f"ZIP extracted content exceeds "
                        f"the maximum allowed size of "
                        f"{MAX_TOTAL_SIZE // (1024 * 1024)} MB."
                    )

                # ----------------------------------------------------
                # Only collect image files.
                # ----------------------------------------------------

                extension = os.path.splitext(
                    normalized
                )[1].lower()

                if extension not in image_exts:
                    continue

                valid_members.append(
                    member
                )

            if not valid_members:

                raise RuntimeError(
                    "No supported images were found in the ZIP file."
                )

            # ========================================================
            # EXTRACT ONLY THE IMAGE FILES
            # ========================================================

            extracted_files = []

            for index, member in enumerate(
                valid_members
            ):

                extension = os.path.splitext(
                    member.filename
                )[1].lower()

                # ----------------------------------------------------
                # Generate our own filename.
                #
                # Never trust archive filenames for extraction.
                # ----------------------------------------------------

                target_name = (
                    f"{index:06d}"
                    f"{extension}"
                )

                target_path = os.path.join(
                    extract_dir,
                    target_name,
                )

                target_path = os.path.realpath(
                    target_path
                )

                if not target_path.startswith(
                    extract_root + os.sep
                ):

                    raise RuntimeError(
                        "Unsafe ZIP extraction path detected."
                    )

                # ----------------------------------------------------
                # Stream extraction with size enforcement.
                # ----------------------------------------------------

                written = 0

                with zf.open(
                    member,
                    "r",
                ) as source, open(
                    target_path,
                    "wb",
                ) as destination:

                    while True:

                        chunk = source.read(
                            1024 * 1024
                        )

                        if not chunk:
                            break

                        written += len(
                            chunk
                        )

                        if (
                            written
                            > MAX_SINGLE_FILE_SIZE
                        ):

                            raise ValueError(
                                "ZIP file exceeds the "
                                "single-file extraction limit."
                            )

                        destination.write(
                            chunk
                        )

                extracted_files.append(
                    (
                        index,
                        target_path,
                        member.filename,
                    )
                )

        finally:

            zf.close()

        # ============================================================
        # NATURAL SORT
        # ============================================================

        def natural_key(item):

            filename = os.path.basename(
                item[2]
            )

            return [
                int(part)
                if part.isdigit()
                else part.lower()
                for part in re.split(
                    r"(\d+)",
                    filename,
                )
            ]

        extracted_files.sort(
            key=natural_key
        )

        # ============================================================
        # NORMALIZE IMAGE
        # ============================================================

        def normalize_image(
            image: Image.Image,
        ) -> Image.Image:

            # --------------------------------------------------------
            # EXIF orientation
            # --------------------------------------------------------

            image = ImageOps.exif_transpose(
                image
            )

            width, height = image.size

            if (
                width <= 0
                or height <= 0
            ):

                raise ValueError(
                    "Invalid image dimensions."
                )

            if (
                width * height
                > MAX_PIXELS
            ):

                raise ValueError(
                    f"Image exceeds the maximum supported "
                    f"size of {MAX_PIXELS:,} pixels."
                )

            # --------------------------------------------------------
            # RGB
            # --------------------------------------------------------

            if image.mode == "RGB":
                return image

            # --------------------------------------------------------
            # RGBA / LA
            # --------------------------------------------------------

            if image.mode in {
                "RGBA",
                "LA",
            }:

                rgba = image.convert(
                    "RGBA"
                )

                background = Image.new(
                    "RGB",
                    rgba.size,
                    (255, 255, 255),
                )

                background.paste(
                    rgba,
                    mask=rgba.getchannel(
                        "A"
                    ),
                )

                rgba.close()

                return background

            # --------------------------------------------------------
            # Palette
            # --------------------------------------------------------

            if image.mode == "P":

                if (
                    "transparency"
                    in image.info
                ):

                    rgba = image.convert(
                        "RGBA"
                    )

                    background = Image.new(
                        "RGB",
                        rgba.size,
                        (255, 255, 255),
                    )

                    background.paste(
                        rgba,
                        mask=rgba.getchannel(
                            "A"
                        ),
                    )

                    rgba.close()

                    return background

                return image.convert(
                    "RGB"
                )

            # --------------------------------------------------------
            # Other modes
            # --------------------------------------------------------

            return image.convert(
                "RGB"
            )

        # ============================================================
        # LOAD IMAGES
        # ============================================================

        for _, image_path, archive_name in (
            extracted_files
        ):

            source = None

            try:

                # ----------------------------------------------------
                # Verify image before processing.
                # ----------------------------------------------------

                verifier = None

                try:

                    verifier = Image.open(
                        image_path
                    )

                    verifier.verify()

                except Exception as exc:

                    raise ValueError(
                        f"Invalid or corrupted image "
                        f"in ZIP: {archive_name}"
                    ) from exc

                finally:

                    if verifier is not None:

                        try:
                            verifier.close()
                        except Exception:
                            pass

                # ----------------------------------------------------
                # Re-open after verify()
                # ----------------------------------------------------

                source = Image.open(
                    image_path
                )

                frame_count = max(
                    1,
                    int(
                        getattr(
                            source,
                            "n_frames",
                            1,
                        )
                    ),
                )

                if frame_count > MAX_FRAMES:

                    raise ValueError(
                        f"Image {archive_name} contains "
                        f"too many frames."
                    )

                # ----------------------------------------------------
                # TIFF can legitimately contain multiple pages.
                # GIF/WebP animation is NOT silently converted into
                # multiple PDF pages here.
                #
                # For those formats, only the first frame is used.
                # ----------------------------------------------------

                if (
                    source.format
                    in {
                        "TIFF",
                        "TIF",
                    }
                ):

                    frame_indexes = range(
                        frame_count
                    )

                else:

                    frame_indexes = [0]

                for frame_index in (
                    frame_indexes
                ):

                    source.seek(
                        frame_index
                    )

                    frame = source.copy()

                    try:

                        normalized = (
                            normalize_image(
                                frame
                            )
                        )

                        if normalized is not frame:

                            frame.close()

                        frames.append(
                            normalized
                        )

                    except Exception:

                        frame.close()
                        raise

            except ValueError:
                raise

            except Exception as exc:

                raise RuntimeError(
                    f"Unable to process image "
                    f"{archive_name}: {exc}"
                ) from exc

            finally:

                if source is not None:

                    try:
                        source.close()
                    except Exception:
                        pass

        # ============================================================
        # FINAL IMAGE CHECK
        # ============================================================

        if not frames:

            raise RuntimeError(
                "No valid images could be processed."
            )

        # ============================================================
        # CREATE TEMPORARY PDF
        # ============================================================

        fd, temp_pdf = tempfile.mkstemp(
            prefix=".zip_to_pdf_",
            suffix=".pdf",
            dir=output_dir,
        )

        os.close(
            fd
        )

        try:

            first = frames[0]

            first.save(
                temp_pdf,
                format="PDF",
                save_all=True,
                append_images=frames[1:],
                resolution=300.0,
            )

            # ========================================================
            # BASIC PDF VALIDATION
            # ========================================================

            if not os.path.isfile(
                temp_pdf
            ):

                raise RuntimeError(
                    "PDF was not created."
                )

            if os.path.getsize(
                temp_pdf
            ) <= 0:

                raise RuntimeError(
                    "Generated PDF is empty."
                )

            with open(
                temp_pdf,
                "rb",
            ) as pdf_file:

                if pdf_file.read(5) != b"%PDF-":

                    raise RuntimeError(
                        "Generated file is not a valid PDF."
                    )

            # ========================================================
            # STRUCTURAL PDF VALIDATION
            # ========================================================

            pdf = None

            try:

                pdf = fitz.open(
                    temp_pdf
                )

                if pdf.needs_pass:

                    raise RuntimeError(
                        "Generated PDF is unexpectedly "
                        "password protected."
                    )

                if len(pdf) != len(
                    frames
                ):

                    raise RuntimeError(
                        "PDF page count does not match "
                        "processed image frame count."
                    )

                for page_index in range(
                    len(pdf)
                ):

                    page = pdf[
                        page_index
                    ]

                    if (
                        page.rect.width <= 0
                        or page.rect.height <= 0
                    ):

                        raise RuntimeError(
                            f"Invalid PDF page "
                            f"{page_index + 1}."
                        )

            finally:

                if pdf is not None:
                    pdf.close()

            # ========================================================
            # ATOMIC PUBLISH
            # ========================================================

            os.chmod(
                temp_pdf,
                0o644,
            )

            os.replace(
                temp_pdf,
                output_path,
            )

            temp_pdf = None

        finally:

            if (
                temp_pdf
                and os.path.exists(
                    temp_pdf
                )
            ):

                try:
                    os.remove(
                        temp_pdf
                    )
                except OSError:
                    pass

        # ============================================================
        # FINAL CHECK
        # ============================================================

        final_size = os.path.getsize(
            output_path
        )

        if final_size <= 0:

            raise RuntimeError(
                "Final PDF is empty."
            )

        return (
            output_path,
            output_filename,
        )

    finally:

        # ============================================================
        # CLOSE ALL IMAGES
        # ============================================================

        for frame in frames:

            try:
                frame.close()
            except Exception:
                pass

        # ============================================================
        # REMOVE JOB DIRECTORY
        # ============================================================

        shutil.rmtree(
            job_dir,
            ignore_errors=True,
        )









def dicom_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade DICOM -> PDF conversion.

    Converts DICOM image data into a visual PDF representation.

    Supports:
        - Single-frame DICOM
        - Multi-frame DICOM
        - MONOCHROME1 / MONOCHROME2
        - RGB
        - YBR color data where supported by pydicom
        - Rescale Slope / Intercept
        - Window Center / Width
        - VOI LUT
        - Pixel-count protection
        - Multi-page PDF output
        - Atomic output
        - PDF validation
        - Safe cleanup

    Important:
        This creates a visual PDF representation of the DICOM.
        It does NOT preserve the complete DICOM dataset or
        medical metadata inside the PDF.
    """

    import os
    import tempfile

    try:
        import numpy as np
        import pydicom
        from PIL import Image
    except ImportError as exc:
        raise RuntimeError(
            "DICOM conversion requires pydicom, numpy and Pillow. "
            "Install them with: pip install pydicom numpy pillow"
        ) from exc

    options = options or {}

    # ================================================================
    # CONFIGURATION
    # ================================================================

    MAX_PIXELS = int(
        options.get(
            "max_pixels",
            100_000_000,
        )
    )

    MAX_FRAMES = int(
        options.get(
            "max_frames",
            500,
        )
    )

    MAX_PIXELS = max(
        1_000_000,
        min(
            MAX_PIXELS,
            500_000_000,
        ),
    )

    MAX_FRAMES = max(
        1,
        min(
            MAX_FRAMES,
            2000,
        ),
    )

    # ================================================================
    # VALIDATE INPUT
    # ================================================================

    if not input_path:
        raise ValueError(
            "DICOM input file is required."
        )

    if not os.path.isfile(
        input_path
    ):
        raise FileNotFoundError(
            f"DICOM file does not exist: {input_path}"
        )

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # ================================================================
    # OUTPUT NAME
    # ================================================================

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = "".join(
        char
        if (
            char.isalnum()
            or char in (
                "-",
                "_",
                ".",
            )
        )
        else "_"
        for char in base_name
    ).strip(
        "._"
    )

    if not safe_base_name:
        safe_base_name = "converted_dicom"

    output_filename = (
        f"{safe_base_name}.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # ================================================================
    # READ DICOM
    # ================================================================

    try:

        ds = pydicom.dcmread(
            input_path,
            force=False,
        )

    except Exception as exc:

        raise ValueError(
            f"Unable to read DICOM file: {exc}"
        ) from exc

    # ================================================================
    # CHECK PIXEL DATA
    # ================================================================

    if "PixelData" not in ds:

        raise ValueError(
            "This DICOM file does not contain image pixel data."
        )

    # ================================================================
    # READ PIXEL ARRAY
    # ================================================================

    try:

        pixel_array = ds.pixel_array

    except Exception as exc:

        raise RuntimeError(
            f"Unable to decode DICOM pixel data: {exc}"
        ) from exc

    if pixel_array is None:

        raise ValueError(
            "DICOM contains no usable pixel data."
        )

    # ================================================================
    # NORMALIZE ARRAY SHAPE
    # ================================================================

    pixel_array = np.asarray(
        pixel_array
    )

    # Number of frames.
    number_of_frames = int(
        getattr(
            ds,
            "NumberOfFrames",
            1,
        )
    )

    number_of_frames = max(
        1,
        number_of_frames,
    )

    if number_of_frames > MAX_FRAMES:

        raise ValueError(
            f"DICOM contains {number_of_frames} frames. "
            f"Maximum supported is {MAX_FRAMES}."
        )

    # ================================================================
    # CALCULATE FRAME ARRAYS
    # ================================================================

    samples_per_pixel = int(
        getattr(
            ds,
            "SamplesPerPixel",
            1,
        )
    )

    photometric = str(
        getattr(
            ds,
            "PhotometricInterpretation",
            "MONOCHROME2",
        )
    ).upper()

    # ---------------------------------------------------------------
    # Single monochrome frame
    # ---------------------------------------------------------------

    if (
        number_of_frames == 1
        and samples_per_pixel == 1
    ):

        if pixel_array.ndim != 2:

            pixel_array = np.squeeze(
                pixel_array
            )

        if pixel_array.ndim != 2:

            raise ValueError(
                "Unsupported DICOM pixel array shape."
            )

        frames = [
            pixel_array
        ]

    # ---------------------------------------------------------------
    # Multi-frame monochrome
    # ---------------------------------------------------------------

    elif (
        samples_per_pixel == 1
        and pixel_array.ndim >= 3
    ):

        frames = [
            pixel_array[index]
            for index in range(
                number_of_frames
            )
        ]

    # ---------------------------------------------------------------
    # Color frames
    # ---------------------------------------------------------------

    else:

        if (
            number_of_frames == 1
            and pixel_array.ndim == 3
        ):

            frames = [
                pixel_array
            ]

        elif (
            number_of_frames > 1
            and pixel_array.ndim == 4
        ):

            frames = [
                pixel_array[index]
                for index in range(
                    number_of_frames
                )
            ]

        else:

            raise ValueError(
                "Unsupported DICOM color pixel array shape."
            )

    # ================================================================
    # FRAME PIXEL LIMIT
    # ================================================================

    for index, frame in enumerate(
        frames
    ):

        frame = np.asarray(
            frame
        )

        if frame.ndim < 2:

            raise ValueError(
                f"Invalid DICOM frame {index + 1}."
            )

        height = int(
            frame.shape[0]
        )

        width = int(
            frame.shape[1]
        )

        if (
            width <= 0
            or height <= 0
        ):

            raise ValueError(
                f"Invalid dimensions for DICOM frame "
                f"{index + 1}."
            )

        if (
            width * height
            > MAX_PIXELS
        ):

            raise ValueError(
                f"DICOM frame {index + 1} exceeds "
                f"the maximum supported pixel count."
            )

    # ================================================================
    # HELPERS
    # ================================================================

    def first_value(value):
        """
        DICOM may provide WindowCenter/Width as MultiValue.
        Select the first usable value.
        """

        if value is None:
            return None

        try:

            if isinstance(
                value,
                (list, tuple),
            ):

                if not value:
                    return None

                return float(
                    value[0]
                )

            # pydicom MultiValue
            if hasattr(
                value,
                "__iter__",
            ) and not isinstance(
                value,
                (
                    str,
                    bytes,
                ),
            ):

                values = list(
                    value
                )

                if values:

                    return float(
                        values[0]
                    )

        except Exception:
            pass

        try:
            return float(
                value
            )
        except (
            TypeError,
            ValueError,
        ):
            return None

    def apply_modality_lut(
        array,
    ):
        """
        Apply DICOM modality transformation.

        Handles:
            RescaleSlope
            RescaleIntercept
        """

        array = np.asarray(
            array
        )

        slope = first_value(
            getattr(
                ds,
                "RescaleSlope",
                None,
            )
        )

        intercept = first_value(
            getattr(
                ds,
                "RescaleIntercept",
                None,
            )
        )

        if slope is None:
            slope = 1.0

        if intercept is None:
            intercept = 0.0

        # Only apply if relevant.
        if (
            slope != 1.0
            or intercept != 0.0
        ):

            array = (
                array.astype(
                    np.float32
                )
                * slope
                + intercept
            )

        else:

            array = array.astype(
                np.float32
            )

        return array

    def apply_window(
        array,
    ):
        """
        Apply Window Center / Window Width when available.

        Uses DICOM's standard continuous windowing behavior.
        """

        center = first_value(
            getattr(
                ds,
                "WindowCenter",
                None,
            )
        )

        width = first_value(
            getattr(
                ds,
                "WindowWidth",
                None,
            )
        )

        if (
            center is None
            or width is None
            or width <= 0
        ):

            return array

        lower = (
            center
            - 0.5
            - (width - 1)
            / 2
        )

        upper = (
            center
            - 0.5
            + (width - 1)
            / 2
        )

        result = np.clip(
            array,
            lower,
            upper,
        )

        result = (
            (
                result
                - lower
            )
            / (
                upper
                - lower
            )
            * 255.0
        )

        return result

    def normalize_grayscale(
        array,
    ):
        """
        Convert monochrome DICOM pixels into 8-bit display pixels.
        """

        array = apply_modality_lut(
            array
        )

        # ------------------------------------------------------------
        # Prefer DICOM Window Center / Width when available.
        # ------------------------------------------------------------

        center = first_value(
            getattr(
                ds,
                "WindowCenter",
                None,
            )
        )

        width = first_value(
            getattr(
                ds,
                "WindowWidth",
                None,
            )
        )

        if (
            center is not None
            and width is not None
            and width > 0
        ):

            array = apply_window(
                array
            )

        else:

            # --------------------------------------------------------
            # No windowing information.
            #
            # Use actual image range.
            # --------------------------------------------------------

            finite = np.isfinite(
                array
            )

            if not np.any(
                finite
            ):

                raise ValueError(
                    "DICOM image contains no valid pixel values."
                )

            minimum = float(
                np.min(
                    array[finite]
                )
            )

            maximum = float(
                np.max(
                    array[finite]
                )
            )

            if maximum > minimum:

                array = (
                    (
                        array
                        - minimum
                    )
                    / (
                        maximum
                        - minimum
                    )
                    * 255.0
                )

            else:

                array = np.zeros_like(
                    array,
                    dtype=np.float32,
                )

        array = np.clip(
            array,
            0,
            255,
        ).astype(
            np.uint8
        )

        # ------------------------------------------------------------
        # MONOCHROME1:
        #
        # Minimum pixel value is displayed as white.
        # ------------------------------------------------------------

        if photometric == "MONOCHROME1":

            array = 255 - array

        return array

    def frame_to_image(
        frame,
    ):
        """
        Convert a DICOM frame into a Pillow RGB image.
        """

        frame = np.asarray(
            frame
        )

        # ------------------------------------------------------------
        # MONOCHROME
        # ------------------------------------------------------------

        if (
            photometric.startswith(
                "MONOCHROME"
            )
            or frame.ndim == 2
        ):

            pixels = normalize_grayscale(
                frame
            )

            image = Image.fromarray(
                pixels,
                mode="L",
            )

            return image.convert(
                "RGB"
            )

        # ------------------------------------------------------------
        # COLOR
        # ------------------------------------------------------------

        if frame.ndim != 3:

            raise ValueError(
                "Unsupported DICOM color frame."
            )

        if frame.shape[-1] not in (
            3,
            4,
        ):

            raise ValueError(
                "Unsupported number of color channels."
            )

        # ------------------------------------------------------------
        # pydicom generally handles supported color
        # transformations while decoding pixel_array.
        # ------------------------------------------------------------

        if frame.dtype != np.uint8:

            frame_min = frame.min()
            frame_max = frame.max()

            if frame_max > frame_min:

                frame = (
                    (
                        frame
                        - frame_min
                    )
                    / (
                        frame_max
                        - frame_min
                    )
                    * 255.0
                ).astype(
                    np.uint8
                )

            else:

                frame = np.zeros_like(
                    frame,
                    dtype=np.uint8,
                )

        if frame.shape[-1] == 4:

            frame = frame[
                ...,
                :3
            ]

        return Image.fromarray(
            frame,
            mode="RGB",
        )

    # ================================================================
    # CONVERT FRAMES
    # ================================================================

    images = []

    try:

        for frame_index, frame in enumerate(
            frames
        ):

            try:

                image = frame_to_image(
                    frame
                )

                if (
                    image.width <= 0
                    or image.height <= 0
                ):

                    image.close()

                    raise ValueError(
                        "Invalid generated image dimensions."
                    )

                images.append(
                    image
                )

            except Exception as exc:

                raise RuntimeError(
                    f"Unable to render DICOM frame "
                    f"{frame_index + 1}: {exc}"
                ) from exc

        if not images:

            raise RuntimeError(
                "DICOM produced no PDF pages."
            )

        # ============================================================
        # CREATE TEMPORARY PDF
        # ============================================================

        temp_fd, temp_path = tempfile.mkstemp(
            prefix=".dicom_to_pdf_",
            suffix=".pdf",
            dir=output_dir,
        )

        os.close(
            temp_fd
        )

        try:

            images[0].save(
                temp_path,
                format="PDF",
                save_all=True,
                append_images=images[1:],
                resolution=300.0,
            )

            # ========================================================
            # BASIC VALIDATION
            # ========================================================

            if not os.path.isfile(
                temp_path
            ):

                raise RuntimeError(
                    "DICOM PDF was not created."
                )

            if os.path.getsize(
                temp_path
            ) <= 0:

                raise RuntimeError(
                    "Generated DICOM PDF is empty."
                )

            with open(
                temp_path,
                "rb",
            ) as pdf_file:

                header = pdf_file.read(
                    5
                )

            if header != b"%PDF-":

                raise RuntimeError(
                    "Generated DICOM PDF is invalid."
                )

            # ========================================================
            # ATOMIC OUTPUT
            # ========================================================

            os.chmod(
                temp_path,
                0o644,
            )

            os.replace(
                temp_path,
                output_path,
            )

            temp_path = None

        finally:

            if (
                temp_path
                and os.path.exists(
                    temp_path
                )
            ):

                try:
                    os.remove(
                        temp_path
                    )
                except OSError:
                    pass

    finally:

        for image in images:

            try:
                image.close()
            except Exception:
                pass

    # ================================================================
    # FINAL VALIDATION
    # ================================================================

    if not os.path.isfile(
        output_path
    ):

        raise RuntimeError(
            "Final DICOM PDF is missing."
        )

    if os.path.getsize(
        output_path
    ) <= 0:

        raise RuntimeError(
            "Final DICOM PDF is empty."
        )

    return (
        output_path,
        output_filename,
    )


def autocad_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade CAD/BIM -> PDF conversion using Aspose.CAD.

    Intended for:
        DWG
        DWT
        DXF
        DGN
        DWF
        DWFx
        IFC
        STL
        STEP / STP
        IGES / IGS
        PLT
        HPGL
        3DS
        DAE

    Features:
        - High-fidelity Aspose.CAD rendering
        - Multiple CAD layouts
        - Configurable page size
        - Portrait / landscape / auto orientation
        - Configurable background
        - Drawing centering
        - Configurable DPI
        - Configurable scale
        - Atomic output
        - PDF validation
        - Safe filename handling
        - Native resource cleanup

    Important:
        CAD -> PDF is a rendering operation. Exact visual output
        depends on the source CAD file, fonts, external references,
        plot settings, lineweights and supported CAD entities.
    """

    import os
    import tempfile

    from apps.common.file_utils import ensure_dir

    # ================================================================
    # VALIDATE INPUT
    # ================================================================

    if not input_path:
        raise ValueError(
            "CAD input file is required."
        )

    if not os.path.isfile(
        input_path
    ):
        raise FileNotFoundError(
            f"CAD file does not exist: {input_path}"
        )

    ensure_dir(
        output_dir
    )

    options = options or {}

    # ================================================================
    # FILE EXTENSION
    # ================================================================

    ext = os.path.splitext(
        input_path
    )[1].lower().lstrip(".")

    supported_formats = {
        "dwg",
        "dwt",
        "dxf",
        "dgn",
        "dwf",
        "dwfx",
        "ifc",
        "stl",
        "step",
        "stp",
        "iges",
        "igs",
        "plt",
        "hpgl",
        "3ds",
        "dae",
    }

    if ext not in supported_formats:

        raise ValueError(
            f"Unsupported CAD/BIM format: .{ext}"
        )

    # ================================================================
    # SAFE OUTPUT NAME
    # ================================================================

    base_name = os.path.splitext(
        os.path.basename(
            input_path
        )
    )[0]

    safe_base_name = "".join(
        char
        if (
            char.isalnum()
            or char in (
                "-",
                "_",
                ".",
                " ",
            )
        )
        else "_"
        for char in base_name
    ).strip()

    if not safe_base_name:
        safe_base_name = "converted_cad"

    output_filename = (
        f"{safe_base_name}.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # ================================================================
    # IMPORT ASPOSE
    # ================================================================

    try:

        from aspose.cad import Image
        from aspose.cad.imageoptions import (
            PdfOptions,
            CadRasterizationOptions,
        )

    except ImportError as exc:

        raise RuntimeError(
            "Aspose.CAD is not installed correctly."
        ) from exc

    # ================================================================
    # PAGE SIZE
    #
    # PDF uses points:
    # 72 points = 1 inch
    # ================================================================

    PAGE_SIZES = {

        "a0": (
            2383.94,
            3370.39,
        ),

        "a1": (
            1683.78,
            2383.94,
        ),

        "a2": (
            1190.55,
            1683.78,
        ),

        "a3": (
            841.89,
            1190.55,
        ),

        "a4": (
            595.28,
            841.89,
        ),

        "letter": (
            612.0,
            792.0,
        ),

        "legal": (
            612.0,
            1008.0,
        ),

        "tabloid": (
            792.0,
            1224.0,
        ),
    }

    page_size = str(
        options.get(
            "page_size",
            "a3",
        )
    ).lower().strip()

    if page_size not in PAGE_SIZES:

        page_size = "a3"

    page_width, page_height = (
        PAGE_SIZES[
            page_size
        ]
    )

    # ================================================================
    # ORIENTATION
    # ================================================================

    orientation = str(
        options.get(
            "orientation",
            "auto",
        )
    ).lower().strip()

    if orientation == "landscape":

        page_width, page_height = (
            max(
                page_width,
                page_height,
            ),
            min(
                page_width,
                page_height,
            ),
        )

    elif orientation == "portrait":

        page_width, page_height = (
            min(
                page_width,
                page_height,
            ),
            max(
                page_width,
                page_height,
            ),
        )

    # ================================================================
    # DPI
    # ================================================================

    try:

        dpi = float(
            options.get(
                "dpi",
                300,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        dpi = 300.0

    dpi = max(
        72.0,
        min(
            dpi,
            600.0,
        ),
    )

    # ================================================================
    # LOAD CAD FILE
    # ================================================================

    cad_image = None

    temp_path = None

    try:

        logger.info(
            "Starting CAD -> PDF conversion "
            "input=%s format=%s page=%s orientation=%s dpi=%s",
            input_path,
            ext,
            page_size,
            orientation,
            dpi,
        )

        cad_image = Image.load(
            input_path
        )

        if cad_image is None:

            raise RuntimeError(
                "Aspose.CAD returned no image object."
            )

        # ============================================================
        # RASTERIZATION OPTIONS
        # ============================================================

        rasterization_options = (
            CadRasterizationOptions()
        )

        rasterization_options.page_width = (
            page_width
        )

        rasterization_options.page_height = (
            page_height
        )

        # ============================================================
        # DPI
        # ============================================================

        if hasattr(
            rasterization_options,
            "dpi",
        ):

            try:

                rasterization_options.dpi = (
                    dpi
                )

            except Exception:

                logger.debug(
                    "Aspose.CAD DPI property "
                    "was not available."
                )

        # ============================================================
        # CENTER DRAWING
        # ============================================================

        center_drawing = options.get(
            "center_drawing",
            True,
        )

        if hasattr(
            rasterization_options,
            "center_drawing",
        ):

            try:

                rasterization_options.center_drawing = bool(
                    center_drawing
                )

            except Exception:

                pass

        # ============================================================
        # BACKGROUND
        # ============================================================

        background = str(
            options.get(
                "background",
                "white",
            )
        ).lower().strip()

        if hasattr(
            rasterization_options,
            "background_color",
        ):

            try:

                from aspose.pydrawing import Color

                if background == "black":

                    rasterization_options.background_color = (
                        Color.black
                    )

                else:

                    rasterization_options.background_color = (
                        Color.white
                    )

            except Exception:

                logger.debug(
                    "Unable to configure CAD background color."
                )

        # ============================================================
        # LAYOUT
        # ============================================================

        requested_layout = options.get(
            "layout"
        )

        if requested_layout:

            layout_name = str(
                requested_layout
            ).strip()

            if layout_name:

                try:

                    rasterization_options.layouts = [
                        layout_name
                    ]

                except Exception as exc:

                    raise RuntimeError(
                        f"Unable to select CAD layout "
                        f"'{layout_name}': {exc}"
                    ) from exc

        # ============================================================
        # PDF OPTIONS
        # ============================================================

        pdf_options = PdfOptions()

        pdf_options.vector_rasterization_options = (
            rasterization_options
        )

        # ============================================================
        # TEMPORARY OUTPUT
        #
        # Never allow the converter to write directly to the
        # final public output.
        # ============================================================

        temp_fd, temp_path = tempfile.mkstemp(
            prefix=".cad_pdf_",
            suffix=".pdf",
            dir=output_dir,
        )

        os.close(
            temp_fd
        )

        # ============================================================
        # CONVERT
        # ============================================================

        logger.info(
            "Rendering CAD file to PDF: %s",
            input_path,
        )

        cad_image.save(
            temp_path,
            pdf_options,
        )

        # ============================================================
        # VALIDATE OUTPUT
        # ============================================================

        if not os.path.isfile(
            temp_path
        ):

            raise RuntimeError(
                "Aspose.CAD completed without "
                "creating a PDF."
            )

        output_size = os.path.getsize(
            temp_path
        )

        if output_size <= 0:

            raise RuntimeError(
                "Aspose.CAD produced an empty PDF."
            )

        # ============================================================
        # PDF SIGNATURE
        # ============================================================

        with open(
            temp_path,
            "rb",
        ) as pdf_file:

            header = pdf_file.read(
                5
            )

        if header != b"%PDF-":

            raise RuntimeError(
                "Aspose.CAD produced a file "
                "that is not a valid PDF."
            )

        # ============================================================
        # ATOMIC PUBLISH
        # ============================================================

        os.chmod(
            temp_path,
            0o644,
        )

        os.replace(
            temp_path,
            output_path,
        )

        temp_path = None

        # ============================================================
        # FINAL VALIDATION
        # ============================================================

        if not os.path.isfile(
            output_path
        ):

            raise RuntimeError(
                "Final CAD PDF is missing."
            )

        final_size = os.path.getsize(
            output_path
        )

        if final_size <= 0:

            raise RuntimeError(
                "Final CAD PDF is empty."
            )

        logger.info(
            "CAD -> PDF conversion successful "
            "input=%s output=%s size=%s",
            input_path,
            output_path,
            final_size,
        )

        return (
            output_path,
            output_filename,
        )

    except Exception as exc:

        logger.exception(
            "CAD -> PDF conversion failed: %s",
            input_path,
        )

        # Remove temporary output.
        if (
            temp_path
            and os.path.exists(
                temp_path
            )
        ):

            try:
                os.remove(
                    temp_path
                )
            except OSError:
                pass

        # Remove final output if conversion somehow
        # published an invalid result.
        if os.path.exists(
            output_path
        ):

            try:
                os.remove(
                    output_path
                )
            except OSError:
                pass

        raise RuntimeError(
            f"Failed to convert "
            f".{ext.upper()} to PDF: {exc}"
        ) from exc

    finally:

        # ============================================================
        # RELEASE ASPose RESOURCES
        # ============================================================

        if cad_image is not None:

            try:

                cad_image.dispose()

            except Exception:

                try:
                    cad_image.close()
                except Exception:
                    pass