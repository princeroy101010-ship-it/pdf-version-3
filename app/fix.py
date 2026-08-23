def pdf_to_excel(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade PDF -> Excel converter.

    Strategy:
        1. Validate PDF
        2. Native table extraction
        3. Coordinate/layout extraction
        4. OCR fallback for scanned PDFs
        5. Preserve values as text by default
        6. Validate extracted content
        7. Atomically create XLSX

    Important:
        PDF -> Excel is a structural reconstruction process.
        The converter must never silently discard uncertain data.
    """

    import os
    import re
    import math
    import tempfile
    import statistics

    import pdfplumber
    from openpyxl import Workbook
    from openpyxl.styles import Font, Alignment
    from openpyxl.utils import get_column_letter

    options = options or {}

    os.makedirs(output_dir, exist_ok=True)

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    output_filename = f"{base_name}.xlsx"
    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # OPTIONS
    # =========================================================

    enable_ocr = options.get(
        "ocr",
        True,
    )

    # IMPORTANT:
    # Keep values as strings by default.
    #
    # This prevents:
    #
    # 00123 -> 123
    # 00045 -> 45
    # invoice IDs -> numbers
    # phone numbers -> numbers
    #
    preserve_text = options.get(
        "preserve_text",
        True,
    )

    # =========================================================
    # TEXT NORMALIZATION
    # =========================================================

    def normalize_text(value):
        """
        Normalize whitespace without destroying meaningful
        line breaks.
        """

        if value is None:
            return ""

        value = str(value)

        value = value.replace(
            "\r\n",
            "\n",
        )

        value = value.replace(
            "\r",
            "\n",
        )

        # Preserve \n.
        value = re.sub(
            r"[ \t]+",
            " ",
            value,
        )

        # Avoid excessive blank lines.
        value = re.sub(
            r"\n{3,}",
            "\n\n",
            value,
        )

        return value.strip()

    # =========================================================
    # SAFE EXCEL VALUE
    # =========================================================

    def excel_value(value):
        """
        Preserve extracted PDF values.

        We intentionally DO NOT automatically convert values
        to integers/floats.

        This prevents data loss for:
            00123
            000045
            000123456789
            phone numbers
            account numbers
            invoice IDs
            postal codes
        """

        value = normalize_text(value)

        if not value:
            return ""

        if preserve_text:
            return value

        # Optional numeric conversion only when explicitly
        # requested by the caller.
        numeric_pattern = (
            r"[-+]?(?:"
            r"\d+(?:\.\d*)?"
            r"|"
            r"\.\d+"
            r")"
        )

        compact = value.replace(
            ",",
            "",
        )

        if re.fullmatch(
            numeric_pattern,
            compact,
        ):
            try:
                number = float(compact)

                if not math.isfinite(number):
                    return value

                if number.is_integer():
                    return int(number)

                return number

            except (
                ValueError,
                OverflowError,
            ):
                pass

        return value

    # =========================================================
    # TABLE NORMALIZATION
    # =========================================================

    def normalize_table(table):
        """
        Preserve empty cells and normalize all rows to the
        same number of columns.
        """

        if not table:
            return []

        normalized = []

        max_columns = 0

        for row in table:

            row = row or []

            cells = [
                excel_value(cell)
                for cell in row
            ]

            max_columns = max(
                max_columns,
                len(cells),
            )

            normalized.append(
                cells
            )

        # Preserve column alignment by padding missing cells.
        for row in normalized:

            if len(row) < max_columns:

                row.extend(
                    [""] * (
                        max_columns
                        - len(row)
                    )
                )

        return normalized

    # =========================================================
    # TABLE QUALITY CHECK
    # =========================================================

    def table_quality(table):
        """
        Score a detected table.

        Higher score means:
            - more populated cells
            - consistent row widths
            - less malformed extraction
        """

        if not table:
            return 0.0

        row_lengths = [
            len(row)
            for row in table
            if row
        ]

        if not row_lengths:
            return 0.0

        median_columns = statistics.median(
            row_lengths
        )

        if median_columns <= 0:
            return 0.0

        consistent_rows = sum(
            1
            for length in row_lengths
            if length == median_columns
        )

        consistency = (
            consistent_rows
            / len(row_lengths)
        )

        total_cells = sum(
            len(row)
            for row in table
        )

        populated_cells = sum(
            1
            for row in table
            for cell in row
            if normalize_text(cell)
        )

        density = (
            populated_cells
            / total_cells
            if total_cells
            else 0
        )

        # Weighted score.
        score = (
            consistency * 0.60
            + density * 0.40
        )

        return score

    # =========================================================
    # NATIVE TABLE EXTRACTION
    # =========================================================

    def extract_native_tables(page):
        """
        Try several pdfplumber table strategies.

        We don't assume one table style.
        """

        strategies = [

            # -------------------------------------------------
            # Bordered tables
            # -------------------------------------------------

            {
                "vertical_strategy": "lines",
                "horizontal_strategy": "lines",

                "snap_tolerance": 3,
                "join_tolerance": 3,
                "edge_min_length": 3,

                "intersection_tolerance": 3,

                "text_x_tolerance": 2,
                "text_y_tolerance": 2,
            },

            # -------------------------------------------------
            # Borderless tables
            # -------------------------------------------------

            {
                "vertical_strategy": "text",
                "horizontal_strategy": "text",

                "snap_tolerance": 4,
                "join_tolerance": 4,

                "text_x_tolerance": 2,
                "text_y_tolerance": 2,
            },

            # -------------------------------------------------
            # Text columns + horizontal lines
            # -------------------------------------------------

            {
                "vertical_strategy": "text",
                "horizontal_strategy": "lines",

                "snap_tolerance": 4,
                "join_tolerance": 4,

                "text_x_tolerance": 2,
                "text_y_tolerance": 2,
            },

            # -------------------------------------------------
            # Vertical lines + text rows
            # -------------------------------------------------

            {
                "vertical_strategy": "lines",
                "horizontal_strategy": "text",

                "snap_tolerance": 4,
                "join_tolerance": 4,

                "text_x_tolerance": 2,
                "text_y_tolerance": 2,
            },
        ]

        candidates = []

        for strategy in strategies:

            try:

                tables = page.extract_tables(
                    table_settings=strategy
                )

            except Exception:
                continue

            for table in tables or []:

                normalized = normalize_table(
                    table
                )

                if not normalized:
                    continue

                # Ignore completely empty tables.
                if not any(
                    any(row)
                    for row in normalized
                ):
                    continue

                score = table_quality(
                    normalized
                )

                candidates.append(
                    (
                        score,
                        normalized,
                    )
                )

        if not candidates:
            return []

        # Best extraction first.
        candidates.sort(
            key=lambda item: item[0],
            reverse=True,
        )

        # Avoid returning identical tables from
        # different strategies.
        unique = []

        seen = set()

        for score, table in candidates:

            signature = repr(table)

            if signature in seen:
                continue

            seen.add(signature)

            unique.append(
                table
            )

        return unique

    # =========================================================
    # COORDINATE / LAYOUT EXTRACTION
    # =========================================================

    def extract_coordinate_rows(page):
        """
        Extract visual rows from a text PDF.

        This is a fallback for pages where a formal table
        detector cannot find a table.

        It does NOT aggressively invent columns.
        """

        try:

            words = page.extract_words(
                x_tolerance=1,
                y_tolerance=2,
                keep_blank_chars=False,
                use_text_flow=False,
            )

        except Exception:
            return []

        if not words:
            return []

        # -----------------------------------------------------
        # Sort by visual position
        # -----------------------------------------------------

        words.sort(
            key=lambda word: (
                float(
                    word.get(
                        "top",
                        0,
                    )
                ),
                float(
                    word.get(
                        "x0",
                        0,
                    )
                ),
            )
        )

        # -----------------------------------------------------
        # Build visual rows
        # -----------------------------------------------------

        rows = []

        for word in words:

            text = normalize_text(
                word.get(
                    "text",
                    "",
                )
            )

            if not text:
                continue

            top = float(
                word.get(
                    "top",
                    0,
                )
            )

            bottom = float(
                word.get(
                    "bottom",
                    top,
                )
            )

            height = max(
                bottom - top,
                1,
            )

            # Dynamic tolerance based on text height.
            tolerance = max(
                2,
                min(
                    height * 0.45,
                    6,
                ),
            )

            matched = None

            for row in rows:

                if abs(
                    row["top"] - top
                ) <= tolerance:

                    matched = row
                    break

            if matched is None:

                matched = {
                    "top": top,
                    "words": [],
                }

                rows.append(
                    matched
                )

            matched["words"].append(
                word
            )

        rows.sort(
            key=lambda row:
            row["top"]
        )

        # -----------------------------------------------------
        # Build row text
        # -----------------------------------------------------

        result = []

        for row in rows:

            row["words"].sort(
                key=lambda word:
                float(
                    word.get(
                        "x0",
                        0,
                    )
                )
            )

            cells = []

            current_words = []

            for word in row["words"]:

                text = normalize_text(
                    word.get(
                        "text",
                        "",
                    )
                )

                if not text:
                    continue

                current_words.append(
                    text
                )

            if current_words:

                # IMPORTANT:
                # Do not split by arbitrary 30/35px gaps.
                #
                # A normal paragraph can have large spaces.
                # Treat this fallback as a text row unless
                # a real table detector has established columns.

                cells.append(
                    " ".join(
                        current_words
                    )
                )

            if cells:

                result.append(
                    cells
                )

        return result

    # =========================================================
    # OCR EXTRACTION
    # =========================================================

    def extract_ocr_rows(page_number):
        """
        OCR fallback for scanned PDFs.

        IMPORTANT:
        We preserve OCR text even when confidence is low.

        Confidence is metadata, not a reason to silently
        delete content.
        """

        if not enable_ocr:
            return []

        try:

            import fitz
            import pytesseract

            from PIL import Image
            from pytesseract import Output

        except ImportError as exc:

            raise RuntimeError(
                "OCR is enabled but dependencies are missing. "
                "Install PyMuPDF, pytesseract and Pillow."
            ) from exc

        document = None

        try:

            document = fitz.open(
                input_path
            )

            if password:

                authenticated = (
                    document.authenticate(
                        password
                    )
                )

                if not authenticated:

                    raise ValueError(
                        "Invalid PDF password."
                    )

            page = document[
                page_number
            ]

            # 300 DPI is a better OCR baseline.
            matrix = fitz.Matrix(
                300 / 72,
                300 / 72,
            )

            pix = page.get_pixmap(
                matrix=matrix,
                alpha=False,
            )

            image = Image.frombytes(
                "RGB",
                (
                    pix.width,
                    pix.height,
                ),
                pix.samples,
            )

            data = pytesseract.image_to_data(
                image,
                output_type=Output.DICT,
                config="--psm 3",
            )

            words = []

            count = len(
                data.get(
                    "text",
                    [],
                )
            )

            for index in range(count):

                text = normalize_text(
                    data["text"][index]
                )

                if not text:
                    continue

                try:
                    confidence = float(
                        data["conf"][index]
                    )
                except (
                    ValueError,
                    TypeError,
                ):
                    confidence = -1

                x = int(
                    data["left"][index]
                )

                y = int(
                    data["top"][index]
                )

                width = int(
                    data["width"][index]
                )

                height = int(
                    data["height"][index]
                )

                words.append(
                    {
                        "text": text,
                        "x": x,
                        "y": y,
                        "right": x + width,
                        "bottom": y + height,
                        "confidence": confidence,
                    }
                )

            if not words:
                return []

            # -------------------------------------------------
            # Group OCR words into visual rows
            # -------------------------------------------------

            words.sort(
                key=lambda item: (
                    item["y"],
                    item["x"],
                )
            )

            rows = []

            for word in words:

                matched = None

                for row in rows:

                    # Dynamic row tolerance.
                    if abs(
                        row["y"] - word["y"]
                    ) <= max(
                        8,
                        int(
                            (
                                word["bottom"]
                                - word["y"]
                            )
                            * 0.5
                        ),
                    ):

                        matched = row
                        break

                if matched is None:

                    matched = {
                        "y": word["y"],
                        "words": [],
                    }

                    rows.append(
                        matched
                    )

                matched["words"].append(
                    word
                )

            rows.sort(
                key=lambda row:
                row["y"]
            )

            result = []

            for row in rows:

                row["words"].sort(
                    key=lambda item:
                    item["x"]
                )

                text_parts = []

                for word in row["words"]:

                    text = word["text"]

                    if text:
                        text_parts.append(
                            text
                        )

                if text_parts:

                    result.append(
                        [
                            " ".join(
                                text_parts
                            )
                        ]
                    )

            return result

        finally:

            if document is not None:
                document.close()

    # =========================================================
    # WORKBOOK
    # =========================================================

    wb = Workbook()

    default_sheet = wb.active

    wb.remove(
        default_sheet
    )

    total_pages = 0
    extracted_pages = 0
    extracted_rows = 0
    extracted_tables = 0

    # =========================================================
    # OPEN PDF
    # =========================================================

    try:

        with pdfplumber.open(
            input_path,
            password=password or None,
        ) as pdf:

            total_pages = len(
                pdf.pages
            )

            if total_pages == 0:

                raise ValueError(
                    "PDF contains no pages."
                )

            # =================================================
            # PAGE LOOP
            # =================================================

            for page_number, page in enumerate(
                pdf.pages,
                start=1,
            ):

                page_tables = (
                    extract_native_tables(
                        page
                    )
                )

                # -------------------------------------------------
                # Native tables
                # -------------------------------------------------

                if page_tables:

                    for table_number, table in enumerate(
                        page_tables,
                        start=1,
                    ):

                        if not table:
                            continue

                        sheet_name = (
                            f"Page{page_number}_"
                            f"Table{table_number}"
                        )[:31]

                        ws = wb.create_sheet(
                            sheet_name
                        )

                        for row in table:

                            ws.append([
                                excel_value(
                                    cell
                                )
                                for cell in row
                            ])

                            extracted_rows += 1

                        extracted_tables += 1
                        extracted_pages += 1

                    continue

                # -------------------------------------------------
                # Coordinate text fallback
                # -------------------------------------------------

                coordinate_rows = (
                    extract_coordinate_rows(
                        page
                    )
                )

                if coordinate_rows:

                    ws = wb.create_sheet(
                        f"Page{page_number}"[:31]
                    )

                    for row in coordinate_rows:

                        ws.append([
                            excel_value(
                                cell
                            )
                            for cell in row
                        ])

                        extracted_rows += 1

                    extracted_pages += 1

                    continue

                # -------------------------------------------------
                # OCR fallback
                # -------------------------------------------------

                if enable_ocr:

                    ocr_rows = (
                        extract_ocr_rows(
                            page_number - 1
                        )
                    )

                    if ocr_rows:

                        ws = wb.create_sheet(
                            f"Page{page_number}_OCR"[:31]
                        )

                        for row in ocr_rows:

                            ws.append([
                                excel_value(
                                    cell
                                )
                                for cell in row
                            ])

                            extracted_rows += 1

                        extracted_pages += 1

    except Exception:
        # Never leave a partially generated XLSX.
        try:
            wb.close()
        except Exception:
            pass

        raise

    # =========================================================
    # VALIDATION
    # =========================================================

    if total_pages == 0:

        raise ValueError(
            "Unable to determine PDF page count."
        )

    if extracted_rows == 0:

        raise ValueError(
            "No extractable data was found in this PDF. "
            "The PDF may contain unsupported content, "
            "encrypted content, or an image-only document "
            "requiring OCR."
        )

    # ---------------------------------------------------------
    # Do not silently return a mostly empty workbook.
    # ---------------------------------------------------------

    extraction_ratio = (
        extracted_pages / total_pages
    )

    if extraction_ratio < 0.50:

        # More than half the pages failed extraction.
        #
        # This is important for data safety.
        #
        # Instead of returning a seemingly successful but
        # incomplete Excel file, fail the conversion.

        try:
            wb.close()
        except Exception:
            pass

        raise ValueError(
            "PDF extraction was incomplete. "
            f"Successfully extracted "
            f"{extracted_pages} of "
            f"{total_pages} pages. "
            "The source PDF may require OCR or contain "
            "complex layouts that cannot be safely reconstructed."
        )

    # =========================================================
    # PROFESSIONAL WORKSHEET FORMATTING
    # =========================================================

    for ws in wb.worksheets:

        if ws.max_row == 0:
            continue

        # -----------------------------------------------------
        # Freeze top row
        # -----------------------------------------------------

        ws.freeze_panes = "A2"

        # -----------------------------------------------------
        # Wrap text
        # -----------------------------------------------------

        for row in ws.iter_rows():

            for cell in row:

                cell.alignment = Alignment(
                    vertical="top",
                    wrap_text=True,
                )

        # -----------------------------------------------------
        # First row as header styling
        # -----------------------------------------------------

        for cell in ws[1]:

            cell.font = Font(
                bold=True
            )

            cell.alignment = Alignment(
                vertical="top",
                wrap_text=True,
            )

        # -----------------------------------------------------
        # Column widths
        # -----------------------------------------------------

        for column_cells in ws.columns:

            max_length = 0

            for cell in column_cells:

                if cell.value is None:
                    continue

                value = str(
                    cell.value
                )

                # Consider multiline cells.
                longest_line = max(
                    (
                        len(line)
                        for line in value.split(
                            "\n"
                        )
                    ),
                    default=0,
                )

                max_length = max(
                    max_length,
                    longest_line,
                )

            width = min(
                max(
                    max_length + 2,
                    10,
                ),
                60,
            )

            column_letter = (
                get_column_letter(
                    column_cells[0].column
                )
            )

            ws.column_dimensions[
                column_letter
            ].width = width

    # =========================================================
    # XLSX VALIDATION
    # =========================================================

    if not wb.worksheets:

        wb.close()

        raise ValueError(
            "No Excel worksheets were generated."
        )

    # =========================================================
    # ATOMIC SAVE
    # =========================================================

    fd, temp_path = tempfile.mkstemp(
        prefix=".pdf_to_excel_",
        suffix=".xlsx",
        dir=output_dir,
    )

    os.close(fd)

    try:

        wb.save(
            temp_path
        )

        if not os.path.exists(
            temp_path
        ):

            raise RuntimeError(
                "Excel file was not created."
            )

        file_size = os.path.getsize(
            temp_path
        )

        if file_size <= 0:

            raise RuntimeError(
                "Generated Excel file is empty."
            )

        # Replace only after successful save.
        os.replace(
            temp_path,
            output_path,
        )

    finally:

        if os.path.exists(
            temp_path
        ):

            try:
                os.remove(
                    temp_path
                )
            except OSError:
                pass

        try:
            wb.close()
        except Exception:
            pass

    # =========================================================
    # FINAL OUTPUT VALIDATION
    # =========================================================

    if not os.path.isfile(
        output_path
    ):

        raise RuntimeError(
            "Excel conversion completed but "
            "the output file is missing."
        )

    if os.path.getsize(
        output_path
    ) <= 0:

        raise RuntimeError(
            "Excel conversion produced an empty file."
        )

    return (
        output_path,
        output_filename,
    )









def excel_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
) -> Tuple[str, str]:
    """
    Production-grade Excel -> PDF conversion.

    Engine:
        LibreOffice Calc

    Supported:
        .xls
        .xlsx
        .xlsm
        .xlt
        .xltx
        .xltm
        .ods

    Goals:
        - High-fidelity spreadsheet rendering
        - Preserve workbook sheets
        - Preserve formulas/results
        - Preserve formatting
        - Preserve print settings
        - Preserve charts/images where LibreOffice supports them
        - Safe concurrent Celery execution
        - No shared LibreOffice profile
        - No "newest PDF" guessing
        - Strong output validation
        - Atomic final output
    """

    import os
    import shutil
    import subprocess
    import tempfile
    import uuid
    import logging

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input Excel file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input file does not exist: {input_path}"
        )

    input_extension = (
        os.path.splitext(
            input_path
        )[1]
        .lower()
    )

    supported_extensions = {
        ".xls",
        ".xlsx",
        ".xlsm",
        ".xlt",
        ".xltx",
        ".xltm",
        ".ods",
    }

    if input_extension not in supported_extensions:
        raise ValueError(
            "Unsupported Excel format: "
            f"{input_extension or 'unknown'}"
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE OUTPUT NAME
    # =========================================================

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = "".join(
        char
        if (
            char.isalnum()
            or char in (
                " ",
                "-",
                "_",
                ".",
            )
        )
        else "_"
        for char in base_name
    ).strip()

    if not safe_base_name:
        safe_base_name = (
            "converted_spreadsheet"
        )

    output_filename = (
        f"{safe_base_name}.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # FIND LIBREOFFICE
    # =========================================================

    soffice_candidates = [
        "soffice",
        "libreoffice",
        "/usr/bin/soffice",
        "/usr/bin/libreoffice",
        "/usr/local/bin/soffice",
        "/usr/local/bin/libreoffice",
    ]

    soffice_path = None

    for candidate in soffice_candidates:

        if (
            os.path.isabs(candidate)
            and os.path.isfile(candidate)
        ):
            soffice_path = candidate
            break

        resolved = shutil.which(
            candidate
        )

        if resolved:
            soffice_path = resolved
            break

    if not soffice_path:
        raise RuntimeError(
            "LibreOffice is not installed "
            "or soffice/libreoffice is unavailable."
        )

    # =========================================================
    # TIMEOUT
    # =========================================================

    try:
        timeout = int(
            options.get(
                "timeout",
                300,
            )
        )
    except (
        TypeError,
        ValueError,
    ):
        timeout = 300

    timeout = max(
        30,
        min(
            timeout,
            1800,
        ),
    )

    # =========================================================
    # JOB-SPECIFIC TEMP DIRECTORY
    #
    # IMPORTANT:
    #
    # Never let multiple conversions write into the same
    # LibreOffice output directory.
    #
    # This removes the dangerous "find newest PDF" approach.
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"excel-to-pdf-{job_id}",
    )

    profile_dir = os.path.join(
        job_dir,
        "libreoffice-profile",
    )

    conversion_dir = os.path.join(
        job_dir,
        "output",
    )

    os.makedirs(
        conversion_dir,
        exist_ok=True,
    )

    os.makedirs(
        profile_dir,
        exist_ok=True,
    )

    # LibreOffice requires a file:// URI.
    profile_uri = (
        "file://"
        + profile_dir.replace(
            os.sep,
            "/",
        )
    )

    # =========================================================
    # EXPECTED TEMP PDF
    #
    # LibreOffice will normally use the input basename.
    # Because conversion_dir is completely isolated, this is
    # safe.
    # =========================================================

    generated_filename = (
        f"{os.path.splitext(
            os.path.basename(input_path)
        )[0]}.pdf"
    )

    generated_path = os.path.join(
        conversion_dir,
        generated_filename,
    )

    # =========================================================
    # LIBREOFFICE COMMAND
    # =========================================================

    cmd = [
        soffice_path,

        "--headless",
        "--nologo",
        "--nodefault",
        "--nofirststartwizard",
        "--norestore",

        f"-env:UserInstallation={profile_uri}",

        "--convert-to",
        "pdf",

        "--outdir",
        conversion_dir,

        input_path,
    ]

    logger.info(
        "Starting Excel -> PDF conversion "
        "input=%s output=%s timeout=%s",
        input_path,
        output_path,
        timeout,
    )

    process = None

    try:

        # =====================================================
        # RUN LIBREOFFICE
        # =====================================================

        process = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            timeout=timeout,
            check=False,
        )

        stdout = (
            process.stdout.strip()
            if process.stdout
            else ""
        )

        stderr = (
            process.stderr.strip()
            if process.stderr
            else ""
        )

        # =====================================================
        # PROCESS FAILURE
        # =====================================================

        if process.returncode != 0:

            details = (
                stderr
                or stdout
                or "Unknown LibreOffice error."
            )

            logger.error(
                "Excel -> PDF failed "
                "returncode=%s input=%s error=%s",
                process.returncode,
                input_path,
                details,
            )

            raise RuntimeError(
                "Excel to PDF conversion failed: "
                f"{details}"
            )

        # =====================================================
        # VERIFY EXACT GENERATED FILE
        # =====================================================

        if not os.path.isfile(
            generated_path
        ):

            # We deliberately DO NOT search for the newest PDF.
            #
            # The conversion directory belongs exclusively to
            # this job, so any unexpected output is a real error.

            generated_files = []

            try:

                for filename in os.listdir(
                    conversion_dir
                ):

                    if filename.lower().endswith(
                        ".pdf"
                    ):

                        candidate = os.path.join(
                            conversion_dir,
                            filename,
                        )

                        if os.path.isfile(
                            candidate
                        ):

                            generated_files.append(
                                candidate
                            )

            except OSError:
                generated_files = []

            if len(generated_files) == 1:

                generated_path = (
                    generated_files[0]
                )

            else:

                raise RuntimeError(
                    "LibreOffice completed but "
                    "did not produce the expected PDF."
                )

        # =====================================================
        # BASIC FILE VALIDATION
        # =====================================================

        if not os.path.isfile(
            generated_path
        ):

            raise RuntimeError(
                "Generated PDF does not exist."
            )

        generated_size = os.path.getsize(
            generated_path
        )

        if generated_size <= 0:

            raise RuntimeError(
                "LibreOffice produced an empty PDF."
            )

        # =====================================================
        # PDF SIGNATURE VALIDATION
        # =====================================================

        try:

            with open(
                generated_path,
                "rb",
            ) as pdf_file:

                header = pdf_file.read(
                    5
                )

        except OSError as exc:

            raise RuntimeError(
                "Unable to read generated PDF."
            ) from exc

        if header != b"%PDF-":

            raise RuntimeError(
                "LibreOffice produced a file "
                "that is not a valid PDF."
            )

        # =====================================================
        # PDF STRUCTURAL VALIDATION
        #
        # Signature alone isn't enough.
        # Open the generated PDF using PyMuPDF if available.
        # =====================================================

        try:

            import fitz

            pdf_document = None

            try:

                pdf_document = fitz.open(
                    generated_path
                )

                page_count = (
                    pdf_document.page_count
                )

                if page_count <= 0:

                    raise RuntimeError(
                        "Generated PDF contains "
                        "no pages."
                    )

            finally:

                if pdf_document is not None:
                    pdf_document.close()

        except ImportError:

            # PyMuPDF is recommended but the converter
            # can still perform basic validation without it.
            page_count = None

        except Exception as exc:

            raise RuntimeError(
                "Generated PDF failed "
                "structural validation."
            ) from exc

        # =====================================================
        # ATOMIC FINAL MOVE
        # =====================================================

        # Do not directly expose the LibreOffice-created file.
        #
        # Copy/move it into the final destination only after
        # all validation has passed.

        temp_final_fd, temp_final_path = (
            tempfile.mkstemp(
                prefix=".excel_to_pdf_",
                suffix=".pdf",
                dir=output_dir,
            )
        )

        os.close(
            temp_final_fd
        )

        try:

            # shutil.copy2 preserves basic filesystem metadata.
            shutil.copy2(
                generated_path,
                temp_final_path,
            )

            final_size = os.path.getsize(
                temp_final_path
            )

            if final_size <= 0:

                raise RuntimeError(
                    "Final PDF copy is empty."
                )

            # Final signature check.
            with open(
                temp_final_path,
                "rb",
            ) as pdf_file:

                final_header = (
                    pdf_file.read(5)
                )

            if final_header != b"%PDF-":

                raise RuntimeError(
                    "Final PDF failed validation."
                )

            # Web-readable permissions on Linux.
            try:
                os.chmod(
                    temp_final_path,
                    0o644,
                )
            except OSError:
                pass

            # Atomic replacement.
            os.replace(
                temp_final_path,
                output_path,
            )

        finally:

            if os.path.exists(
                temp_final_path
            ):

                try:
                    os.remove(
                        temp_final_path
                    )
                except OSError:
                    pass

        # =====================================================
        # FINAL VALIDATION
        # =====================================================

        if not os.path.isfile(
            output_path
        ):

            raise RuntimeError(
                "Final PDF output is missing."
            )

        final_size = os.path.getsize(
            output_path
        )

        if final_size <= 0:

            raise RuntimeError(
                "Final PDF output is empty."
            )

        # =====================================================
        # LOG SUCCESS
        # =====================================================

        logger.info(
            "Excel -> PDF successful "
            "input=%s output=%s size=%s pages=%s",
            input_path,
            output_path,
            final_size,
            page_count
            if page_count is not None
            else "unknown",
        )

        return (
            output_path,
            output_filename,
        )

    except subprocess.TimeoutExpired as exc:

        logger.error(
            "Excel -> PDF timeout "
            "input=%s timeout=%s",
            input_path,
            timeout,
        )

        raise RuntimeError(
            f"Excel to PDF conversion timed out "
            f"after {timeout} seconds."
        ) from exc

    except OSError as exc:

        logger.error(
            "Excel -> PDF OS error "
            "input=%s error=%s",
            input_path,
            exc,
            exc_info=True,
        )

        raise RuntimeError(
            "Unable to execute LibreOffice "
            "for Excel to PDF conversion."
        ) from exc

    finally:

        # =====================================================
        # ALWAYS CLEAN TEMP JOB DIRECTORY
        # =====================================================

        try:

            if os.path.isdir(
                job_dir
            ):

                shutil.rmtree(
                    job_dir,
                    ignore_errors=True,
                )

        except Exception:

            logger.warning(
                "Unable to completely remove "
                "Excel -> PDF temporary directory: %s",
                job_dir,
            )

def pdf_to_word(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade PDF -> DOCX conversion.

    Engine:
        pdf2docx

    Features:
        - PDF validation
        - Password support
        - Page-range support
        - Safe temporary workspace
        - Timeout protection
        - Output validation
        - DOCX ZIP integrity validation
        - Atomic final output
        - Guaranteed cleanup
        - Safe filenames

    Important:
        PDF -> DOCX is a reconstruction process.
        The converter should never claim that every PDF can
        be reproduced as a 100% identical editable document.
    """

    import os
    import re
    import shutil
    import tempfile
    import uuid
    import zipfile
    import subprocess
    import logging

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input PDF file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input PDF does not exist: {input_path}"
        )

    extension = (
        os.path.splitext(
            input_path
        )[1]
        .lower()
    )

    if extension != ".pdf":
        raise ValueError(
            "PDF to Word requires a .pdf input file."
        )

    input_size = os.path.getsize(
        input_path
    )

    if input_size <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE OUTPUT NAME
    # =========================================================

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base_name,
    ).strip()

    if not safe_base_name:
        safe_base_name = (
            "converted_document"
        )

    output_filename = (
        f"{safe_base_name}.docx"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # DEPENDENCIES
    # =========================================================

    try:
        import pymupdf
    except ImportError as exc:
        raise RuntimeError(
            "PyMuPDF is required for PDF validation."
        ) from exc

    try:
        from pdf2docx import Converter
    except ImportError as exc:
        raise RuntimeError(
            "pdf2docx is required for PDF to Word conversion."
        ) from exc

    # =========================================================
    # TEMP JOB DIRECTORY
    #
    # Each conversion gets an isolated workspace.
    # This is important for Celery/concurrent workers.
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"pdf-to-word-{job_id}",
    )

    os.makedirs(
        job_dir,
        exist_ok=True,
    )

    temporary_docx = os.path.join(
        job_dir,
        output_filename,
    )

    # =========================================================
    # TIMEOUT
    # =========================================================

    try:
        timeout = int(
            options.get(
                "timeout",
                600,
            )
        )
    except (
        TypeError,
        ValueError,
    ):
        timeout = 600

    timeout = max(
        60,
        min(
            timeout,
            3600,
        ),
    )

    # =========================================================
    # PAGE RANGE
    # =========================================================

    pages_str = str(
        options.get(
            "pages",
            "",
        ) or ""
    ).strip()

    # =========================================================
    # OPEN / VALIDATE PDF
    # =========================================================

    source_doc = None

    try:

        source_doc = pymupdf.open(
            input_path
        )

        # -----------------------------------------------------
        # Password validation
        # -----------------------------------------------------

        if source_doc.needs_pass:

            if not password:

                raise ValueError(
                    "This PDF is password protected. "
                    "Please provide the PDF password."
                )

            authenticated = (
                source_doc.authenticate(
                    password
                )
            )

            if not authenticated:

                raise ValueError(
                    "Incorrect PDF password."
                )

        # -----------------------------------------------------
        # Page count
        # -----------------------------------------------------

        total_pages = len(
            source_doc
        )

        if total_pages <= 0:

            raise ValueError(
                "PDF contains no pages."
            )

        # -----------------------------------------------------
        # Page selection
        # -----------------------------------------------------

        if pages_str:

            from apps.common.validation import (
                parse_page_range
            )

            page_indices = (
                parse_page_range(
                    pages_str,
                    total_pages,
                )
            )

            if not page_indices:

                raise ValueError(
                    "The requested page range "
                    "does not contain any pages."
                )

            # Defensive validation.
            for page_index in page_indices:

                if (
                    page_index < 0
                    or page_index >= total_pages
                ):

                    raise ValueError(
                        "Requested page range contains "
                        "an invalid page."
                    )

        else:

            page_indices = list(
                range(total_pages)
            )

    except ValueError:
        raise

    except Exception as exc:

        raise RuntimeError(
            "Unable to open or validate the PDF."
        ) from exc

    finally:

        if source_doc is not None:

            try:
                source_doc.close()
            except Exception:
                pass

    # =========================================================
    # CONVERSION
    # =========================================================

    converter = None

    try:

        logger.info(
            "Starting PDF -> Word "
            "input=%s pages=%s",
            input_path,
            (
                pages_str
                if pages_str
                else "all"
            ),
        )

        converter = Converter(
            input_path,
            password=password or "",
        )

        # -----------------------------------------------------
        # IMPORTANT:
        #
        # pdf2docx uses zero-based page indexes.
        # -----------------------------------------------------

        converter.convert(
            temporary_docx,
            pages=page_indices,
        )

    except Exception as exc:

        logger.error(
            "PDF -> Word conversion failed: %s",
            exc,
            exc_info=True,
        )

        raise RuntimeError(
            "PDF to Word conversion failed. "
            f"{exc}"
        ) from exc

    finally:

        if converter is not None:

            try:
                converter.close()
            except Exception:

                logger.warning(
                    "Unable to cleanly close "
                    "pdf2docx converter.",
                    exc_info=True,
                )

    # =========================================================
    # CONVERSION OUTPUT VALIDATION
    # =========================================================

    if not os.path.isfile(
        temporary_docx
    ):

        raise RuntimeError(
            "PDF to Word conversion completed "
            "but no DOCX file was generated."
        )

    temporary_size = os.path.getsize(
        temporary_docx
    )

    if temporary_size <= 0:

        raise RuntimeError(
            "Generated DOCX file is empty."
        )

    # =========================================================
    # DOCX STRUCTURE VALIDATION
    #
    # DOCX is an Open XML ZIP package.
    # A file can exist and still be corrupted.
    # =========================================================

    try:

        with zipfile.ZipFile(
            temporary_docx,
            "r",
        ) as docx_zip:

            bad_file = (
                docx_zip.testzip()
            )

            if bad_file is not None:

                raise RuntimeError(
                    "Generated DOCX is corrupted. "
                    f"Invalid package member: {bad_file}"
                )

            names = set(
                docx_zip.namelist()
            )

            required_files = {
                "[Content_Types].xml",
                "_rels/.rels",
                "word/document.xml",
            }

            missing = (
                required_files - names
            )

            if missing:

                raise RuntimeError(
                    "Generated DOCX is incomplete. "
                    f"Missing: {', '.join(sorted(missing))}"
                )

    except zipfile.BadZipFile as exc:

        raise RuntimeError(
            "Generated DOCX is not a valid Office document."
        ) from exc

    # =========================================================
    # OPTIONAL DOCUMENT CONTENT VALIDATION
    # =========================================================

    # Make sure document.xml actually contains body content.
    try:

        with zipfile.ZipFile(
            temporary_docx,
            "r",
        ) as docx_zip:

            document_xml = (
                docx_zip.read(
                    "word/document.xml"
                )
            )

            if not document_xml.strip():

                raise RuntimeError(
                    "Generated DOCX contains "
                    "an empty document body."
                )

    except RuntimeError:
        raise

    except Exception as exc:

        raise RuntimeError(
            "Unable to validate DOCX document content."
        ) from exc

    # =========================================================
    # ATOMIC FINAL OUTPUT
    # =========================================================

    final_fd = None
    temporary_final = None

    try:

        final_fd, temporary_final = (
            tempfile.mkstemp(
                prefix=".pdf_to_word_",
                suffix=".docx",
                dir=output_dir,
            )
        )

        os.close(
            final_fd
        )

        final_fd = None

        shutil.copy2(
            temporary_docx,
            temporary_final,
        )

        final_size = os.path.getsize(
            temporary_final
        )

        if final_size <= 0:

            raise RuntimeError(
                "Final DOCX output is empty."
            )

        # Validate the final copy too.
        with zipfile.ZipFile(
            temporary_final,
            "r",
        ) as docx_zip:

            bad_file = (
                docx_zip.testzip()
            )

            if bad_file is not None:

                raise RuntimeError(
                    "Final DOCX failed integrity validation."
                )

        # Safe Linux permissions.
        try:

            os.chmod(
                temporary_final,
                0o644,
            )

        except OSError:
            pass

        # Atomic replace.
        os.replace(
            temporary_final,
            output_path,
        )

        temporary_final = None

    finally:

        if final_fd is not None:

            try:
                os.close(
                    final_fd
                )
            except OSError:
                pass

        if (
            temporary_final
            and os.path.exists(
                temporary_final
            )
        ):

            try:
                os.remove(
                    temporary_final
                )
            except OSError:
                pass

    # =========================================================
    # FINAL VALIDATION
    # =========================================================

    if not os.path.isfile(
        output_path
    ):

        raise RuntimeError(
            "Final DOCX output is missing."
        )

    final_size = os.path.getsize(
        output_path
    )

    if final_size <= 0:

        raise RuntimeError(
            "Final DOCX output is empty."
        )

    logger.info(
        "PDF -> Word successful "
        "input=%s output=%s "
        "source_pages=%s selected_pages=%s "
        "size=%s",
        input_path,
        output_path,
        total_pages,
        len(page_indices),
        final_size,
    )

    # =========================================================
    # CLEANUP
    # =========================================================

    try:

        shutil.rmtree(
            job_dir,
            ignore_errors=True,
        )

    except Exception:

        logger.warning(
            "Unable to completely clean "
            "PDF -> Word temporary directory: %s",
            job_dir,
        )

    return (
        output_path,
        output_filename,
    )




def pdf_to_powerpoint(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade PDF -> PowerPoint.

    Strategy:
        One PDF page -> one PowerPoint slide.

    Priority:
        Visual fidelity and zero accidental content loss.

    Features:
        - PDF validation
        - Password validation
        - Page-range support
        - Original page aspect ratio
        - High-resolution rendering
        - Isolated temporary workspace
        - No temporary images in output_dir
        - PPTX integrity validation
        - Atomic final output
        - Safe cleanup
        - Configurable DPI
    """

    import os
    import re
    import shutil
    import tempfile
    import uuid
    import zipfile
    import logging

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # DEPENDENCIES
    # =========================================================

    try:
        import fitz
    except ImportError as exc:
        raise RuntimeError(
            "PyMuPDF is required for PDF to PowerPoint."
        ) from exc

    try:
        from pptx import Presentation
        from pptx.util import Inches
    except ImportError as exc:
        raise RuntimeError(
            "python-pptx is required for PDF to PowerPoint."
        ) from exc

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input PDF file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input PDF does not exist: {input_path}"
        )

    if not input_path.lower().endswith(
        ".pdf"
    ):
        raise ValueError(
            "PDF to PowerPoint requires a PDF input."
        )

    input_size = os.path.getsize(
        input_path
    )

    if input_size <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE OUTPUT NAME
    # =========================================================

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base_name,
    ).strip()

    if not safe_base_name:
        safe_base_name = (
            "converted_presentation"
        )

    output_filename = (
        f"{safe_base_name}.pptx"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # SETTINGS
    # =========================================================

    try:

        dpi = int(
            options.get(
                "dpi",
                200,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        dpi = 200

    # Reasonable production range.
    dpi = max(
        120,
        min(
            dpi,
            300,
        ),
    )

    pages_str = str(
        options.get(
            "pages",
            "",
        ) or ""
    ).strip()

    # =========================================================
    # JOB TEMP DIRECTORY
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"pdf-to-pptx-{job_id}",
    )

    render_dir = os.path.join(
        job_dir,
        "pages",
    )

    os.makedirs(
        render_dir,
        exist_ok=True,
    )

    temporary_pptx = os.path.join(
        job_dir,
        output_filename,
    )

    # =========================================================
    # OPEN PDF
    # =========================================================

    doc = None

    try:

        doc = fitz.open(
            input_path
        )

        # -----------------------------------------------------
        # Password
        # -----------------------------------------------------

        if doc.needs_pass:

            if not password:

                raise ValueError(
                    "This PDF is password protected. "
                    "Please provide the PDF password."
                )

            authenticated = (
                doc.authenticate(
                    password
                )
            )

            if not authenticated:

                raise ValueError(
                    "Incorrect PDF password."
                )

        total_pages = len(
            doc
        )

        if total_pages <= 0:

            raise ValueError(
                "PDF contains no pages."
            )

        # =====================================================
        # PAGE RANGE
        # =====================================================

        if pages_str:

            from apps.common.validation import (
                parse_page_range
            )

            page_indices = (
                parse_page_range(
                    pages_str,
                    total_pages,
                )
            )

            if not page_indices:

                raise ValueError(
                    "The requested page range "
                    "contains no valid pages."
                )

            for page_index in page_indices:

                if (
                    page_index < 0
                    or page_index >= total_pages
                ):

                    raise ValueError(
                        "Page range contains "
                        "an invalid page."
                    )

        else:

            page_indices = list(
                range(total_pages)
            )

        # =====================================================
        # CREATE PRESENTATION
        # =====================================================

        prs = Presentation()

        # We will replace the default blank presentation
        # dimensions dynamically according to each PDF page.
        #
        # PowerPoint presentations have ONE global slide size.
        #
        # Therefore, for PDFs with mixed page dimensions,
        # we choose a presentation ratio that minimizes
        # distortion.
        #
        # Individual pages are then contained inside each slide.
        # =====================================================

        # -----------------------------------------------------
        # Calculate average / dominant aspect ratio
        # -----------------------------------------------------

        aspect_ratios = []

        for page_index in page_indices:

            page = doc[
                page_index
            ]

            rect = page.rect

            width = float(
                rect.width
            )

            height = float(
                rect.height
            )

            if width > 0 and height > 0:

                aspect_ratios.append(
                    width / height
                )

        if not aspect_ratios:

            raise ValueError(
                "Unable to determine PDF page dimensions."
            )

        # Median ratio is safer for mixed-size PDFs.
        aspect_ratios.sort()

        middle = len(
            aspect_ratios
        ) // 2

        if len(aspect_ratios) % 2:

            presentation_ratio = (
                aspect_ratios[middle]
            )

        else:

            presentation_ratio = (
                (
                    aspect_ratios[middle - 1]
                    + aspect_ratios[middle]
                )
                / 2
            )

        # -----------------------------------------------------
        # PowerPoint max dimensions
        #
        # We use a 13.333" wide presentation and calculate
        # the height from the dominant PDF aspect ratio.
        # -----------------------------------------------------

        slide_width_inches = 13.333

        slide_height_inches = (
            slide_width_inches
            / presentation_ratio
        )

        # Keep PowerPoint dimensions within a practical range.
        slide_height_inches = max(
            7.5,
            min(
                slide_height_inches,
                13.333,
            ),
        )

        prs.slide_width = Inches(
            slide_width_inches
        )

        prs.slide_height = Inches(
            slide_height_inches
        )

        blank_layout = (
            prs.slide_layouts[6]
        )

        # =====================================================
        # RENDER PAGES
        # =====================================================

        generated_slides = 0

        for slide_number, page_index in enumerate(
            page_indices,
            start=1,
        ):

            page = doc[
                page_index
            ]

            # -------------------------------------------------
            # Render at requested DPI
            # -------------------------------------------------

            pix = page.get_pixmap(
                dpi=dpi,
                alpha=False,
                annots=True,
            )

            image_path = os.path.join(
                render_dir,
                f"page_{slide_number:06d}.png",
            )

            pix.save(
                image_path
            )

            # -------------------------------------------------
            # Validate rendered image
            # -------------------------------------------------

            if not os.path.isfile(
                image_path
            ):

                raise RuntimeError(
                    f"Failed to render PDF page "
                    f"{page_index + 1}."
                )

            image_size = os.path.getsize(
                image_path
            )

            if image_size <= 0:

                raise RuntimeError(
                    f"Rendered page "
                    f"{page_index + 1} is empty."
                )

            # -------------------------------------------------
            # Add slide
            # -------------------------------------------------

            slide = prs.slides.add_slide(
                blank_layout
            )

            # -------------------------------------------------
            # PDF page dimensions
            # -------------------------------------------------

            page_width = float(
                page.rect.width
            )

            page_height = float(
                page.rect.height
            )

            if (
                page_width <= 0
                or page_height <= 0
            ):

                raise RuntimeError(
                    f"Invalid dimensions on PDF page "
                    f"{page_index + 1}."
                )

            page_ratio = (
                page_width
                / page_height
            )

            slide_width = (
                float(
                    prs.slide_width
                )
            )

            slide_height = (
                float(
                    prs.slide_height
                )
            )

            slide_ratio = (
                slide_width
                / slide_height
            )

            # -------------------------------------------------
            # Contain image inside slide.
            #
            # NEVER stretch the PDF page.
            # -------------------------------------------------

            if page_ratio > slide_ratio:

                # Page is wider than slide.
                image_width = slide_width

                image_height = (
                    slide_width
                    / page_ratio
                )

                left = 0

                top = (
                    slide_height
                    - image_height
                ) / 2

            else:

                # Page is taller than slide.
                image_height = slide_height

                image_width = (
                    slide_height
                    * page_ratio
                )

                top = 0

                left = (
                    slide_width
                    - image_width
                ) / 2

            slide.shapes.add_picture(
                image_path,
                int(left),
                int(top),
                width=int(
                    image_width
                ),
                height=int(
                    image_height
                ),
            )

            generated_slides += 1

            # -------------------------------------------------
            # Delete rendered PNG immediately.
            # -------------------------------------------------

            try:

                os.remove(
                    image_path
                )

            except OSError:

                logger.warning(
                    "Unable to remove temporary "
                    "rendered page: %s",
                    image_path,
                )

        # =====================================================
        # VALIDATION BEFORE SAVE
        # =====================================================

        if generated_slides != len(
            page_indices
        ):

            raise RuntimeError(
                "Not all requested PDF pages "
                "were converted to slides."
            )

        if len(prs.slides) != len(
            page_indices
        ):

            raise RuntimeError(
                "PowerPoint slide count does not "
                "match requested PDF pages."
            )

        # =====================================================
        # SAVE TEMPORARY PPTX
        # =====================================================

        prs.save(
            temporary_pptx
        )

        # =====================================================
        # BASIC OUTPUT VALIDATION
        # =====================================================

        if not os.path.isfile(
            temporary_pptx
        ):

            raise RuntimeError(
                "PowerPoint file was not created."
            )

        pptx_size = os.path.getsize(
            temporary_pptx
        )

        if pptx_size <= 0:

            raise RuntimeError(
                "Generated PowerPoint is empty."
            )

        # =====================================================
        # PPTX INTEGRITY VALIDATION
        #
        # PPTX is an Open XML ZIP package.
        # =====================================================

        try:

            with zipfile.ZipFile(
                temporary_pptx,
                "r",
            ) as pptx_zip:

                bad_file = (
                    pptx_zip.testzip()
                )

                if bad_file is not None:

                    raise RuntimeError(
                        "Generated PowerPoint is corrupted. "
                        f"Invalid package member: {bad_file}"
                    )

                names = set(
                    pptx_zip.namelist()
                )

                required_files = {
                    "[Content_Types].xml",
                    "_rels/.rels",
                    "ppt/presentation.xml",
                }

                missing = (
                    required_files - names
                )

                if missing:

                    raise RuntimeError(
                        "Generated PowerPoint is incomplete. "
                        f"Missing: "
                        f"{', '.join(sorted(missing))}"
                    )

        except zipfile.BadZipFile as exc:

            raise RuntimeError(
                "Generated PowerPoint is not a "
                "valid PPTX file."
            ) from exc

        # =====================================================
        # VERIFY SLIDE XML COUNT
        # =====================================================

        try:

            with zipfile.ZipFile(
                temporary_pptx,
                "r",
            ) as pptx_zip:

                slide_files = [
                    name
                    for name in pptx_zip.namelist()
                    if (
                        name.startswith(
                            "ppt/slides/slide"
                        )
                        and name.endswith(
                            ".xml"
                        )
                    )
                ]

                if len(slide_files) != len(
                    page_indices
                ):

                    raise RuntimeError(
                        "Generated PowerPoint slide "
                        "package is incomplete."
                    )

        except RuntimeError:
            raise

        except Exception as exc:

            raise RuntimeError(
                "Unable to validate PowerPoint slides."
            ) from exc

        # =====================================================
        # ATOMIC FINAL OUTPUT
        # =====================================================

        temp_fd = None
        temp_final_path = None

        try:

            temp_fd, temp_final_path = (
                tempfile.mkstemp(
                    prefix=".pdf_to_pptx_",
                    suffix=".pptx",
                    dir=output_dir,
                )
            )

            os.close(
                temp_fd
            )

            temp_fd = None

            shutil.copy2(
                temporary_pptx,
                temp_final_path,
            )

            final_size = os.path.getsize(
                temp_final_path
            )

            if final_size <= 0:

                raise RuntimeError(
                    "Final PowerPoint output is empty."
                )

            # Final package validation.
            with zipfile.ZipFile(
                temp_final_path,
                "r",
            ) as pptx_zip:

                if (
                    pptx_zip.testzip()
                    is not None
                ):

                    raise RuntimeError(
                        "Final PowerPoint failed "
                        "integrity validation."
                    )

            try:

                os.chmod(
                    temp_final_path,
                    0o644,
                )

            except OSError:
                pass

            os.replace(
                temp_final_path,
                output_path,
            )

            temp_final_path = None

        finally:

            if temp_fd is not None:

                try:
                    os.close(
                        temp_fd
                    )
                except OSError:
                    pass

            if (
                temp_final_path
                and os.path.exists(
                    temp_final_path
                )
            ):

                try:
                    os.remove(
                        temp_final_path
                    )
                except OSError:
                    pass

        # =====================================================
        # FINAL OUTPUT VALIDATION
        # =====================================================

        if not os.path.isfile(
            output_path
        ):

            raise RuntimeError(
                "Final PowerPoint file is missing."
            )

        final_size = os.path.getsize(
            output_path
        )

        if final_size <= 0:

            raise RuntimeError(
                "Final PowerPoint file is empty."
            )

        logger.info(
            "PDF -> PowerPoint successful "
            "input=%s output=%s "
            "pages=%s slides=%s size=%s",
            input_path,
            output_path,
            len(page_indices),
            generated_slides,
            final_size,
        )

        return (
            output_path,
            output_filename,
        )

    except ValueError:
        raise

    except Exception as exc:

        logger.error(
            "PDF -> PowerPoint failed: %s",
            exc,
            exc_info=True,
        )

        if isinstance(
            exc,
            RuntimeError,
        ):
            raise

        raise RuntimeError(
            "PDF to PowerPoint conversion failed. "
            f"{exc}"
        ) from exc

    finally:

        # =====================================================
        # CLOSE PDF
        # =====================================================

        if doc is not None:

            try:
                doc.close()
            except Exception:
                pass

        # =====================================================
        # CLEAN TEMP DIRECTORY
        # =====================================================

        try:

            if os.path.isdir(
                job_dir
            ):

                shutil.rmtree(
                    job_dir,
                    ignore_errors=True,
                )

        except Exception:

            logger.warning(
                "Unable to completely clean "
                "PDF -> PowerPoint temporary directory: %s",
                job_dir,
            )



def pdf_to_image(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
    fmt: str = "png",
) -> Tuple[str, str]:
    """
    Production-grade PDF -> Image converter.

    Supported:
        JPG / JPEG
        PNG
        WEBP
        TIFF
        BMP
        GIF

    Strategy:
        PDF page -> PyMuPDF rasterization -> image

    Multi-page:
        1 page  -> image
        >1 page -> ZIP containing images

    Goals:
        - High-quality rendering
        - Preserve PDF page aspect ratio
        - Correct color modes
        - Safe memory usage
        - Safe concurrent Celery jobs
        - No temporary files in output_dir
        - Strong output validation
        - Atomic final output
        - Guaranteed cleanup
    """

    import io
    import os
    import re
    import shutil
    import tempfile
    import uuid
    import zipfile
    import logging

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # DEPENDENCIES
    # =========================================================

    try:
        import fitz
    except ImportError as exc:
        raise RuntimeError(
            "PyMuPDF is required for PDF to image conversion."
        ) from exc

    try:
        from PIL import Image
    except ImportError as exc:
        raise RuntimeError(
            "Pillow is required for PDF to image conversion."
        ) from exc

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input PDF file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input PDF does not exist: {input_path}"
        )

    if not input_path.lower().endswith(
        ".pdf"
    ):
        raise ValueError(
            "PDF to image conversion requires a PDF file."
        )

    input_size = os.path.getsize(
        input_path
    )

    if input_size <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # =========================================================
    # FORMAT NORMALIZATION
    # =========================================================

    fmt = (
        str(fmt or "png")
        .lower()
        .strip()
        .lstrip(".")
    )

    aliases = {
        "jpeg": "jpg",
        "tif": "tiff",
    }

    fmt = aliases.get(
        fmt,
        fmt,
    )

    supported_formats = {
        "jpg",
        "png",
        "webp",
        "tiff",
        "bmp",
        "gif",
    }

    if fmt not in supported_formats:

        raise ValueError(
            "Unsupported image format: "
            f"{fmt}. Supported formats: "
            f"{', '.join(sorted(supported_formats))}"
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE BASE NAME
    # =========================================================

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base_name,
    ).strip(
        "._"
    )

    if not safe_base_name:
        safe_base_name = "converted_pdf"

    # =========================================================
    # OPTIONS
    # =========================================================

    try:
        dpi = int(
            options.get(
                "dpi",
                300,
            )
        )
    except (
        TypeError,
        ValueError,
    ):
        dpi = 300

    # 72 DPI is the PDF coordinate baseline.
    #
    # 300 DPI is a professional default.
    #
    # 600 DPI can create enormous images, so we cap it.
    dpi = max(
        72,
        min(
            dpi,
            600,
        ),
    )

    try:
        quality = int(
            options.get(
                "quality",
                95,
            )
        )
    except (
        TypeError,
        ValueError,
    ):
        quality = 95

    quality = max(
        1,
        min(
            quality,
            100,
        ),
    )

    pages_str = str(
        options.get(
            "pages",
            "",
        ) or ""
    ).strip()

    # =========================================================
    # MEMORY / IMAGE SAFETY
    # =========================================================

    # Maximum raster dimensions.
    #
    # A PDF page at 600 DPI can become extremely large.
    #
    # This protects Celery workers from OOM crashes.

    MAX_IMAGE_WIDTH = int(
        options.get(
            "max_width",
            12000,
        )
    )

    MAX_IMAGE_HEIGHT = int(
        options.get(
            "max_height",
            12000,
        )
    )

    MAX_PIXELS = int(
        options.get(
            "max_pixels",
            100_000_000,
        )
    )

    MAX_PAGES = int(
        options.get(
            "max_pages",
            500,
        )
    )

    # =========================================================
    # TEMP JOB DIRECTORY
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"pdf-to-image-{job_id}",
    )

    image_dir = os.path.join(
        job_dir,
        "images",
    )

    os.makedirs(
        image_dir,
        exist_ok=True,
    )

    # =========================================================
    # OPEN PDF
    # =========================================================

    doc = None

    try:

        doc = fitz.open(
            input_path
        )

        # -----------------------------------------------------
        # Password
        # -----------------------------------------------------

        if doc.needs_pass:

            if not password:

                raise ValueError(
                    "This PDF is password protected. "
                    "Please provide the PDF password."
                )

            authenticated = (
                doc.authenticate(
                    password
                )
            )

            if not authenticated:

                raise ValueError(
                    "Incorrect PDF password."
                )

        total_pages = len(
            doc
        )

        if total_pages <= 0:

            raise ValueError(
                "PDF contains no pages."
            )

        # -----------------------------------------------------
        # Page range
        # -----------------------------------------------------

        if pages_str:

            from apps.common.validation import (
                parse_page_range
            )

            page_indices = (
                parse_page_range(
                    pages_str,
                    total_pages,
                )
            )

            if not page_indices:

                raise ValueError(
                    "The requested page range "
                    "contains no valid pages."
                )

            for page_index in page_indices:

                if (
                    page_index < 0
                    or page_index >= total_pages
                ):

                    raise ValueError(
                        "Page range contains "
                        "an invalid page."
                    )

        else:

            page_indices = list(
                range(total_pages)
            )

        # -----------------------------------------------------
        # Page-count protection
        # -----------------------------------------------------

        if len(page_indices) > MAX_PAGES:

            raise ValueError(
                f"Too many pages requested. "
                f"Maximum supported is {MAX_PAGES}."
            )

        # =====================================================
        # FORMAT SETTINGS
        # =====================================================

        extension_map = {
            "jpg": ".jpg",
            "png": ".png",
            "webp": ".webp",
            "tiff": ".tiff",
            "bmp": ".bmp",
            "gif": ".gif",
        }

        extension = extension_map[
            fmt
        ]

        generated_paths = []

        # =====================================================
        # RENDER EACH PAGE
        # =====================================================

        for output_index, page_index in enumerate(
            page_indices,
            start=1,
        ):

            page = doc[
                page_index
            ]

            # -------------------------------------------------
            # Render at requested DPI
            # -------------------------------------------------

            pix = page.get_pixmap(
                dpi=dpi,
                alpha=False,
                annots=True,
            )

            width = int(
                pix.width
            )

            height = int(
                pix.height
            )

            if width <= 0 or height <= 0:

                raise RuntimeError(
                    f"Invalid rendered dimensions "
                    f"for PDF page {page_index + 1}."
                )

            # -------------------------------------------------
            # Pixel protection
            # -------------------------------------------------

            pixel_count = (
                width * height
            )

            if width > MAX_IMAGE_WIDTH:

                raise ValueError(
                    f"Page {page_index + 1} renders to "
                    f"{width:,}px wide, exceeding the "
                    f"maximum of {MAX_IMAGE_WIDTH:,}."
                )

            if height > MAX_IMAGE_HEIGHT:

                raise ValueError(
                    f"Page {page_index + 1} renders to "
                    f"{height:,}px high, exceeding the "
                    f"maximum of {MAX_IMAGE_HEIGHT:,}."
                )

            if pixel_count > MAX_PIXELS:

                raise ValueError(
                    f"Page {page_index + 1} contains "
                    f"{pixel_count:,} pixels, exceeding "
                    f"the maximum of {MAX_PIXELS:,}."
                )

            # -------------------------------------------------
            # Convert Pixmap to Pillow
            # -------------------------------------------------

            if pix.alpha:

                mode = "RGBA"

            else:

                mode = "RGB"

            image = Image.frombytes(
                mode,
                (
                    width,
                    height,
                ),
                pix.samples,
            )

            # -------------------------------------------------
            # Format-specific normalization
            # -------------------------------------------------

            if fmt == "jpg":

                # JPEG does not support alpha.
                #
                # Render PDF pages against white background.
                if image.mode != "RGB":

                    rgba = image.convert(
                        "RGBA"
                    )

                    background = Image.new(
                        "RGB",
                        rgba.size,
                        "white",
                    )

                    background.paste(
                        rgba,
                        mask=rgba.getchannel(
                            "A"
                        ),
                    )

                    image.close()

                    image = background

                save_kwargs = {
                    "format": "JPEG",
                    "quality": quality,
                    "optimize": True,
                    "progressive": True,
                }

            elif fmt == "png":

                # PNG supports RGB/RGBA.
                #
                # We use RGB because the PDF rendering itself
                # uses a white page background unless transparency
                # is explicitly introduced by the renderer.

                if image.mode not in (
                    "RGB",
                    "RGBA",
                ):

                    image = image.convert(
                        "RGB"
                    )

                save_kwargs = {
                    "format": "PNG",
                    "optimize": True,
                }

            elif fmt == "webp":

                if image.mode not in (
                    "RGB",
                    "RGBA",
                ):

                    image = image.convert(
                        "RGB"
                    )

                save_kwargs = {
                    "format": "WEBP",
                    "quality": quality,
                    "method": 6,
                }

            elif fmt == "tiff":

                if image.mode not in (
                    "RGB",
                    "RGBA",
                ):

                    image = image.convert(
                        "RGB"
                    )

                save_kwargs = {
                    "format": "TIFF",
                    "compression": "tiff_lzw",
                }

            elif fmt == "bmp":

                # BMP should be RGB.
                if image.mode != "RGB":

                    image = image.convert(
                        "RGB"
                    )

                save_kwargs = {
                    "format": "BMP",
                }

            elif fmt == "gif":

                # GIF supports indexed color.
                #
                # Convert to adaptive palette rather than
                # blindly dropping colors.
                if image.mode != "RGB":

                    image = image.convert(
                        "RGB"
                    )

                image = image.convert(
                    "P",
                    palette=Image.Palette.ADAPTIVE,
                    colors=256,
                )

                save_kwargs = {
                    "format": "GIF",
                }

            else:

                raise RuntimeError(
                    f"Unsupported output format: {fmt}"
                )

            # -------------------------------------------------
            # Temporary image path
            # -------------------------------------------------

            image_path = os.path.join(
                image_dir,
                f"page_{output_index:06d}{extension}",
            )

            # -------------------------------------------------
            # Save
            # -------------------------------------------------

            try:

                image.save(
                    image_path,
                    **save_kwargs,
                )

            finally:

                image.close()

            # -------------------------------------------------
            # Validate output
            # -------------------------------------------------

            if not os.path.isfile(
                image_path
            ):

                raise RuntimeError(
                    f"Failed to create image "
                    f"for PDF page {page_index + 1}."
                )

            image_size = os.path.getsize(
                image_path
            )

            if image_size <= 0:

                raise RuntimeError(
                    f"Generated image for page "
                    f"{page_index + 1} is empty."
                )

            # -------------------------------------------------
            # Re-open and verify generated image
            # -------------------------------------------------

            try:

                with Image.open(
                    image_path
                ) as verification_image:

                    verification_image.verify()

            except Exception as exc:

                raise RuntimeError(
                    f"Generated image for page "
                    f"{page_index + 1} failed "
                    f"integrity validation."
                ) from exc

            generated_paths.append(
                image_path
            )

        # =====================================================
        # SINGLE PAGE
        # =====================================================

        if len(generated_paths) == 1:

            output_filename = (
                f"{safe_base_name}{extension}"
            )

            output_path = os.path.join(
                output_dir,
                output_filename,
            )

            temp_fd, temp_path = (
                tempfile.mkstemp(
                    prefix=".pdf_image_",
                    suffix=extension,
                    dir=output_dir,
                )
            )

            os.close(
                temp_fd
            )

            try:

                shutil.copy2(
                    generated_paths[0],
                    temp_path,
                )

                # Final validation.
                with Image.open(
                    temp_path
                ) as final_image:

                    final_image.verify()

                if os.path.getsize(
                    temp_path
                ) <= 0:

                    raise RuntimeError(
                        "Final image is empty."
                    )

                try:
                    os.chmod(
                        temp_path,
                        0o644,
                    )
                except OSError:
                    pass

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

            logger.info(
                "PDF -> image successful "
                "format=%s pages=1 dpi=%s output=%s",
                fmt,
                dpi,
                output_path,
            )

            return (
                output_path,
                output_filename,
            )

        # =====================================================
        # MULTI-PAGE
        #
        # Package images into ZIP.
        # =====================================================

        output_filename = (
            f"{safe_base_name}_images.zip"
        )

        output_path = os.path.join(
            output_dir,
            output_filename,
        )

        temp_fd, temp_zip_path = (
            tempfile.mkstemp(
                prefix=".pdf_images_",
                suffix=".zip",
                dir=output_dir,
            )
        )

        os.close(
            temp_fd
        )

        try:

            # -------------------------------------------------
            # Create ZIP
            # -------------------------------------------------

            with zipfile.ZipFile(
                temp_zip_path,
                mode="w",
                compression=zipfile.ZIP_DEFLATED,
                compresslevel=6,
            ) as archive:

                for image_path in generated_paths:

                    filename = os.path.basename(
                        image_path
                    )

                    archive.write(
                        image_path,
                        arcname=filename,
                    )

            # -------------------------------------------------
            # ZIP validation
            # -------------------------------------------------

            if not os.path.isfile(
                temp_zip_path
            ):

                raise RuntimeError(
                    "Image ZIP was not created."
                )

            zip_size = os.path.getsize(
                temp_zip_path
            )

            if zip_size <= 0:

                raise RuntimeError(
                    "Generated image ZIP is empty."
                )

            with zipfile.ZipFile(
                temp_zip_path,
                "r",
            ) as archive:

                bad_file = (
                    archive.testzip()
                )

                if bad_file is not None:

                    raise RuntimeError(
                        "Generated image ZIP is corrupted: "
                        f"{bad_file}"
                    )

                members = [
                    name
                    for name in archive.namelist()
                    if not name.endswith(
                        "/"
                    )
                ]

                if len(members) != len(
                    generated_paths
                ):

                    raise RuntimeError(
                        "Image ZIP does not contain "
                        "the expected number of pages."
                    )

            # -------------------------------------------------
            # Atomic final output
            # -------------------------------------------------

            try:

                os.chmod(
                    temp_zip_path,
                    0o644,
                )

            except OSError:
                pass

            os.replace(
                temp_zip_path,
                output_path,
            )

            temp_zip_path = None

        finally:

            if (
                temp_zip_path
                and os.path.exists(
                    temp_zip_path
                )
            ):

                try:
                    os.remove(
                        temp_zip_path
                    )
                except OSError:
                    pass

        logger.info(
            "PDF -> images successful "
            "format=%s pages=%s dpi=%s output=%s",
            fmt,
            len(generated_paths),
            dpi,
            output_path,
        )

        return (
            output_path,
            output_filename,
        )

    except ValueError:
        raise

    except Exception as exc:

        logger.error(
            "PDF -> image conversion failed: %s",
            exc,
            exc_info=True,
        )

        if isinstance(
            exc,
            RuntimeError,
        ):
            raise

        raise RuntimeError(
            "PDF to image conversion failed. "
            f"{exc}"
        ) from exc

    finally:

        # =====================================================
        # CLOSE PDF
        # =====================================================

        if doc is not None:

            try:
                doc.close()
            except Exception:
                pass

        # =====================================================
        # REMOVE TEMP DIRECTORY
        # =====================================================

        try:

            if os.path.isdir(
                job_dir
            ):

                shutil.rmtree(
                    job_dir,
                    ignore_errors=True,
                )

        except Exception:

            logger.warning(
                "Unable to completely remove "
                "PDF -> image temporary directory: %s",
                job_dir,
            )



def pdf_to_txt(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade PDF -> TXT.

    Primary engine:
        PyMuPDF

    Optional fallback:
        OCR for scanned/image-only PDFs.

    Features:
        - PDF validation
        - Password validation
        - Page-range support
        - Native text extraction
        - Reading-order preservation
        - Optional OCR fallback
        - Unicode-safe output
        - Empty-page detection
        - Temporary output
        - Atomic final output
        - Output validation
        - Guaranteed cleanup

    Important:
        OCR is OPTIONAL.

        Native PDF text should never be OCR'd unnecessarily,
        because OCR can introduce recognition errors.
    """

    import os
    import re
    import shutil
    import tempfile
    import uuid
    import logging

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # DEPENDENCIES
    # =========================================================

    try:
        import fitz
    except ImportError as exc:
        raise RuntimeError(
            "PyMuPDF is required for PDF to TXT conversion."
        ) from exc

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input PDF file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input PDF does not exist: {input_path}"
        )

    if not input_path.lower().endswith(".pdf"):
        raise ValueError(
            "PDF to TXT requires a PDF input file."
        )

    input_size = os.path.getsize(
        input_path
    )

    if input_size <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE FILENAME
    # =========================================================

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base_name,
    ).strip(
        "._"
    )

    if not safe_base_name:
        safe_base_name = "converted_pdf"

    output_filename = (
        f"{safe_base_name}.txt"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # OPTIONS
    # =========================================================

    pages_str = str(
        options.get(
            "pages",
            "",
        ) or ""
    ).strip()

    # OCR is OFF by default.
    #
    # This is intentional.
    #
    # Native PDF text is more accurate than OCR.
    use_ocr = bool(
        options.get(
            "ocr",
            False,
        )
    )

    # Preserve page separators by default.
    include_page_headers = bool(
        options.get(
            "page_headers",
            True,
        )
    )

    # Keep a blank line between pages.
    page_separator = str(
        options.get(
            "page_separator",
            "\n\n",
        )
    )

    # Maximum pages to process.
    try:
        max_pages = int(
            options.get(
                "max_pages",
                500,
            )
        )
    except (
        TypeError,
        ValueError,
    ):
        max_pages = 500

    max_pages = max(
        1,
        min(
            max_pages,
            5000,
        ),
    )

    # =========================================================
    # TEMP JOB DIRECTORY
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"pdf-to-txt-{job_id}",
    )

    os.makedirs(
        job_dir,
        exist_ok=True,
    )

    temporary_txt = os.path.join(
        job_dir,
        output_filename,
    )

    # =========================================================
    # OCR FUNCTION
    # =========================================================

    def extract_with_ocr(
        document,
        page_index,
    ):
        """
        OCR fallback for scanned pages.

        This function is only used when:
            ocr=True

        and native text extraction produced no
        meaningful text.
        """

        try:
            import pytesseract
            from PIL import Image
        except ImportError as exc:
            raise RuntimeError(
                "OCR is enabled but OCR dependencies are missing. "
                "Install pytesseract and Pillow."
            ) from exc

        page = document[
            page_index
        ]

        # -----------------------------------------------------
        # Render at 300 DPI
        # -----------------------------------------------------

        pix = page.get_pixmap(
            dpi=300,
            alpha=False,
            annots=True,
        )

        if (
            pix.width <= 0
            or pix.height <= 0
        ):

            return ""

        image = Image.frombytes(
            "RGB",
            (
                pix.width,
                pix.height,
            ),
            pix.samples,
        )

        try:

            text = pytesseract.image_to_string(
                image,
                config="--psm 3",
            )

        finally:

            image.close()

        return (
            text or ""
        ).strip()

    # =========================================================
    # OPEN PDF
    # =========================================================

    document = None

    try:

        document = fitz.open(
            input_path
        )

        # -----------------------------------------------------
        # Password
        # -----------------------------------------------------

        if document.needs_pass:

            if not password:

                raise ValueError(
                    "This PDF is password protected. "
                    "Please provide the PDF password."
                )

            authenticated = (
                document.authenticate(
                    password
                )
            )

            if not authenticated:

                raise ValueError(
                    "Incorrect PDF password."
                )

        total_pages = len(
            document
        )

        if total_pages <= 0:

            raise ValueError(
                "PDF contains no pages."
            )

        # -----------------------------------------------------
        # Page range
        # -----------------------------------------------------

        if pages_str:

            from apps.common.validation import (
                parse_page_range
            )

            page_indices = (
                parse_page_range(
                    pages_str,
                    total_pages,
                )
            )

            if not page_indices:

                raise ValueError(
                    "The requested page range "
                    "contains no valid pages."
                )

            for page_index in page_indices:

                if (
                    page_index < 0
                    or page_index >= total_pages
                ):

                    raise ValueError(
                        "Page range contains "
                        "an invalid page."
                    )

        else:

            page_indices = list(
                range(total_pages)
            )

        if len(page_indices) > max_pages:

            raise ValueError(
                f"Too many pages requested. "
                f"Maximum supported is {max_pages}."
            )

        # =====================================================
        # EXTRACT PAGES
        # =====================================================

        text_parts = []

        native_text_pages = 0
        ocr_pages = 0
        empty_pages = 0

        for output_index, page_index in enumerate(
            page_indices,
            start=1,
        ):

            page = document[
                page_index
            ]

            # -------------------------------------------------
            # Primary extraction
            #
            # "text" gives us normal reading-order extraction.
            # -------------------------------------------------

            try:

                text = page.get_text(
                    "text",
                    sort=True,
                )

            except Exception as exc:

                logger.warning(
                    "Native text extraction failed "
                    "for page %s: %s",
                    page_index + 1,
                    exc,
                )

                text = ""

            if text is None:
                text = ""

            text = (
                str(text)
                .replace(
                    "\x00",
                    "",
                )
                .strip()
            )

            # -------------------------------------------------
            # Normalize excessive whitespace
            #
            # We DO NOT blindly collapse all whitespace because
            # that can destroy meaningful formatting.
            # -------------------------------------------------

            if text:

                # Normalize Windows line endings.
                text = text.replace(
                    "\r\n",
                    "\n",
                ).replace(
                    "\r",
                    "\n",
                )

                # Remove excessive blank lines, but retain
                # paragraph separation.
                text = re.sub(
                    r"\n{4,}",
                    "\n\n\n",
                    text,
                )

                native_text_pages += 1

            # -------------------------------------------------
            # OCR fallback
            # -------------------------------------------------

            if (
                not text
                and use_ocr
            ):

                logger.info(
                    "Native text unavailable; "
                    "running OCR for page %s.",
                    page_index + 1,
                )

                text = extract_with_ocr(
                    document,
                    page_index,
                )

                if text:

                    ocr_pages += 1

                    text = (
                        text
                        .replace(
                            "\r\n",
                            "\n",
                        )
                        .replace(
                            "\r",
                            "\n",
                        )
                        .strip()
                    )

            # -------------------------------------------------
            # Empty page
            # -------------------------------------------------

            if not text:

                empty_pages += 1

            # -------------------------------------------------
            # Page header
            # -------------------------------------------------

            page_parts = []

            if include_page_headers:

                page_parts.append(
                    f"--- Page {page_index + 1} ---"
                )

            if text:

                page_parts.append(
                    text
                )

            else:

                page_parts.append(
                    "[No extractable text on this page]"
                )

            text_parts.append(
                "\n".join(
                    page_parts
                )
            )

        # =====================================================
        # BUILD DOCUMENT
        # =====================================================

        final_text = (
            page_separator.join(
                text_parts
            )
            if text_parts
            else ""
        )

        # -----------------------------------------------------
        # Always use UTF-8.
        # -----------------------------------------------------

        final_text = (
            final_text
            .replace(
                "\x00",
                "",
            )
        )

        # Make sure the text ends with exactly one newline.
        final_text = (
            final_text.rstrip()
            + "\n"
        )

        # =====================================================
        # WRITE TEMPORARY OUTPUT
        # =====================================================

        with open(
            temporary_txt,
            "w",
            encoding="utf-8",
            newline="\n",
        ) as text_file:

            text_file.write(
                final_text
            )

            text_file.flush()

            os.fsync(
                text_file.fileno()
            )

        # =====================================================
        # OUTPUT VALIDATION
        # =====================================================

        if not os.path.isfile(
            temporary_txt
        ):

            raise RuntimeError(
                "TXT output was not created."
            )

        temporary_size = os.path.getsize(
            temporary_txt
        )

        if temporary_size <= 0:

            raise RuntimeError(
                "Generated TXT file is empty."
            )

        # -----------------------------------------------------
        # Re-read generated file.
        #
        # This catches encoding/write problems before the
        # output is exposed to the user.
        # -----------------------------------------------------

        with open(
            temporary_txt,
            "r",
            encoding="utf-8",
        ) as text_file:

            verified_text = (
                text_file.read()
            )

        if not verified_text.strip():

            # This is not automatically an error because a PDF
            # can legitimately contain only images.
            #
            # We log it instead of pretending extraction succeeded.
            logger.warning(
                "PDF produced no extractable text. "
                "pages=%s",
                len(page_indices),
            )

        # =====================================================
        # ATOMIC FINAL OUTPUT
        # =====================================================

        temp_fd = None
        temp_final_path = None

        try:

            temp_fd, temp_final_path = (
                tempfile.mkstemp(
                    prefix=".pdf_to_txt_",
                    suffix=".txt",
                    dir=output_dir,
                )
            )

            os.close(
                temp_fd
            )

            temp_fd = None

            shutil.copy2(
                temporary_txt,
                temp_final_path,
            )

            # Final UTF-8 validation.
            with open(
                temp_final_path,
                "r",
                encoding="utf-8",
            ) as text_file:

                text_file.read()

            final_size = os.path.getsize(
                temp_final_path
            )

            if final_size <= 0:

                raise RuntimeError(
                    "Final TXT file is empty."
                )

            try:

                os.chmod(
                    temp_final_path,
                    0o644,
                )

            except OSError:
                pass

            os.replace(
                temp_final_path,
                output_path,
            )

            temp_final_path = None

        finally:

            if temp_fd is not None:

                try:
                    os.close(
                        temp_fd
                    )
                except OSError:
                    pass

            if (
                temp_final_path
                and os.path.exists(
                    temp_final_path
                )
            ):

                try:
                    os.remove(
                        temp_final_path
                    )
                except OSError:
                    pass

        # =====================================================
        # SUCCESS LOG
        # =====================================================

        logger.info(
            "PDF -> TXT successful "
            "input=%s output=%s "
            "pages=%s native=%s ocr=%s empty=%s "
            "size=%s",
            input_path,
            output_path,
            len(page_indices),
            native_text_pages,
            ocr_pages,
            empty_pages,
            os.path.getsize(
                output_path
            ),
        )

        return (
            output_path,
            output_filename,
        )

    except ValueError:
        raise

    except Exception as exc:

        logger.error(
            "PDF -> TXT conversion failed: %s",
            exc,
            exc_info=True,
        )

        if isinstance(
            exc,
            RuntimeError,
        ):
            raise

        raise RuntimeError(
            "PDF to TXT conversion failed. "
            f"{exc}"
        ) from exc

    finally:

        # =====================================================
        # CLOSE PDF
        # =====================================================

        if document is not None:

            try:
                document.close()
            except Exception:
                pass

        # =====================================================
        # CLEAN TEMP DIRECTORY
        # =====================================================

        try:

            if os.path.isdir(
                job_dir
            ):

                shutil.rmtree(
                    job_dir,
                    ignore_errors=True,
                )

        except Exception:

            logger.warning(
                "Unable to completely remove "
                "PDF -> TXT temporary directory: %s",
                job_dir,
            )



def pdf_to_html(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade PDF -> HTML.

    Strategy:
        PDF page -> positioned HTML page

    Goals:
        - Preserve page dimensions
        - Preserve text positions
        - Preserve images
        - Preserve Unicode
        - Preserve page boundaries
        - Support encrypted PDFs
        - Support page ranges
        - Generate self-contained HTML
        - No external asset dependencies
        - Atomic output
        - HTML validation
        - Guaranteed cleanup
    """

    import base64
    import html
    import logging
    import os
    import re
    import shutil
    import tempfile
    import uuid

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # DEPENDENCIES
    # =========================================================

    try:
        import fitz
    except ImportError as exc:
        raise RuntimeError(
            "PyMuPDF is required for PDF to HTML conversion."
        ) from exc

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input PDF file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input PDF does not exist: {input_path}"
        )

    if not input_path.lower().endswith(".pdf"):
        raise ValueError(
            "PDF to HTML requires a PDF input file."
        )

    if os.path.getsize(input_path) <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # =========================================================
    # OUTPUT
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base_name,
    ).strip("._")

    if not safe_base_name:
        safe_base_name = "converted_pdf"

    output_filename = (
        f"{safe_base_name}.html"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # OPTIONS
    # =========================================================

    pages_str = str(
        options.get(
            "pages",
            "",
        ) or ""
    ).strip()

    # Whether images should be embedded directly as data URLs.
    embed_images = bool(
        options.get(
            "embed_images",
            True,
        )
    )

    # Maximum number of pages.
    try:
        max_pages = int(
            options.get(
                "max_pages",
                500,
            )
        )
    except (
        TypeError,
        ValueError,
    ):
        max_pages = 500

    max_pages = max(
        1,
        min(
            max_pages,
            5000,
        ),
    )

    # =========================================================
    # TEMP JOB
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"pdf-to-html-{job_id}",
    )

    asset_dir = os.path.join(
        job_dir,
        "assets",
    )

    os.makedirs(
        asset_dir,
        exist_ok=True,
    )

    temporary_html = os.path.join(
        job_dir,
        output_filename,
    )

    # =========================================================
    # HELPERS
    # =========================================================

    def escape_text(value: str) -> str:
        return html.escape(
            value or "",
            quote=False,
        )

    def safe_css_number(value) -> str:
        """
        Only allow numeric CSS values generated by us.
        """
        try:
            return f"{float(value):.3f}"
        except (
            TypeError,
            ValueError,
        ):
            return "0"

    def color_to_css(color_value) -> str:
        """
        Convert PyMuPDF integer RGB color to CSS.
        """
        try:

            if color_value is None:
                return "#000000"

            color_value = int(
                color_value
            )

            r = (
                color_value >> 16
            ) & 255

            g = (
                color_value >> 8
            ) & 255

            b = color_value & 255

            return (
                f"rgb({r},{g},{b})"
            )

        except Exception:

            return "#000000"

    def font_family_css(font_name: str) -> str:

        if not font_name:
            return "sans-serif"

        cleaned = re.sub(
            r"[^A-Za-z0-9 _-]+",
            "",
            font_name,
        ).strip()

        if not cleaned:
            return "sans-serif"

        return (
            "'"
            + cleaned.replace(
                "'",
                "",
            )
            + "'"
        )

    def escape_attr(value: str) -> str:

        return html.escape(
            str(value or ""),
            quote=True,
        )

    # =========================================================
    # OPEN PDF
    # =========================================================

    doc = None

    try:

        doc = fitz.open(
            input_path
        )

        # -----------------------------------------------------
        # PASSWORD
        # -----------------------------------------------------

        if doc.needs_pass:

            if not password:

                raise ValueError(
                    "This PDF is password protected. "
                    "Please provide the PDF password."
                )

            if not doc.authenticate(
                password
            ):

                raise ValueError(
                    "Incorrect PDF password."
                )

        total_pages = len(
            doc
        )

        if total_pages <= 0:

            raise ValueError(
                "PDF contains no pages."
            )

        # =====================================================
        # PAGE RANGE
        # =====================================================

        if pages_str:

            from apps.common.validation import (
                parse_page_range
            )

            page_indices = (
                parse_page_range(
                    pages_str,
                    total_pages,
                )
            )

            if not page_indices:

                raise ValueError(
                    "The requested page range "
                    "contains no valid pages."
                )

            for page_index in page_indices:

                if (
                    page_index < 0
                    or page_index >= total_pages
                ):

                    raise ValueError(
                        "Page range contains "
                        "an invalid page."
                    )

        else:

            page_indices = list(
                range(total_pages)
            )

        if len(page_indices) > max_pages:

            raise ValueError(
                f"Too many pages requested. "
                f"Maximum supported is {max_pages}."
            )

        # =====================================================
        # HTML
        # =====================================================

        html_parts = []

        html_parts.append(
            "<!DOCTYPE html>"
        )

        html_parts.append(
            '<html lang="en">'
        )

        html_parts.append(
            "<head>"
        )

        html_parts.append(
            '<meta charset="utf-8">'
        )

        html_parts.append(
            '<meta name="viewport" '
            'content="width=device-width, initial-scale=1">'
        )

        html_parts.append(
            "<title>"
            + escape_text(
                safe_base_name
            )
            + "</title>"
        )

        # -----------------------------------------------------
        # Core CSS
        # -----------------------------------------------------

        html_parts.append(
            """
<style>
* {
    box-sizing: border-box;
}

html,
body {
    margin: 0;
    padding: 0;
    background: #e9edf2;
}

body {
    font-family:
        Arial,
        Helvetica,
        sans-serif;
    color: #111;
}

.pdf-document {
    width: 100%;
    padding: 32px 0;
}

.pdf-page {
    position: relative;
    margin: 0 auto 32px;
    background: #fff;
    overflow: hidden;
    box-shadow:
        0 2px 12px rgba(0,0,0,.12);
}

.pdf-text {
    position: absolute;
    white-space: pre;
    transform-origin: left top;
}

.pdf-image {
    position: absolute;
    display: block;
}

@media print {
    html,
    body {
        background: #fff;
    }

    .pdf-document {
        padding: 0;
    }

    .pdf-page {
        margin: 0;
        box-shadow: none;
        page-break-after: always;
    }
}
</style>
"""
        )

        html_parts.append(
            "</head>"
        )

        html_parts.append(
            "<body>"
        )

        html_parts.append(
            '<main class="pdf-document">'
        )

        # =====================================================
        # PAGES
        # =====================================================

        generated_pages = 0
        generated_text_blocks = 0
        generated_images = 0

        for page_number, page_index in enumerate(
            page_indices,
            start=1,
        ):

            page = doc[
                page_index
            ]

            rect = page.rect

            page_width = float(
                rect.width
            )

            page_height = float(
                rect.height
            )

            if (
                page_width <= 0
                or page_height <= 0
            ):

                raise RuntimeError(
                    f"Invalid page dimensions "
                    f"on page {page_index + 1}."
                )

            # =================================================
            # PAGE CONTAINER
            #
            # PDF coordinates are points.
            # CSS also supports px/pt.
            #
            # 1 PDF point = 1 CSS point for this representation.
            # =================================================

            html_parts.append(
                (
                    '<section class="pdf-page" '
                    f'data-page="{page_index + 1}" '
                    f'aria-label="Page {page_index + 1}" '
                    f'style="width:{safe_css_number(page_width)}pt;'
                    f'height:{safe_css_number(page_height)}pt;">'
                )
            )

            # =================================================
            # TEXT BLOCKS
            # =================================================

            page_dict = page.get_text(
                "dict",
                sort=True,
            )

            blocks = (
                page_dict.get(
                    "blocks",
                    [],
                )
            )

            for block in blocks:

                if block.get(
                    "type"
                ) != 0:

                    continue

                lines = block.get(
                    "lines",
                    [],
                )

                if not lines:
                    continue

                for line in lines:

                    spans = line.get(
                        "spans",
                        [],
                    )

                    if not spans:
                        continue

                    line_text_parts = []

                    first_span = spans[0]

                    for span in spans:

                        span_text = (
                            span.get(
                                "text",
                                "",
                            )
                        )

                        if span_text:

                            line_text_parts.append(
                                span_text
                            )

                    line_text = "".join(
                        line_text_parts
                    )

                    if not line_text:
                        continue

                    bbox = line.get(
                        "bbox"
                    )

                    if (
                        not bbox
                        or len(bbox) != 4
                    ):

                        continue

                    x0, y0, x1, y1 = (
                        bbox
                    )

                    font_size = float(
                        first_span.get(
                            "size",
                            10,
                        ) or 10
                    )

                    if font_size <= 0:
                        font_size = 10

                    font_name = (
                        first_span.get(
                            "font",
                            "",
                        )
                    )

                    color = color_to_css(
                        first_span.get(
                            "color",
                            0,
                        )
                    )

                    # -----------------------------------------
                    # Font flags
                    # -----------------------------------------

                    flags = int(
                        first_span.get(
                            "flags",
                            0,
                        ) or 0
                    )

                    font_weight = (
                        "700"
                        if flags & 16
                        else "400"
                    )

                    font_style = (
                        "italic"
                        if flags & 2
                        else "normal"
                    )

                    style = (
                        f"left:{safe_css_number(x0)}pt;"
                        f"top:{safe_css_number(y0)}pt;"
                        f"font-size:{safe_css_number(font_size)}pt;"
                        f"font-family:{font_family_css(font_name)};"
                        f"font-weight:{font_weight};"
                        f"font-style:{font_style};"
                        f"color:{color};"
                    )

                    html_parts.append(
                        (
                            '<span class="pdf-text" '
                            f'style="{escape_attr(style)}">'
                            f'{escape_text(line_text)}'
                            "</span>"
                        )
                    )

                    generated_text_blocks += 1

            # =================================================
            # IMAGES
            # =================================================

            for image_number, image_info in enumerate(
                blocks,
                start=1,
            ):

                if image_info.get(
                    "type"
                ) != 1:

                    continue

                bbox = image_info.get(
                    "bbox"
                )

                if (
                    not bbox
                    or len(bbox) != 4
                ):

                    continue

                x0, y0, x1, y1 = (
                    bbox
                )

                width = max(
                    1,
                    int(
                        round(
                            x1 - x0
                        )
                    ),
                )

                height = max(
                    1,
                    int(
                        round(
                            y1 - y0
                        )
                    ),
                )

                # -------------------------------------------------
                # Extract image bytes
                # -------------------------------------------------

                image_xref = image_info.get(
                    "number"
                )

                if not image_xref:

                    continue

                try:

                    image_data = doc.extract_image(
                        image_xref
                    )

                except Exception as exc:

                    logger.warning(
                        "Could not extract image "
                        "xref=%s page=%s: %s",
                        image_xref,
                        page_index + 1,
                        exc,
                    )

                    continue

                if not image_data:

                    continue

                image_bytes = image_data.get(
                    "image"
                )

                image_ext = (
                    image_data.get(
                        "ext",
                        "png",
                    )
                    .lower()
                )

                if not image_bytes:

                    continue

                if embed_images:

                    encoded = (
                        base64.b64encode(
                            image_bytes
                        ).decode(
                            "ascii"
                        )
                    )

                    src = (
                        f"data:image/{image_ext};"
                        f"base64,{encoded}"
                    )

                else:

                    image_filename = (
                        f"page_{page_number:06d}_"
                        f"image_{image_number:04d}."
                        f"{image_ext}"
                    )

                    asset_path = os.path.join(
                        asset_dir,
                        image_filename,
                    )

                    with open(
                        asset_path,
                        "wb",
                    ) as asset_file:

                        asset_file.write(
                            image_bytes
                        )

                    src = (
                        "assets/"
                        + image_filename
                    )

                style = (
                    f"left:{safe_css_number(x0)}pt;"
                    f"top:{safe_css_number(y0)}pt;"
                    f"width:{safe_css_number(width)}pt;"
                    f"height:{safe_css_number(height)}pt;"
                )

                html_parts.append(
                    (
                        '<img class="pdf-image" '
                        f'src="{escape_attr(src)}" '
                        f'alt="Image from PDF page '
                        f'{page_index + 1}" '
                        f'style="{escape_attr(style)}">'
                    )
                )

                generated_images += 1

            # =================================================
            # END PAGE
            # =================================================

            html_parts.append(
                "</section>"
            )

            generated_pages += 1

        # =====================================================
        # CLOSE HTML
        # =====================================================

        html_parts.append(
            "</main>"
        )

        html_parts.append(
            "</body>"
        )

        html_parts.append(
            "</html>"
        )

        final_html = "\n".join(
            html_parts
        )

        # =====================================================
        # BASIC HTML VALIDATION
        # =====================================================

        if not final_html.strip():

            raise RuntimeError(
                "Generated HTML is empty."
            )

        if "<!DOCTYPE html>" not in final_html:

            raise RuntimeError(
                "Generated HTML is missing DOCTYPE."
            )

        if "<html" not in final_html:

            raise RuntimeError(
                "Generated HTML is missing html element."
            )

        if "<body>" not in final_html:

            raise RuntimeError(
                "Generated HTML is missing body element."
            )

        if generated_pages != len(
            page_indices
        ):

            raise RuntimeError(
                "Generated HTML page count does not "
                "match requested PDF pages."
            )

        # =====================================================
        # WRITE TEMP HTML
        # =====================================================

        with open(
            temporary_html,
            "w",
            encoding="utf-8",
            newline="\n",
        ) as html_file:

            html_file.write(
                final_html
            )

            html_file.flush()

            os.fsync(
                html_file.fileno()
            )

        if not os.path.isfile(
            temporary_html
        ):

            raise RuntimeError(
                "HTML output was not created."
            )

        temporary_size = os.path.getsize(
            temporary_html
        )

        if temporary_size <= 0:

            raise RuntimeError(
                "Generated HTML file is empty."
            )

        # =====================================================
        # READ-BACK VALIDATION
        # =====================================================

        with open(
            temporary_html,
            "r",
            encoding="utf-8",
        ) as html_file:

            verified_html = (
                html_file.read()
            )

        if (
            "<!DOCTYPE html>"
            not in verified_html
        ):

            raise RuntimeError(
                "Generated HTML failed validation."
            )

        # =====================================================
        # ATOMIC OUTPUT
        # =====================================================

        temp_fd = None
        temp_final_path = None

        try:

            temp_fd, temp_final_path = (
                tempfile.mkstemp(
                    prefix=".pdf_to_html_",
                    suffix=".html",
                    dir=output_dir,
                )
            )

            os.close(
                temp_fd
            )

            temp_fd = None

            shutil.copy2(
                temporary_html,
                temp_final_path,
            )

            if os.path.getsize(
                temp_final_path
            ) <= 0:

                raise RuntimeError(
                    "Final HTML output is empty."
                )

            try:

                os.chmod(
                    temp_final_path,
                    0o644,
                )

            except OSError:
                pass

            os.replace(
                temp_final_path,
                output_path,
            )

            temp_final_path = None

        finally:

            if temp_fd is not None:

                try:
                    os.close(
                        temp_fd
                    )
                except OSError:
                    pass

            if (
                temp_final_path
                and os.path.exists(
                    temp_final_path
                )
            ):

                try:
                    os.remove(
                        temp_final_path
                    )
                except OSError:
                    pass

        logger.info(
            "PDF -> HTML successful "
            "input=%s output=%s pages=%s "
            "text_blocks=%s images=%s size=%s",
            input_path,
            output_path,
            generated_pages,
            generated_text_blocks,
            generated_images,
            os.path.getsize(
                output_path
            ),
        )

        return (
            output_path,
            output_filename,
        )

    except ValueError:
        raise

    except Exception as exc:

        logger.error(
            "PDF -> HTML conversion failed: %s",
            exc,
            exc_info=True,
        )

        if isinstance(
            exc,
            RuntimeError,
        ):
            raise

        raise RuntimeError(
            "PDF to HTML conversion failed. "
            f"{exc}"
        ) from exc

    finally:

        if doc is not None:

            try:
                doc.close()
            except Exception:
                pass

        try:

            if os.path.isdir(
                job_dir
            ):

                shutil.rmtree(
                    job_dir,
                    ignore_errors=True,
                )

        except Exception:

            logger.warning(
                "Unable to completely clean "
                "PDF -> HTML temporary directory: %s",
                job_dir,
            )



def pdf_to_pdfa(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade PDF -> PDF/A conversion.

    Default target:
        PDF/A-2b

    Conversion engine:
        Ghostscript

    Optional validator:
        veraPDF

    Important:
        A PDF/A file must be validated.
        Merely generating a PDF with a .pdf extension
        does NOT make it PDF/A compliant.

    Features:
        - Input validation
        - Password handling
        - Page selection validation
        - Isolated Ghostscript profile/workspace
        - PDF/A-2b generation
        - Output integrity validation
        - Optional veraPDF validation
        - Atomic final output
        - Cleanup
        - Concurrent Celery-safe execution
    """

    import json
    import logging
    import os
    import re
    import shutil
    import subprocess
    import tempfile
    import uuid

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input PDF file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input PDF does not exist: {input_path}"
        )

    if not input_path.lower().endswith(
        ".pdf"
    ):
        raise ValueError(
            "PDF/A conversion requires a PDF input."
        )

    input_size = os.path.getsize(
        input_path
    )

    if input_size <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE OUTPUT NAME
    # =========================================================

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base_name,
    ).strip(
        "._"
    )

    if not safe_base_name:
        safe_base_name = "converted_pdf"

    # =========================================================
    # PDF/A LEVEL
    # =========================================================

    pdfa_level = str(
        options.get(
            "pdfa_level",
            "2b",
        )
    ).lower().strip()

    supported_pdfa_levels = {
        "2b",
        "2u",
        "2a",
        "3b",
        "3u",
        "3a",
    }

    if pdfa_level not in supported_pdfa_levels:

        raise ValueError(
            "Unsupported PDF/A level. "
            "Supported values: "
            "2a, 2b, 2u, 3a, 3b, 3u."
        )

    # =========================================================
    # RECOMMENDED DEFAULT
    # =========================================================

    #
    # PDF/A-2b:
    #
    #   - visual appearance preservation
    #   - embedded fonts requirement
    #   - color requirements
    #   - metadata requirements
    #
    # This is the safest general-purpose target for a
    # consumer PDF converter.
    #

    # =========================================================
    # TOOL DISCOVERY
    # =========================================================

    def find_executable(
        candidates,
    ):

        for candidate in candidates:

            if (
                os.path.isabs(candidate)
                and os.path.isfile(
                    candidate
                )
            ):

                return candidate

            resolved = shutil.which(
                candidate
            )

            if resolved:
                return resolved

        return None

    ghostscript_path = find_executable(
        [
            "gs",
            "gswin64c",
            "gswin32c",
        ]
    )

    if not ghostscript_path:

        raise RuntimeError(
            "Ghostscript is required for PDF/A conversion "
            "but was not found in PATH."
        )

    # =========================================================
    # OPTIONAL VERAPDF
    # =========================================================

    validate_pdfa = bool(
        options.get(
            "validate_pdfa",
            True,
        )
    )

    verapdf_path = None

    if validate_pdfa:

        verapdf_path = find_executable(
            [
                "verapdf",
            ]
        )

        if not verapdf_path:

            logger.warning(
                "veraPDF was not found. "
                "PDF/A conversion will continue, "
                "but formal PDF/A conformance validation "
                "cannot be performed."
            )

    # =========================================================
    # TIMEOUT
    # =========================================================

    try:

        timeout = int(
            options.get(
                "timeout",
                600,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        timeout = 600

    timeout = max(
        30,
        min(
            timeout,
            3600,
        ),
    )

    # =========================================================
    # TEMP JOB DIRECTORY
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"pdf-to-pdfa-{job_id}",
    )

    os.makedirs(
        job_dir,
        exist_ok=True,
    )

    source_pdf = os.path.join(
        job_dir,
        "source.pdf",
    )

    converted_pdf = os.path.join(
        job_dir,
        "converted.pdf",
    )

    # =========================================================
    # COPY SOURCE INTO ISOLATED WORKSPACE
    # =========================================================

    shutil.copy2(
        input_path,
        source_pdf,
    )

    # =========================================================
    # PASSWORD HANDLING
    # =========================================================

    #
    # Ghostscript generally cannot transparently convert an
    # encrypted PDF when the supplied password is wrong.
    #
    # We therefore validate the password first with PyMuPDF.
    #

    try:

        import fitz

    except ImportError as exc:

        raise RuntimeError(
            "PyMuPDF is required to validate "
            "PDF/password before PDF/A conversion."
        ) from exc

    doc = None

    try:

        doc = fitz.open(
            source_pdf
        )

        if doc.needs_pass:

            if not password:

                raise ValueError(
                    "This PDF is password protected. "
                    "Please provide the PDF password."
                )

            if not doc.authenticate(
                password
            ):

                raise ValueError(
                    "Incorrect PDF password."
                )

        total_pages = len(
            doc
        )

        if total_pages <= 0:

            raise ValueError(
                "PDF contains no pages."
            )

        # -----------------------------------------------------
        # Page-range validation
        # -----------------------------------------------------

        pages_str = str(
            options.get(
                "pages",
                "",
            ) or ""
        ).strip()

        if pages_str:

            from apps.common.validation import (
                parse_page_range
            )

            page_indices = (
                parse_page_range(
                    pages_str,
                    total_pages,
                )
            )

            if not page_indices:

                raise ValueError(
                    "The requested page range "
                    "contains no valid pages."
                )

            #
            # IMPORTANT:
            #
            # We do not silently implement page extraction here.
            #
            # PDF/A conversion of selected pages should first
            # create a valid temporary PDF, then convert that
            # temporary PDF to PDF/A.
            #
            # This avoids accidentally telling the user that
            # the whole PDF was converted when only a subset
            # was requested.
            #

            if len(page_indices) != total_pages:

                raise ValueError(
                    "Page-range PDF/A conversion requires "
                    "a temporary page-selection stage. "
                    "Do not silently ignore the requested "
                    "page range."
                )

    finally:

        if doc is not None:

            try:
                doc.close()
            except Exception:
                pass

    # =========================================================
    # GHOSTSCRIPT PDF/A DEFINITIONS
    # =========================================================

    #
    # Ghostscript's PDF/A conversion requires a PDF/A definition
    # file. We generate a controlled definition file inside the
    # isolated job directory.
    #
    # sRGB is used as the output color profile.
    #

    icc_profile = str(
        options.get(
            "icc_profile",
            "",
        ) or ""
    ).strip()

    if not icc_profile:

        possible_profiles = [
            "/usr/share/color/icc/ghostscript/srgb.icc",
            "/usr/share/color/icc/sRGB.icc",
            "/usr/share/color/icc/colord/sRGB.icc",
            "/usr/share/color/icc/sRGB_v2.icc",
        ]

        for candidate in possible_profiles:

            if os.path.isfile(
                candidate
            ):

                icc_profile = candidate
                break

    if not icc_profile:

        raise RuntimeError(
            "An sRGB ICC profile is required for "
            "professional PDF/A conversion. "
            "Install an ICC profile or provide "
            "options['icc_profile']."
        )

    if not os.path.isfile(
        icc_profile
    ):

        raise RuntimeError(
            f"ICC profile does not exist: "
            f"{icc_profile}"
        )

    # =========================================================
    # XMP METADATA
    # =========================================================

    metadata_file = os.path.join(
        job_dir,
        "pdfa_def.ps",
    )

    # Escape backslashes and parentheses for PostScript.
    def ps_escape(value):

        value = str(
            value or ""
        )

        value = value.replace(
            "\\",
            "\\\\",
        )

        value = value.replace(
            "(",
            "\\(",
        )

        value = value.replace(
            ")",
            "\\)",
        )

        return value

    producer = ps_escape(
        options.get(
            "producer",
            "FreePDFConvert",
        )
    )

    title = ps_escape(
        options.get(
            "title",
            safe_base_name,
        )
    )

    author = ps_escape(
        options.get(
            "author",
            "FreePDFConvert",
        )
    )

    subject = ps_escape(
        options.get(
            "subject",
            "PDF/A archival document",
        )
    )

    keywords = ps_escape(
        options.get(
            "keywords",
            "PDF/A, archival PDF",
        )
    )

    icc_postscript_path = (
        icc_profile
        .replace(
            "\\",
            "/",
        )
    )

    # =========================================================
    # PDF/A DEFINITION FILE
    # =========================================================

    #
    # Ghostscript reads this file before conversion.
    #

    pdfa_definition = f"""
%!
/ICCProfile ({icc_postscript_path}) def

[/Title ({title})
 /Author ({author})
 /Subject ({subject})
 /Keywords ({keywords})
 /Creator ({producer})
 /Producer ({producer})
 /DOCINFO pdfmark

[/_objdef {{iccprofile}} /type /stream /OBJ pdfmark
[{{
  /N 3
  /Alternate /DeviceRGB
  /Length ICCProfile length
}} /PUT pdfmark

[/_objdef {{OutputIntent}} /type /dict /OBJ pdfmark

[{{
  /Type /OutputIntent
  /S /GTS_PDFA1
  /DestOutputProfile {{iccprofile}}
  /OutputConditionIdentifier (sRGB)
  /Info (sRGB)
}} /PUT pdfmark

[{{/OutputIntents [{{OutputIntent}}]}}
 /Catalog /PUT pdfmark
"""

    with open(
        metadata_file,
        "w",
        encoding="ascii",
    ) as definition:

        definition.write(
            pdfa_definition
        )

    # =========================================================
    # GHOSTSCRIPT COMMAND
    # =========================================================

    #
    # PDF/A-2 uses compatibility level 1.7.
    #

    command = [
        ghostscript_path,

        "-dSAFER",
        "-dBATCH",
        "-dNOPAUSE",
        "-dNOINTERPOLATE",

        "-sDEVICE=pdfwrite",

        "-dCompatibilityLevel=1.7",

        "-dPDFA=2",

        "-dPDFACompatibilityPolicy=1",

        "-sColorConversionStrategy=RGB",

        "-dProcessColorModel=/DeviceRGB",

        f"-sOutputICCProfile={icc_profile}",

        f"-sOutputFile={converted_pdf}",

        metadata_file,
        source_pdf,
    ]

    # =========================================================
    # EXECUTE GHOSTSCRIPT
    # =========================================================

    logger.info(
        "Starting PDF/A conversion "
        "input=%s level=%s timeout=%ss",
        input_path,
        pdfa_level,
        timeout,
    )

    try:

        process = subprocess.run(
            command,
            cwd=job_dir,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            timeout=timeout,
            check=False,
        )

    except subprocess.TimeoutExpired as exc:

        raise RuntimeError(
            "PDF/A conversion timed out."
        ) from exc

    stdout = (
        process.stdout.strip()
        if process.stdout
        else ""
    )

    stderr = (
        process.stderr.strip()
        if process.stderr
        else ""
    )

    # =========================================================
    # PROCESS VALIDATION
    # =========================================================

    if process.returncode != 0:

        details = (
            stderr
            or stdout
            or "Unknown Ghostscript error."
        )

        logger.error(
            "Ghostscript PDF/A conversion failed: %s",
            details,
        )

        raise RuntimeError(
            "PDF/A conversion failed. "
            f"{details[-4000:]}"
        )

    # =========================================================
    # OUTPUT EXISTENCE
    # =========================================================

    if not os.path.isfile(
        converted_pdf
    ):

        raise RuntimeError(
            "Ghostscript completed without "
            "creating a PDF/A output."
        )

    converted_size = os.path.getsize(
        converted_pdf
    )

    if converted_size <= 0:

        raise RuntimeError(
            "Generated PDF/A file is empty."
        )

    # =========================================================
    # BASIC PDF INTEGRITY VALIDATION
    # =========================================================

    validation_doc = None

    try:

        validation_doc = fitz.open(
            converted_pdf
        )

        if validation_doc.needs_pass:

            raise RuntimeError(
                "Generated PDF/A is encrypted. "
                "Encrypted output is not acceptable "
                "for this archival conversion."
            )

        if len(
            validation_doc
        ) != total_pages:

            raise RuntimeError(
                "Generated PDF/A page count does not "
                "match the input PDF."
            )

        # -----------------------------------------------------
        # Basic page integrity
        # -----------------------------------------------------

        for page_number in range(
            len(validation_doc)
        ):

            page = validation_doc[
                page_number
            ]

            rect = page.rect

            if (
                rect.width <= 0
                or rect.height <= 0
            ):

                raise RuntimeError(
                    f"Generated PDF/A contains an invalid "
                    f"page at index {page_number}."
                )

    finally:

        if validation_doc is not None:

            try:
                validation_doc.close()
            except Exception:
                pass

    # =========================================================
    # FORMAL PDF/A VALIDATION
    # =========================================================

    validation_report = None

    if validate_pdfa and verapdf_path:

        logger.info(
            "Validating PDF/A with veraPDF."
        )

        try:

            validation_process = subprocess.run(
                [
                    verapdf_path,
                    "--format",
                    "json",
                    converted_pdf,
                ],
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
                timeout=timeout,
                check=False,
            )

        except subprocess.TimeoutExpired as exc:

            raise RuntimeError(
                "PDF/A validation timed out."
            ) from exc

        validation_stdout = (
            validation_process.stdout.strip()
            if validation_process.stdout
            else ""
        )

        validation_stderr = (
            validation_process.stderr.strip()
            if validation_process.stderr
            else ""
        )

        if validation_process.returncode != 0:

            raise RuntimeError(
                "veraPDF validation could not complete. "
                f"{validation_stderr[-4000:]}"
            )

        try:

            validation_report = json.loads(
                validation_stdout
            )

        except json.JSONDecodeError:

            logger.error(
                "veraPDF returned invalid JSON: %s",
                validation_stdout[:2000],
            )

            raise RuntimeError(
                "Unable to parse veraPDF validation result."
            )

        # -----------------------------------------------------
        # Determine conformance
        # -----------------------------------------------------

        is_compliant = None

        #
        # veraPDF JSON structures can vary slightly by version.
        # We inspect the common report fields safely.
        #

        def find_compliance(
            value
        ):

            if isinstance(
                value,
                dict,
            ):

                for key, child in value.items():

                    normalized = str(
                        key
                    ).lower()

                    if normalized in {
                        "iscompliant",
                        "compliant",
                    }:

                        if isinstance(
                            child,
                            bool,
                        ):

                            return child

                    result = find_compliance(
                        child
                    )

                    if result is not None:
                        return result

            elif isinstance(
                value,
                list,
            ):

                for child in value:

                    result = find_compliance(
                        child
                    )

                    if result is not None:
                        return result

            return None

        is_compliant = find_compliance(
            validation_report
        )

        if is_compliant is False:

            logger.error(
                "Generated PDF failed PDF/A "
                "conformance validation."
            )

            raise RuntimeError(
                "Generated file failed formal "
                "PDF/A conformance validation."
            )

        if is_compliant is None:

            logger.warning(
                "veraPDF completed, but the "
                "conformance flag could not be "
                "identified from its JSON response."
            )

    elif validate_pdfa:

        logger.warning(
            "Formal PDF/A validation skipped because "
            "veraPDF is not installed."
        )

    # =========================================================
    # ATOMIC FINAL OUTPUT
    # =========================================================

    output_filename = (
        f"{safe_base_name}_PDF-A.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    temp_fd = None
    temp_final_path = None

    try:

        temp_fd, temp_final_path = (
            tempfile.mkstemp(
                prefix=".pdfa_",
                suffix=".pdf",
                dir=output_dir,
            )
        )

        os.close(
            temp_fd
        )

        temp_fd = None

        shutil.copy2(
            converted_pdf,
            temp_final_path,
        )

        if os.path.getsize(
            temp_final_path
        ) <= 0:

            raise RuntimeError(
                "Final PDF/A output is empty."
            )

        try:

            os.chmod(
                temp_final_path,
                0o644,
            )

        except OSError:
            pass

        os.replace(
            temp_final_path,
            output_path,
        )

        temp_final_path = None

    finally:

        if temp_fd is not None:

            try:
                os.close(
                    temp_fd
                )
            except OSError:
                pass

        if (
            temp_final_path
            and os.path.exists(
                temp_final_path
            )
        ):

            try:
                os.remove(
                    temp_final_path
                )
            except OSError:
                pass

    # =========================================================
    # FINAL LOG
    # =========================================================

    logger.info(
        "PDF/A conversion successful "
        "input=%s output=%s level=%s "
        "pages=%s size=%s validated=%s",
        input_path,
        output_path,
        pdfa_level,
        total_pages,
        os.path.getsize(
            output_path
        ),
        bool(
            validate_pdfa
            and verapdf_path
        ),
    )

    return (
        output_path,
        output_filename,
    )

def pdf_to_zip(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade PDF -> ZIP.

    Extracts PDF pages as images and packages them into
    one verified ZIP archive.

    Default:
        PNG
        150 DPI

    Supported formats:
        png
        jpg / jpeg
        webp

    Features:
        - PDF validation
        - Password support
        - Page-range support
        - Per-page extraction
        - Temporary isolated workspace
        - No partial output
        - Safe archive filenames
        - ZIP integrity validation
        - Expected-entry validation
        - Atomic final output
        - Cleanup
        - Concurrent-worker safe
    """

    import hashlib
    import logging
    import os
    import re
    import shutil
    import tempfile
    import uuid
    import zipfile

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # DEPENDENCY
    # =========================================================

    try:
        import fitz
    except ImportError as exc:
        raise RuntimeError(
            "PyMuPDF is required for PDF to ZIP conversion."
        ) from exc

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input PDF file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input PDF does not exist: {input_path}"
        )

    if not input_path.lower().endswith(".pdf"):
        raise ValueError(
            "PDF to ZIP requires a PDF input file."
        )

    input_size = os.path.getsize(
        input_path
    )

    if input_size <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE BASE NAME
    # =========================================================

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base_name,
    ).strip(
        "._"
    )

    if not safe_base_name:
        safe_base_name = "converted_pdf"

    # =========================================================
    # IMAGE FORMAT
    # =========================================================

    image_format = str(
        options.get(
            "format",
            "png",
        )
    ).lower().strip()

    format_aliases = {
        "jpeg": "jpg",
        "jpe": "jpg",
    }

    image_format = format_aliases.get(
        image_format,
        image_format,
    )

    supported_formats = {
        "png",
        "jpg",
        "webp",
    }

    if image_format not in supported_formats:

        raise ValueError(
            "Unsupported image format. "
            "Supported formats: png, jpg, webp."
        )

    # =========================================================
    # DPI
    # =========================================================

    try:

        dpi = int(
            options.get(
                "dpi",
                150,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        dpi = 150

    dpi = max(
        72,
        min(
            dpi,
            600,
        ),
    )

    # =========================================================
    # JPEG QUALITY
    # =========================================================

    try:

        quality = int(
            options.get(
                "quality",
                92,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        quality = 92

    quality = max(
        1,
        min(
            quality,
            100,
        ),
    )

    # =========================================================
    # PAGE RANGE
    # =========================================================

    pages_str = str(
        options.get(
            "pages",
            "",
        ) or ""
    ).strip()

    # =========================================================
    # MAX PAGES
    # =========================================================

    try:

        max_pages = int(
            options.get(
                "max_pages",
                500,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        max_pages = 500

    max_pages = max(
        1,
        min(
            max_pages,
            5000,
        ),
    )

    # =========================================================
    # TEMP JOB DIRECTORY
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"pdf-to-zip-{job_id}",
    )

    pages_dir = os.path.join(
        job_dir,
        "pages",
    )

    os.makedirs(
        pages_dir,
        exist_ok=True,
    )

    temporary_zip = os.path.join(
        job_dir,
        f"{safe_base_name}.zip",
    )

    # =========================================================
    # OPEN PDF
    # =========================================================

    document = None

    try:

        document = fitz.open(
            input_path
        )

        # -----------------------------------------------------
        # PASSWORD
        # -----------------------------------------------------

        if document.needs_pass:

            if not password:

                raise ValueError(
                    "This PDF is password protected. "
                    "Please provide the PDF password."
                )

            if not document.authenticate(
                password
            ):

                raise ValueError(
                    "Incorrect PDF password."
                )

        total_pages = len(
            document
        )

        if total_pages <= 0:

            raise ValueError(
                "PDF contains no pages."
            )

        # =====================================================
        # PAGE SELECTION
        # =====================================================

        if pages_str:

            from apps.common.validation import (
                parse_page_range
            )

            page_indices = (
                parse_page_range(
                    pages_str,
                    total_pages,
                )
            )

            if not page_indices:

                raise ValueError(
                    "The requested page range "
                    "contains no valid pages."
                )

            for page_index in page_indices:

                if (
                    page_index < 0
                    or page_index >= total_pages
                ):

                    raise ValueError(
                        "Page range contains "
                        "an invalid page."
                    )

        else:

            page_indices = list(
                range(total_pages)
            )

        if len(page_indices) > max_pages:

            raise ValueError(
                f"Too many pages requested. "
                f"Maximum supported is {max_pages}."
            )

        # =====================================================
        # IMAGE FORMAT SETTINGS
        # =====================================================

        if image_format == "jpg":

            image_ext = "jpg"

        else:

            image_ext = image_format

        # =====================================================
        # EXTRACT EVERY PAGE
        # =====================================================

        generated_files = []

        for archive_index, page_index in enumerate(
            page_indices,
            start=1,
        ):

            page = document[
                page_index
            ]

            # -------------------------------------------------
            # Validate page dimensions
            # -------------------------------------------------

            rect = page.rect

            if (
                rect.width <= 0
                or rect.height <= 0
            ):

                raise RuntimeError(
                    f"Page {page_index + 1} "
                    "has invalid dimensions."
                )

            # -------------------------------------------------
            # Render
            # -------------------------------------------------

            try:

                if image_format == "jpg":

                    pixmap = page.get_pixmap(
                        dpi=dpi,
                        colorspace=fitz.csRGB,
                        alpha=False,
                        annots=True,
                    )

                else:

                    pixmap = page.get_pixmap(
                        dpi=dpi,
                        alpha=False,
                        annots=True,
                    )

            except Exception as exc:

                raise RuntimeError(
                    f"Failed to render PDF page "
                    f"{page_index + 1}: {exc}"
                ) from exc

            if (
                pixmap.width <= 0
                or pixmap.height <= 0
            ):

                raise RuntimeError(
                    f"Rendered page "
                    f"{page_index + 1} "
                    "has invalid dimensions."
                )

            # -------------------------------------------------
            # Output path
            # -------------------------------------------------

            filename = (
                f"page-{page_index + 1:06d}."
                f"{image_ext}"
            )

            output_path = os.path.join(
                pages_dir,
                filename,
            )

            # -------------------------------------------------
            # Save image
            # -------------------------------------------------

            try:

                if image_format == "jpg":

                    pixmap.save(
                        output_path,
                        jpg_quality=quality,
                    )

                elif image_format == "webp":

                    #
                    # PyMuPDF versions differ in WebP support.
                    # Use Pillow when necessary.
                    #

                    try:

                        pixmap.save(
                            output_path,
                        )

                    except Exception:

                        try:

                            from PIL import Image

                        except ImportError as exc:

                            raise RuntimeError(
                                "WebP output requires Pillow "
                                "for this PyMuPDF version."
                            ) from exc

                        image = Image.frombytes(
                            "RGB",
                            (
                                pixmap.width,
                                pixmap.height,
                            ),
                            pixmap.samples,
                        )

                        try:

                            image.save(
                                output_path,
                                "WEBP",
                                quality=quality,
                                method=6,
                            )

                        finally:

                            image.close()

                else:

                    pixmap.save(
                        output_path
                    )

            except Exception as exc:

                raise RuntimeError(
                    f"Failed to write image for "
                    f"PDF page {page_index + 1}: "
                    f"{exc}"
                ) from exc

            # -------------------------------------------------
            # Validate generated image
            # -------------------------------------------------

            if not os.path.isfile(
                output_path
            ):

                raise RuntimeError(
                    f"Image for page "
                    f"{page_index + 1} "
                    "was not created."
                )

            file_size = os.path.getsize(
                output_path
            )

            if file_size <= 0:

                raise RuntimeError(
                    f"Image for page "
                    f"{page_index + 1} "
                    "is empty."
                )

            # -------------------------------------------------
            # Verify image can be opened
            # -------------------------------------------------

            try:

                with open(
                    output_path,
                    "rb",
                ) as image_file:

                    header = (
                        image_file.read(
                            16
                        )
                    )

                if image_format == "png":

                    if not header.startswith(
                        b"\x89PNG\r\n\x1a\n"
                    ):

                        raise RuntimeError(
                            f"Generated PNG for page "
                            f"{page_index + 1} "
                            "has an invalid signature."
                        )

                elif image_format == "jpg":

                    if not header.startswith(
                        b"\xff\xd8\xff"
                    ):

                        raise RuntimeError(
                            f"Generated JPEG for page "
                            f"{page_index + 1} "
                            "has an invalid signature."
                        )

                generated_files.append(
                    {
                        "page_index": page_index,
                        "path": output_path,
                        "filename": filename,
                        "size": file_size,
                    }
                )

            except Exception:

                raise

        # =====================================================
        # STRICT EXTRACTION CHECK
        # =====================================================

        expected_count = len(
            page_indices
        )

        actual_count = len(
            generated_files
        )

        if actual_count != expected_count:

            raise RuntimeError(
                "Not all requested PDF pages "
                "were successfully converted."
            )

        # =====================================================
        # ZIP CREATION
        # =====================================================

        #
        # ZIP_DEFLATED is appropriate for PNG/JPEG/WebP because
        # those files are already compressed.
        #
        # However, compression is still harmless and provides
        # consistent ZIP behavior.
        #

        with zipfile.ZipFile(
            temporary_zip,
            mode="w",
            compression=zipfile.ZIP_DEFLATED,
            compresslevel=6,
            allowZip64=True,
        ) as archive:

            for file_info in generated_files:

                file_path = file_info[
                    "path"
                ]

                archive_name = (
                    f"images/"
                    f"{file_info['filename']}"
                )

                # -------------------------------------------------
                # Explicit ZIP metadata
                # -------------------------------------------------

                zip_info = zipfile.ZipInfo(
                    archive_name
                )

                #
                # Fixed permission:
                # regular file, 0644
                #

                zip_info.external_attr = (
                    0o100644
                    << 16
                )

                zip_info.compress_type = (
                    zipfile.ZIP_DEFLATED
                )

                # -------------------------------------------------
                # Write exact bytes
                # -------------------------------------------------

                with open(
                    file_path,
                    "rb",
                ) as source:

                    archive.writestr(
                        zip_info,
                        source.read(),
                    )

        # =====================================================
        # ZIP EXISTENCE
        # =====================================================

        if not os.path.isfile(
            temporary_zip
        ):

            raise RuntimeError(
                "ZIP archive was not created."
            )

        zip_size = os.path.getsize(
            temporary_zip
        )

        if zip_size <= 0:

            raise RuntimeError(
                "Generated ZIP archive is empty."
            )

        # =====================================================
        # ZIP INTEGRITY TEST
        # =====================================================

        with zipfile.ZipFile(
            temporary_zip,
            "r",
        ) as archive:

            bad_file = archive.testzip()

            if bad_file is not None:

                raise RuntimeError(
                    f"ZIP integrity check failed "
                    f"for {bad_file}."
                )

            names = archive.namelist()

            expected_names = [
                f"images/{item['filename']}"
                for item in generated_files
            ]

            # -------------------------------------------------
            # Exact entry count
            # -------------------------------------------------

            if len(names) != len(
                expected_names
            ):

                raise RuntimeError(
                    "ZIP archive contains an unexpected "
                    "number of files."
                )

            # -------------------------------------------------
            # Exact entries
            # -------------------------------------------------

            if set(names) != set(
                expected_names
            ):

                raise RuntimeError(
                    "ZIP archive entries do not match "
                    "the extracted PDF pages."
                )

            # -------------------------------------------------
            # Validate each entry
            # -------------------------------------------------

            expected_by_name = {
                f"images/{item['filename']}": item
                for item in generated_files
            }

            for info in archive.infolist():

                if info.filename not in (
                    expected_by_name
                ):

                    raise RuntimeError(
                        "Unexpected file found inside ZIP: "
                        f"{info.filename}"
                    )

                expected = expected_by_name[
                    info.filename
                ]

                if info.file_size != expected[
                    "size"
                ]:

                    #
                    # NOTE:
                    #
                    # ZIP file_size must exactly match the
                    # uncompressed source file size.
                    #

                    raise RuntimeError(
                        f"ZIP entry size mismatch "
                        f"for {info.filename}."
                    )

                # -------------------------------------------------
                # Path traversal protection
                # -------------------------------------------------

                normalized = os.path.normpath(
                    info.filename
                )

                if (
                    normalized.startswith(
                        ".."
                    )
                    or os.path.isabs(
                        normalized
                    )
                ):

                    raise RuntimeError(
                        "Unsafe path found inside ZIP: "
                        f"{info.filename}"
                    )

        # =====================================================
        # OPTIONAL SHA-256 VALIDATION
        # =====================================================

        #
        # Verify the archive can be reopened and every file can
        # be fully read after ZIP creation.
        #

        with zipfile.ZipFile(
            temporary_zip,
            "r",
        ) as archive:

            for info in archive.infolist():

                with archive.open(
                    info,
                    "r",
                ) as archived_file:

                    digest = hashlib.sha256()

                    while True:

                        chunk = archived_file.read(
                            1024 * 1024
                        )

                        if not chunk:
                            break

                        digest.update(
                            chunk
                        )

                    if not digest.hexdigest():

                        raise RuntimeError(
                            f"Unable to validate ZIP entry "
                            f"{info.filename}."
                        )

        # =====================================================
        # FINAL OUTPUT
        # =====================================================

        output_filename = (
            f"{safe_base_name}_images.zip"
        )

        output_path = os.path.join(
            output_dir,
            output_filename,
        )

        temp_fd = None
        temp_final_path = None

        try:

            temp_fd, temp_final_path = (
                tempfile.mkstemp(
                    prefix=".pdf_to_zip_",
                    suffix=".zip",
                    dir=output_dir,
                )
            )

            os.close(
                temp_fd
            )

            temp_fd = None

            shutil.copy2(
                temporary_zip,
                temp_final_path,
            )

            if os.path.getsize(
                temp_final_path
            ) <= 0:

                raise RuntimeError(
                    "Final ZIP file is empty."
                )

            # -------------------------------------------------
            # Final integrity check
            # -------------------------------------------------

            with zipfile.ZipFile(
                temp_final_path,
                "r",
            ) as archive:

                if archive.testzip() is not None:

                    raise RuntimeError(
                        "Final ZIP failed integrity validation."
                    )

            try:

                os.chmod(
                    temp_final_path,
                    0o644,
                )

            except OSError:
                pass

            # -------------------------------------------------
            # Atomic publish
            # -------------------------------------------------

            os.replace(
                temp_final_path,
                output_path,
            )

            temp_final_path = None

        finally:

            if temp_fd is not None:

                try:
                    os.close(
                        temp_fd
                    )
                except OSError:
                    pass

            if (
                temp_final_path
                and os.path.exists(
                    temp_final_path
                )
            ):

                try:
                    os.remove(
                        temp_final_path
                    )
                except OSError:
                    pass

        # =====================================================
        # SUCCESS
        # =====================================================

        logger.info(
            "PDF -> ZIP successful "
            "input=%s output=%s "
            "pages=%s format=%s dpi=%s "
            "size=%s",
            input_path,
            output_path,
            len(page_indices),
            image_format,
            dpi,
            os.path.getsize(
                output_path
            ),
        )

        return (
            output_path,
            output_filename,
        )

    except ValueError:
        raise

    except Exception as exc:

        logger.error(
            "PDF -> ZIP conversion failed: %s",
            exc,
            exc_info=True,
        )

        if isinstance(
            exc,
            RuntimeError,
        ):
            raise

        raise RuntimeError(
            "PDF to ZIP conversion failed. "
            f"{exc}"
        ) from exc

    finally:

        if document is not None:

            try:
                document.close()
            except Exception:
                pass

        # -----------------------------------------------------
        # Delete temporary workspace
        # -----------------------------------------------------

        try:

            if os.path.isdir(
                job_dir
            ):

                shutil.rmtree(
                    job_dir,
                    ignore_errors=True,
                )

        except Exception:

            logger.warning(
                "Unable to completely clean "
                "PDF -> ZIP temporary directory: %s",
                job_dir,
            )



def pdf_to_csv(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade PDF -> CSV.

    Designed for PDFs containing ONE logical table.

    Extraction order:

        1. pdfplumber table extraction
        2. table-settings fallback
        3. coordinate-based extraction
        4. optional OCR fallback

    Important:
        CSV can represent only one flat table.

        If multiple unrelated tables are detected,
        the converter fails instead of silently merging
        unrelated data.

    Features:
        - PDF validation
        - Password support
        - Page-range support
        - Multiple table strategies
        - Coordinate fallback
        - Optional OCR
        - Unicode-safe CSV
        - UTF-8 BOM for Excel compatibility
        - Proper CSV quoting
        - Column normalization
        - Row validation
        - Empty-cell preservation
        - No silent table merging
        - Temporary workspace
        - Output validation
        - Atomic final output
        - Cleanup
    """

    import csv
    import logging
    import os
    import re
    import shutil
    import tempfile
    import uuid

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # DEPENDENCIES
    # =========================================================

    try:
        import pdfplumber
    except ImportError as exc:
        raise RuntimeError(
            "pdfplumber is required for PDF to CSV conversion."
        ) from exc

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input PDF file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input PDF does not exist: {input_path}"
        )

    if not input_path.lower().endswith(".pdf"):
        raise ValueError(
            "PDF to CSV requires a PDF input file."
        )

    if os.path.getsize(input_path) <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # =========================================================
    # OUTPUT
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base_name,
    ).strip(
        "._"
    )

    if not safe_base_name:
        safe_base_name = "converted_pdf"

    output_filename = (
        f"{safe_base_name}.csv"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # OPTIONS
    # =========================================================

    pages_str = str(
        options.get(
            "pages",
            "",
        ) or ""
    ).strip()

    # OCR is intentionally OFF by default.
    #
    # Native PDF table extraction is more reliable than OCR.
    use_ocr = bool(
        options.get(
            "ocr",
            False,
        )
    )

    # If True, multiple detected tables cause failure.
    #
    # This is the professional/default behavior.
    reject_multiple_tables = bool(
        options.get(
            "reject_multiple_tables",
            True,
        )
    )

    # Excel handles UTF-8 CSV more reliably with BOM.
    excel_compatible = bool(
        options.get(
            "excel_compatible",
            True,
        )
    )

    # =========================================================
    # SAFETY LIMITS
    # =========================================================

    try:
        max_pages = int(
            options.get(
                "max_pages",
                500,
            )
        )
    except (
        TypeError,
        ValueError,
    ):
        max_pages = 500

    max_pages = max(
        1,
        min(
            max_pages,
            5000,
        ),
    )

    try:
        max_rows = int(
            options.get(
                "max_rows",
                500_000,
            )
        )
    except (
        TypeError,
        ValueError,
    ):
        max_rows = 500_000

    max_rows = max(
        100,
        min(
            max_rows,
            2_000_000,
        ),
    )

    try:
        max_columns = int(
            options.get(
                "max_columns",
                200,
            )
        )
    except (
        TypeError,
        ValueError,
    ):
        max_columns = 200

    max_columns = max(
        1,
        min(
            max_columns,
            500,
        ),
    )

    # =========================================================
    # TEMP WORKSPACE
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"pdf-to-csv-{job_id}",
    )

    os.makedirs(
        job_dir,
        exist_ok=True,
    )

    temporary_csv = os.path.join(
        job_dir,
        output_filename,
    )

    # =========================================================
    # CLEAN CELL
    # =========================================================

    def clean_cell(value):
        """
        Normalize a PDF cell without destroying meaningful
        internal spaces.
        """

        if value is None:
            return ""

        value = str(value)

        # Normalize line endings.
        value = (
            value
            .replace(
                "\r\n",
                "\n",
            )
            .replace(
                "\r",
                "\n",
            )
        )

        # PDF table extraction can return newlines inside
        # wrapped cells. Preserve them rather than deleting
        # the content.
        value = re.sub(
            r"[ \t]+",
            " ",
            value,
        )

        # Remove excessive surrounding whitespace.
        value = value.strip()

        return value

    # =========================================================
    # VALIDATE ROWS
    # =========================================================

    def normalize_rows(rows):

        normalized = []

        if not rows:
            return normalized

        for row in rows:

            if row is None:
                continue

            if not isinstance(
                row,
                (list, tuple),
            ):
                continue

            clean_row = [
                clean_cell(cell)
                for cell in row
            ]

            # Ignore completely empty rows.
            if not any(
                cell != ""
                for cell in clean_row
            ):
                continue

            normalized.append(
                clean_row
            )

        if not normalized:
            return []

        # -----------------------------------------------------
        # Determine logical column count.
        #
        # We use the widest row rather than blindly using the
        # first row. This prevents later columns from being
        # silently discarded.
        # -----------------------------------------------------

        column_count = max(
            len(row)
            for row in normalized
        )

        if column_count <= 0:
            return []

        if column_count > max_columns:

            raise RuntimeError(
                f"Detected table has {column_count} columns, "
                f"which exceeds the maximum allowed "
                f"({max_columns})."
            )

        # -----------------------------------------------------
        # Pad shorter rows.
        #
        # IMPORTANT:
        # Missing cells become empty CSV fields.
        # They are NOT deleted.
        # -----------------------------------------------------

        padded = []

        for row in normalized:

            if len(row) < column_count:

                row = (
                    row
                    + [""] * (
                        column_count
                        - len(row)
                    )
                )

            elif len(row) > column_count:

                # This should normally be impossible because
                # column_count is calculated from max(len(row)).
                #
                # Keep this defensive check.
                raise RuntimeError(
                    "Table row contains more columns "
                    "than the detected table width."
                )

            padded.append(
                row
            )

        return padded

    # =========================================================
    # TABLE QUALITY CHECK
    # =========================================================

    def is_meaningful_table(rows):

        if not rows:
            return False

        if len(rows) < 2:
            return False

        non_empty_cells = 0

        for row in rows:

            for cell in row:

                if cell:
                    non_empty_cells += 1

        # At least a few actual cells.
        return (
            non_empty_cells >= 4
        )

    # =========================================================
    # TABLE SETTINGS
    # =========================================================

    table_settings_candidates = [

        # -----------------------------------------------------
        # Strategy 1: Lines
        #
        # Best for PDFs with visible table borders.
        # -----------------------------------------------------

        {
            "vertical_strategy": "lines",
            "horizontal_strategy": "lines",
            "intersection_tolerance": 5,
            "snap_tolerance": 3,
            "join_tolerance": 3,
            "edge_min_length": 3,
        },

        # -----------------------------------------------------
        # Strategy 2: Lines + text
        # -----------------------------------------------------

        {
            "vertical_strategy": "lines",
            "horizontal_strategy": "text",
            "intersection_tolerance": 5,
            "snap_tolerance": 3,
            "join_tolerance": 3,
        },

        # -----------------------------------------------------
        # Strategy 3: Text
        #
        # Useful for borderless tables.
        # -----------------------------------------------------

        {
            "vertical_strategy": "text",
            "horizontal_strategy": "text",
            "text_x_tolerance": 2,
            "text_y_tolerance": 3,
            "snap_tolerance": 3,
            "join_tolerance": 3,
        },

    ]

    # =========================================================
    # COORDINATE FALLBACK
    # =========================================================

    def extract_coordinate_rows(
        page,
    ):
        """
        Conservative coordinate-based fallback.

        Unlike the previous implementation, this does NOT
        use a hard-coded 35px gap as the only definition of
        a column.

        It first builds visual rows, then derives column
        boundaries from repeated x positions.
        """

        try:

            words = page.extract_words(
                x_tolerance=2,
                y_tolerance=3,
                keep_blank_chars=False,
                use_text_flow=False,
            )

        except Exception as exc:

            logger.warning(
                "Coordinate extraction failed: %s",
                exc,
            )

            return []

        if not words:
            return []

        # -----------------------------------------------------
        # Normalize words
        # -----------------------------------------------------

        clean_words = []

        for word in words:

            text = clean_cell(
                word.get(
                    "text",
                    "",
                )
            )

            if not text:
                continue

            try:

                x0 = float(
                    word.get(
                        "x0",
                        0,
                    )
                )

                x1 = float(
                    word.get(
                        "x1",
                        x0,
                    )
                )

                top = float(
                    word.get(
                        "top",
                        0,
                    )
                )

            except (
                TypeError,
                ValueError,
            ):

                continue

            clean_words.append(
                {
                    "text": text,
                    "x0": x0,
                    "x1": x1,
                    "top": top,
                }
            )

        if not clean_words:
            return []

        # -----------------------------------------------------
        # Build visual rows.
        # -----------------------------------------------------

        clean_words.sort(
            key=lambda item: (
                item["top"],
                item["x0"],
            )
        )

        visual_rows = []

        y_tolerance = 4.0

        for word in clean_words:

            matched = None

            for row in visual_rows:

                if abs(
                    row["top"]
                    - word["top"]
                ) <= y_tolerance:

                    matched = row
                    break

            if matched is None:

                matched = {
                    "top": word["top"],
                    "words": [],
                }

                visual_rows.append(
                    matched
                )

            matched["words"].append(
                word
            )

        visual_rows.sort(
            key=lambda row: row["top"]
        )

        for row in visual_rows:

            row["words"].sort(
                key=lambda word: word["x0"]
            )

        # -----------------------------------------------------
        # Detect repeated x-start positions.
        #
        # This is safer than saying:
        #
        #     gap > 35 = column
        #
        # -----------------------------------------------------

        x_positions = []

        for row in visual_rows:

            for word in row["words"]:

                x_positions.append(
                    word["x0"]
                )

        x_positions.sort()

        clusters = []

        x_tolerance = 8.0

        for x in x_positions:

            if not clusters:

                clusters.append(
                    [x]
                )
                continue

            if abs(
                clusters[-1][-1]
                - x
            ) <= x_tolerance:

                clusters[-1].append(
                    x
                )

            else:

                clusters.append(
                    [x]
                )

        column_starts = []

        for cluster in clusters:

            if not cluster:
                continue

            column_starts.append(
                sum(cluster)
                / len(cluster)
            )

        # Too few repeated positions means this probably
        # isn't a structured table.
        if len(
            column_starts
        ) < 2:

            return []

        # -----------------------------------------------------
        # Build cells using nearest column start.
        # -----------------------------------------------------

        result = []

        for row in visual_rows:

            cells = [
                []
                for _ in column_starts
            ]

            for word in row["words"]:

                nearest_index = min(
                    range(
                        len(
                            column_starts
                        )
                    ),
                    key=lambda index: abs(
                        word["x0"]
                        - column_starts[
                            index
                        ]
                    ),
                )

                cells[
                    nearest_index
                ].append(
                    word["text"]
                )

            output_row = []

            for cell_words in cells:

                output_row.append(
                    " ".join(
                        cell_words
                    ).strip()
                )

            if any(
                cell
                for cell in output_row
            ):

                result.append(
                    output_row
                )

        return result

    # =========================================================
    # OCR FALLBACK
    # =========================================================

    def extract_with_ocr(
        page_number,
    ):

        if not use_ocr:
            return []

        try:

            import fitz
            import pytesseract

            from PIL import Image

        except ImportError as exc:

            raise RuntimeError(
                "OCR is enabled but dependencies are missing. "
                "Install PyMuPDF, pytesseract and Pillow."
            ) from exc

        document = None

        try:

            document = fitz.open(
                input_path
            )

            if document.needs_pass:

                if not password:

                    raise ValueError(
                        "PDF password is required."
                    )

                if not document.authenticate(
                    password
                ):

                    raise ValueError(
                        "Incorrect PDF password."
                    )

            page = document[
                page_number
            ]

            # -------------------------------------------------
            # 300 DPI OCR rendering
            # -------------------------------------------------

            pixmap = page.get_pixmap(
                dpi=300,
                alpha=False,
                annots=True,
            )

            if (
                pixmap.width <= 0
                or pixmap.height <= 0
            ):

                return []

            image = Image.frombytes(
                "RGB",
                (
                    pixmap.width,
                    pixmap.height,
                ),
                pixmap.samples,
            )

            try:

                data = pytesseract.image_to_data(
                    image,
                    output_type=(
                        pytesseract.Output.DICT
                    ),
                    config="--psm 6",
                )

            finally:

                image.close()

            # -------------------------------------------------
            # Build rows from OCR coordinates.
            # -------------------------------------------------

            words = []

            count = len(
                data.get(
                    "text",
                    [],
                )
            )

            for index in range(
                count
            ):

                text = clean_cell(
                    data[
                        "text"
                    ][index]
                )

                if not text:
                    continue

                try:

                    left = float(
                        data[
                            "left"
                        ][index]
                    )

                    top = float(
                        data[
                            "top"
                        ][index]
                    )

                    width = float(
                        data[
                            "width"
                        ][index]
                    )

                except (
                    TypeError,
                    ValueError,
                ):

                    continue

                words.append(
                    {
                        "text": text,
                        "x0": left,
                        "x1": left + width,
                        "top": top,
                    }
                )

            if not words:
                return []

            # -------------------------------------------------
            # Group by OCR line.
            # -------------------------------------------------

            words.sort(
                key=lambda item: (
                    item["top"],
                    item["x0"],
                )
            )

            rows = []

            for word in words:

                matched = None

                for row in rows:

                    if abs(
                        row["top"]
                        - word["top"]
                    ) <= 12:

                        matched = row
                        break

                if matched is None:

                    matched = {
                        "top": word["top"],
                        "words": [],
                    }

                    rows.append(
                        matched
                    )

                matched[
                    "words"
                ].append(
                    word
                )

            rows.sort(
                key=lambda row: row["top"]
            )

            # -------------------------------------------------
            # Convert OCR rows to conservative cells.
            # -------------------------------------------------

            result = []

            for row in rows:

                row_words = sorted(
                    row["words"],
                    key=lambda item: item["x0"],
                )

                cells = []

                current = []
                previous_x1 = None

                for word in row_words:

                    if (
                        previous_x1 is not None
                        and word["x0"]
                        - previous_x1
                        > 60
                        and current
                    ):

                        cells.append(
                            " ".join(
                                current
                            )
                        )

                        current = []

                    current.append(
                        word["text"]
                    )

                    previous_x1 = (
                        word["x1"]
                    )

                if current:

                    cells.append(
                        " ".join(
                            current
                        )
                    )

                if len(
                    cells
                ) >= 2:

                    result.append(
                        cells
                    )

            return result

        finally:

            if document is not None:

                try:
                    document.close()
                except Exception:
                    pass

    # =========================================================
    # EXTRACT TABLES
    # =========================================================

    all_tables = []

    pdf = None

    try:

        pdf = pdfplumber.open(
            input_path,
            password=(
                password
                if password
                else None
            ),
        )

        total_pages = len(
            pdf.pages
        )

        if total_pages <= 0:

            raise ValueError(
                "PDF contains no pages."
            )

        # =====================================================
        # PAGE SELECTION
        # =====================================================

        if pages_str:

            from apps.common.validation import (
                parse_page_range
            )

            page_indices = (
                parse_page_range(
                    pages_str,
                    total_pages,
                )
            )

            if not page_indices:

                raise ValueError(
                    "The requested page range "
                    "contains no valid pages."
                )

        else:

            page_indices = list(
                range(total_pages)
            )

        if len(
            page_indices
        ) > max_pages:

            raise ValueError(
                f"Too many pages requested. "
                f"Maximum supported is {max_pages}."
            )

        # =====================================================
        # PROCESS EACH PAGE
        # =====================================================

        for page_index in page_indices:

            page = pdf.pages[
                page_index
            ]

            page_tables = []

            # -------------------------------------------------
            # Strategy 1 + 2 + 3
            # -------------------------------------------------

            for settings in (
                table_settings_candidates
            ):

                try:

                    tables = page.extract_tables(
                        table_settings=settings
                    )

                except Exception as exc:

                    logger.warning(
                        "Table extraction failed "
                        "on page %s: %s",
                        page_index + 1,
                        exc,
                    )

                    continue

                if not tables:
                    continue

                candidate_tables = []

                for table in tables:

                    rows = normalize_rows(
                        table
                    )

                    if not is_meaningful_table(
                        rows
                    ):
                        continue

                    candidate_tables.append(
                        rows
                    )

                if candidate_tables:

                    page_tables = (
                        candidate_tables
                    )

                    break

            # -------------------------------------------------
            # Coordinate fallback
            # -------------------------------------------------

            if not page_tables:

                coordinate_rows = (
                    extract_coordinate_rows(
                        page
                    )
                )

                coordinate_rows = (
                    normalize_rows(
                        coordinate_rows
                    )
                )

                if is_meaningful_table(
                    coordinate_rows
                ):

                    page_tables = [
                        coordinate_rows
                    ]

            # -------------------------------------------------
            # OCR fallback
            # -------------------------------------------------

            if not page_tables and use_ocr:

                ocr_rows = (
                    extract_with_ocr(
                        page_index
                    )
                )

                ocr_rows = (
                    normalize_rows(
                        ocr_rows
                    )
                )

                if is_meaningful_table(
                    ocr_rows
                ):

                    page_tables = [
                        ocr_rows
                    ]

            # -------------------------------------------------
            # Store discovered tables
            # -------------------------------------------------

            for table_index, rows in enumerate(
                page_tables,
                start=1,
            ):

                all_tables.append(
                    {
                        "page": page_index + 1,
                        "table": table_index,
                        "rows": rows,
                    }
                )

    except ValueError:
        raise

    except Exception as exc:

        logger.error(
            "PDF table extraction failed: %s",
            exc,
            exc_info=True,
        )

        raise RuntimeError(
            "Unable to extract tables from PDF. "
            f"{exc}"
        ) from exc

    finally:

        if pdf is not None:

            try:
                pdf.close()
            except Exception:
                pass

    # =========================================================
    # NO TABLE
    # =========================================================

    if not all_tables:

        raise ValueError(
            "No structured table was detected in this PDF."
        )

    # =========================================================
    # MULTIPLE TABLE POLICY
    # =========================================================

    if (
        reject_multiple_tables
        and len(all_tables) > 1
    ):

        raise ValueError(
            "This PDF contains multiple tables. "
            "CSV supports one flat table. "
            "Please use PDF to Excel for multiple "
            "tables or export the tables separately."
        )

    # =========================================================
    # SELECT SINGLE TABLE
    # =========================================================

    selected_table = all_tables[
        0
    ]

    rows = selected_table[
        "rows"
    ]

    if not rows:

        raise ValueError(
            "The detected table contains no data."
        )

    # =========================================================
    # ROW LIMIT
    # =========================================================

    if len(rows) > max_rows:

        raise ValueError(
            f"Table contains {len(rows)} rows, "
            f"which exceeds the maximum allowed "
            f"({max_rows})."
        )

    # =========================================================
    # FINAL COLUMN VALIDATION
    # =========================================================

    column_count = max(
        len(row)
        for row in rows
    )

    if column_count <= 0:

        raise ValueError(
            "The detected table contains no columns."
        )

    if column_count > max_columns:

        raise ValueError(
            f"Table contains {column_count} columns, "
            f"which exceeds the maximum allowed "
            f"({max_columns})."
        )

    # Normalize one final time.
    rows = normalize_rows(
        rows
    )

    # =========================================================
    # WRITE CSV
    # =========================================================

    encoding = (
        "utf-8-sig"
        if excel_compatible
        else "utf-8"
    )

    try:

        with open(
            temporary_csv,
            "w",
            encoding=encoding,
            newline="",
        ) as csv_file:

            writer = csv.writer(
                csv_file,
                delimiter=",",
                quotechar='"',
                quoting=csv.QUOTE_MINIMAL,
                lineterminator="\r\n",
            )

            for row in rows:

                if len(row) != column_count:

                    raise RuntimeError(
                        "CSV row width mismatch detected."
                    )

                writer.writerow(
                    row
                )

            csv_file.flush()

            os.fsync(
                csv_file.fileno()
            )

    except OSError as exc:

        raise RuntimeError(
            "Unable to write CSV output."
        ) from exc

    # =========================================================
    # OUTPUT VALIDATION
    # =========================================================

    if not os.path.isfile(
        temporary_csv
    ):

        raise RuntimeError(
            "CSV output was not created."
        )

    temporary_size = os.path.getsize(
        temporary_csv
    )

    if temporary_size <= 0:

        raise RuntimeError(
            "Generated CSV file is empty."
        )

    # =========================================================
    # READ-BACK VALIDATION
    # =========================================================

    try:

        with open(
            temporary_csv,
            "r",
            encoding=encoding,
            newline="",
        ) as csv_file:

            reader = csv.reader(
                csv_file
            )

            verified_rows = list(
                reader
            )

    except Exception as exc:

        raise RuntimeError(
            "Generated CSV failed read-back validation."
        ) from exc

    if not verified_rows:

        raise RuntimeError(
            "Generated CSV contains no rows."
        )

    # ---------------------------------------------------------
    # Validate every row has identical width.
    # ---------------------------------------------------------

    for index, row in enumerate(
        verified_rows,
        start=1,
    ):

        if len(row) != column_count:

            raise RuntimeError(
                f"Generated CSV row {index} "
                f"contains {len(row)} columns; "
                f"expected {column_count}."
            )

    # =========================================================
    # ATOMIC FINAL OUTPUT
    # =========================================================

    temp_fd = None
    temp_final_path = None

    try:

        temp_fd, temp_final_path = (
            tempfile.mkstemp(
                prefix=".pdf_to_csv_",
                suffix=".csv",
                dir=output_dir,
            )
        )

        os.close(
            temp_fd
        )

        temp_fd = None

        shutil.copy2(
            temporary_csv,
            temp_final_path,
        )

        if os.path.getsize(
            temp_final_path
        ) <= 0:

            raise RuntimeError(
                "Final CSV output is empty."
            )

        try:

            os.chmod(
                temp_final_path,
                0o644,
            )

        except OSError:
            pass

        os.replace(
            temp_final_path,
            output_path,
        )

        temp_final_path = None

    finally:

        if temp_fd is not None:

            try:
                os.close(
                    temp_fd
                )
            except OSError:
                pass

        if (
            temp_final_path
            and os.path.exists(
                temp_final_path
            )
        ):

            try:
                os.remove(
                    temp_final_path
                )
            except OSError:
                pass

    # =========================================================
    # SUCCESS LOG
    # =========================================================

    logger.info(
        "PDF -> CSV successful "
        "input=%s output=%s "
        "page=%s rows=%s columns=%s "
        "size=%s",
        input_path,
        output_path,
        selected_table["page"],
        len(rows),
        column_count,
        os.path.getsize(
            output_path
        ),
    )

    return (
        output_path,
        output_filename,
    )

    # =========================================================
    # CLEANUP
    # =========================================================

    finally:
        try:

            if os.path.isdir(
                job_dir
            ):

                shutil.rmtree(
                    job_dir,
                    ignore_errors=True,
                )

        except Exception:

            logger.warning(
                "Unable to completely remove "
                "PDF -> CSV temporary directory: %s",
                job_dir,
            )



def pdf_to_svg(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Production-grade PDF -> SVG.

    Behavior:
        - One selected page  -> .svg
        - Multiple pages     -> .zip containing SVG files

    Features:
        - PDF validation
        - Password validation
        - Page-range validation
        - Temporary isolated workspace
        - No partial public output
        - SVG/XML validation
        - ZIP integrity validation
        - Exact page-count validation
        - Atomic final publication
        - Safe filenames
        - Guaranteed cleanup
    """

    import os
    import re
    import shutil
    import tempfile
    import uuid
    import zipfile
    import xml.etree.ElementTree as ET

    import fitz

    options = options or {}

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input PDF file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input PDF does not exist: {input_path}"
        )

    if not input_path.lower().endswith(".pdf"):
        raise ValueError(
            "PDF to SVG requires a PDF input."
        )

    if os.path.getsize(input_path) <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE BASE NAME
    # =========================================================

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base_name,
    ).strip("._ ")

    if not safe_base_name:
        safe_base_name = "converted_pdf"

    # =========================================================
    # OPTIONS
    # =========================================================

    pages_str = str(
        options.get(
            "pages",
            "",
        ) or ""
    ).strip()

    try:
        max_pages = int(
            options.get(
                "max_pages",
                500,
            )
        )
    except (
        TypeError,
        ValueError,
    ):
        max_pages = 500

    max_pages = max(
        1,
        min(
            max_pages,
            5000,
        ),
    )

    # ---------------------------------------------------------
    # PyMuPDF SVG options
    #
    # text_as_path:
    #   False preserves selectable/searchable text when
    #   possible.
    #
    # This is generally preferable for a professional
    # document-conversion workflow.
    # ---------------------------------------------------------

    text_as_path = bool(
        options.get(
            "text_as_path",
            False,
        )
    )

    # =========================================================
    # TEMPORARY JOB DIRECTORY
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"pdf-to-svg-{job_id}",
    )

    svg_dir = os.path.join(
        job_dir,
        "svg",
    )

    os.makedirs(
        svg_dir,
        exist_ok=True,
    )

    doc = None

    try:

        # =====================================================
        # OPEN PDF
        # =====================================================

        try:

            doc = fitz.open(
                input_path
            )

        except Exception as exc:

            raise RuntimeError(
                f"Unable to open PDF: {exc}"
            ) from exc

        # =====================================================
        # PDF PASSWORD
        # =====================================================

        if doc.needs_pass:

            if not password:

                raise ValueError(
                    "This PDF is password protected. "
                    "Please provide the PDF password."
                )

            authenticated = doc.authenticate(
                password
            )

            if not authenticated:

                raise ValueError(
                    "Incorrect PDF password."
                )

        elif password:

            # Password was supplied but the document doesn't
            # require one. This is not an error.
            pass

        # =====================================================
        # PAGE COUNT
        # =====================================================

        total_pages = len(
            doc
        )

        if total_pages <= 0:

            raise ValueError(
                "PDF contains no pages."
            )

        # =====================================================
        # PAGE SELECTION
        # =====================================================

        if pages_str:

            from apps.common.validation import (
                parse_page_range,
            )

            try:

                page_indices = (
                    parse_page_range(
                        pages_str,
                        total_pages,
                    )
                )

            except Exception as exc:

                raise ValueError(
                    f"Invalid page range: {exc}"
                ) from exc

            if not page_indices:

                raise ValueError(
                    "The selected page range "
                    "contains no pages."
                )

        else:

            page_indices = list(
                range(total_pages)
            )

        # -----------------------------------------------------
        # Validate every index
        # -----------------------------------------------------

        for page_index in page_indices:

            if not isinstance(
                page_index,
                int,
            ):

                raise ValueError(
                    "Page range contains "
                    "an invalid page index."
                )

            if (
                page_index < 0
                or page_index >= total_pages
            ):

                raise ValueError(
                    f"Page {page_index + 1} "
                    "is outside the PDF."
                )

        if len(page_indices) > max_pages:

            raise ValueError(
                f"Too many pages requested. "
                f"Maximum supported is {max_pages}."
            )

        # =====================================================
        # RENDER ALL PAGES
        # =====================================================

        generated_files = []

        for page_index in page_indices:

            page_number = (
                page_index + 1
            )

            # -------------------------------------------------
            # Get page
            # -------------------------------------------------

            try:

                page = doc[
                    page_index
                ]

            except Exception as exc:

                raise RuntimeError(
                    f"Unable to read PDF page "
                    f"{page_number}: {exc}"
                ) from exc

            # -------------------------------------------------
            # Validate page
            # -------------------------------------------------

            rect = page.rect

            if (
                rect.width <= 0
                or rect.height <= 0
            ):

                raise RuntimeError(
                    f"PDF page {page_number} "
                    "has invalid dimensions."
                )

            # -------------------------------------------------
            # Render SVG
            # -------------------------------------------------

            try:

                svg_data = page.get_svg_image(
                    text_as_path=text_as_path
                )

            except TypeError:

                # -------------------------------------------------
                # Older PyMuPDF versions may not support the
                # text_as_path argument.
                # -------------------------------------------------

                try:

                    svg_data = (
                        page.get_svg_image()
                    )

                except Exception as exc:

                    raise RuntimeError(
                        f"Failed to convert PDF page "
                        f"{page_number} to SVG: {exc}"
                    ) from exc

            except Exception as exc:

                raise RuntimeError(
                    f"Failed to convert PDF page "
                    f"{page_number} to SVG: {exc}"
                ) from exc

            # -------------------------------------------------
            # Validate SVG result
            # -------------------------------------------------

            if not svg_data:

                raise RuntimeError(
                    f"PDF page {page_number} "
                    "produced empty SVG data."
                )

            if not isinstance(
                svg_data,
                str,
            ):

                raise RuntimeError(
                    f"PDF page {page_number} "
                    "produced invalid SVG data."
                )

            svg_data = svg_data.strip()

            if not svg_data:

                raise RuntimeError(
                    f"PDF page {page_number} "
                    "produced empty SVG output."
                )

            # -------------------------------------------------
            # XML validation
            # -------------------------------------------------

            try:

                root = ET.fromstring(
                    svg_data
                )

            except ET.ParseError as exc:

                raise RuntimeError(
                    f"Generated SVG for page "
                    f"{page_number} is not valid XML: "
                    f"{exc}"
                ) from exc

            # -------------------------------------------------
            # Confirm SVG root
            # -------------------------------------------------

            root_tag = root.tag

            if isinstance(
                root_tag,
                str,
            ):

                root_name = root_tag.rsplit(
                    "}",
                    1,
                )[-1]

            else:

                root_name = ""

            if root_name.lower() != "svg":

                raise RuntimeError(
                    f"Generated output for page "
                    f"{page_number} does not contain "
                    "an SVG root element."
                )

            # -------------------------------------------------
            # Validate SVG dimensions
            # -------------------------------------------------

            width = root.attrib.get(
                "width"
            )

            height = root.attrib.get(
                "height"
            )

            view_box = root.attrib.get(
                "viewBox"
            )

            if not (
                view_box
                or (
                    width
                    and height
                )
            ):

                raise RuntimeError(
                    f"Generated SVG for page "
                    f"{page_number} has no valid "
                    "SVG dimensions."
                )

            # -------------------------------------------------
            # Save into isolated temp directory
            # -------------------------------------------------

            filename = (
                f"{safe_base_name}"
                f"_page_{page_number:06d}.svg"
            )

            svg_path = os.path.join(
                svg_dir,
                filename,
            )

            try:

                with open(
                    svg_path,
                    "w",
                    encoding="utf-8",
                    newline="\n",
                ) as svg_file:

                    svg_file.write(
                        svg_data
                    )

                    svg_file.flush()

                    os.fsync(
                        svg_file.fileno()
                    )

            except OSError as exc:

                raise RuntimeError(
                    f"Unable to write SVG for "
                    f"page {page_number}: {exc}"
                ) from exc

            # -------------------------------------------------
            # Verify file
            # -------------------------------------------------

            if not os.path.isfile(
                svg_path
            ):

                raise RuntimeError(
                    f"SVG file for page "
                    f"{page_number} was not created."
                )

            file_size = os.path.getsize(
                svg_path
            )

            if file_size <= 0:

                raise RuntimeError(
                    f"SVG file for page "
                    f"{page_number} is empty."
                )

            generated_files.append(
                {
                    "page_index": page_index,
                    "page_number": page_number,
                    "filename": filename,
                    "path": svg_path,
                    "size": file_size,
                }
            )

        # =====================================================
        # STRICT PAGE VALIDATION
        # =====================================================

        if len(
            generated_files
        ) != len(
            page_indices
        ):

            raise RuntimeError(
                "Not all requested PDF pages "
                "were converted to SVG."
            )

        # =====================================================
        # SINGLE PAGE
        # =====================================================

        if len(
            generated_files
        ) == 1:

            output_filename = (
                f"{safe_base_name}.svg"
            )

            output_path = os.path.join(
                output_dir,
                output_filename,
            )

            source_path = generated_files[
                0
            ]["path"]

            # -------------------------------------------------
            # Atomic publish
            # -------------------------------------------------

            temp_fd = None
            temp_output = None

            try:

                temp_fd, temp_output = (
                    tempfile.mkstemp(
                        prefix=".pdf_to_svg_",
                        suffix=".svg",
                        dir=output_dir,
                    )
                )

                os.close(
                    temp_fd
                )

                temp_fd = None

                shutil.copy2(
                    source_path,
                    temp_output,
                )

                # Final validation
                if os.path.getsize(
                    temp_output
                ) <= 0:

                    raise RuntimeError(
                        "Final SVG file is empty."
                    )

                os.replace(
                    temp_output,
                    output_path,
                )

                temp_output = None

            finally:

                if temp_fd is not None:

                    try:
                        os.close(
                            temp_fd
                        )
                    except OSError:
                        pass

                if (
                    temp_output
                    and os.path.exists(
                        temp_output
                    )
                ):

                    try:
                        os.remove(
                            temp_output
                        )
                    except OSError:
                        pass

            return (
                output_path,
                output_filename,
            )

        # =====================================================
        # MULTIPLE PAGES -> ZIP
        # =====================================================

        output_filename = (
            f"{safe_base_name}_svg.zip"
        )

        output_path = os.path.join(
            output_dir,
            output_filename,
        )

        temporary_zip = os.path.join(
            job_dir,
            output_filename,
        )

        # -----------------------------------------------------
        # Create ZIP in private temp directory
        # -----------------------------------------------------

        try:

            with zipfile.ZipFile(
                temporary_zip,
                mode="w",
                compression=zipfile.ZIP_DEFLATED,
                compresslevel=6,
                allowZip64=True,
            ) as archive:

                for file_info in generated_files:

                    source_path = file_info[
                        "path"
                    ]

                    archive_name = (
                        file_info[
                            "filename"
                        ]
                    )

                    # Explicit ZIP metadata.
                    zip_info = zipfile.ZipInfo(
                        archive_name
                    )

                    zip_info.compress_type = (
                        zipfile.ZIP_DEFLATED
                    )

                    zip_info.external_attr = (
                        0o100644 << 16
                    )

                    with open(
                        source_path,
                        "rb",
                    ) as source:

                        archive.writestr(
                            zip_info,
                            source.read(),
                        )

        except Exception as exc:

            raise RuntimeError(
                f"Unable to create SVG ZIP: {exc}"
            ) from exc

        # =====================================================
        # ZIP VALIDATION
        # =====================================================

        if not os.path.isfile(
            temporary_zip
        ):

            raise RuntimeError(
                "SVG ZIP was not created."
            )

        if os.path.getsize(
            temporary_zip
        ) <= 0:

            raise RuntimeError(
                "Generated SVG ZIP is empty."
            )

        with zipfile.ZipFile(
            temporary_zip,
            "r",
        ) as archive:

            # -------------------------------------------------
            # CRC/integrity validation
            # -------------------------------------------------

            bad_file = (
                archive.testzip()
            )

            if bad_file is not None:

                raise RuntimeError(
                    "SVG ZIP integrity check failed "
                    f"for {bad_file}."
                )

            names = archive.namelist()

            expected_names = [
                item["filename"]
                for item in generated_files
            ]

            # -------------------------------------------------
            # Exact file count
            # -------------------------------------------------

            if len(names) != len(
                expected_names
            ):

                raise RuntimeError(
                    "SVG ZIP contains an unexpected "
                    "number of files."
                )

            # -------------------------------------------------
            # Exact file names
            # -------------------------------------------------

            if set(names) != set(
                expected_names
            ):

                raise RuntimeError(
                    "SVG ZIP contents do not match "
                    "the requested PDF pages."
                )

            # -------------------------------------------------
            # Validate every archive member
            # -------------------------------------------------

            for info in archive.infolist():

                normalized = os.path.normpath(
                    info.filename
                )

                if (
                    normalized.startswith(
                        ".."
                    )
                    or os.path.isabs(
                        normalized
                    )
                ):

                    raise RuntimeError(
                        "Unsafe path found in SVG ZIP: "
                        f"{info.filename}"
                    )

                if info.file_size <= 0:

                    raise RuntimeError(
                        "Empty SVG found in ZIP: "
                        f"{info.filename}"
                    )

                # Fully read the entry to verify it can
                # actually be decompressed.
                with archive.open(
                    info,
                    "r",
                ) as archived_file:

                    while archived_file.read(
                        1024 * 1024
                    ):
                        pass

        # =====================================================
        # ATOMIC ZIP PUBLISH
        # =====================================================

        temp_fd = None
        temp_output = None

        try:

            temp_fd, temp_output = (
                tempfile.mkstemp(
                    prefix=".pdf_to_svg_",
                    suffix=".zip",
                    dir=output_dir,
                )
            )

            os.close(
                temp_fd
            )

            temp_fd = None

            shutil.copy2(
                temporary_zip,
                temp_output,
            )

            if os.path.getsize(
                temp_output
            ) <= 0:

                raise RuntimeError(
                    "Final SVG ZIP is empty."
                )

            os.replace(
                temp_output,
                output_path,
            )

            temp_output = None

        finally:

            if temp_fd is not None:

                try:
                    os.close(
                        temp_fd
                    )
                except OSError:
                    pass

            if (
                temp_output
                and os.path.exists(
                    temp_output
                )
            ):

                try:
                    os.remove(
                        temp_output
                    )
                except OSError:
                    pass

        return (
            output_path,
            output_filename,
        )

    except ValueError:
        raise

    except Exception as exc:

        if isinstance(
            exc,
            RuntimeError,
        ):
            raise

        raise RuntimeError(
            f"PDF to SVG conversion failed: {exc}"
        ) from exc

    finally:

        # =====================================================
        # CLOSE PDF
        # =====================================================

        if doc is not None:

            try:
                doc.close()
            except Exception:
                pass

        # =====================================================
        # REMOVE ALL TEMPORARY FILES
        # =====================================================

        try:

            if os.path.isdir(
                job_dir
            ):

                shutil.rmtree(
                    job_dir,
                    ignore_errors=True,
                )

        except Exception:
            pass


def mobi_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
) -> Tuple[str, str]:
    """
    Production-grade MOBI -> PDF using Calibre.

    Calibre is used as the conversion engine because MOBI
    contains ebook-specific structure that should not be
    converted by treating the file as a generic document.

    Features:
        - Input validation
        - Safe filename
        - Calibre executable validation
        - Configurable PDF options
        - Timeout protection
        - Temporary output
        - PDF validation
        - Atomic final publish
        - Production logging
        - Cleanup
    """

    import logging
    import os
    import re
    import shutil
    import subprocess
    import tempfile
    import uuid

    import fitz

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input MOBI file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input MOBI does not exist: {input_path}"
        )

    if not input_path.lower().endswith(
        (".mobi", ".prc")
    ):
        raise ValueError(
            "MOBI to PDF requires a MOBI or PRC ebook."
        )

    if os.path.getsize(input_path) <= 0:
        raise ValueError(
            "Input MOBI file is empty."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE BASE NAME
    # =========================================================

    base = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base,
    ).strip(
        "._ "
    )

    if not safe_base:
        safe_base = "converted_ebook"

    output_filename = (
        f"{safe_base}.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # CALIBRE EXECUTABLE
    # =========================================================

    calibre_binary = options.get(
        "calibre_binary",
        "ebook-convert",
    )

    if not shutil.which(
        calibre_binary
    ):

        raise RuntimeError(
            "Calibre 'ebook-convert' was not found "
            "on the server. Please install Calibre "
            "and make sure ebook-convert is available "
            "in PATH."
        )

    # =========================================================
    # TIMEOUT
    # =========================================================

    try:

        timeout = int(
            options.get(
                "timeout",
                300,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        timeout = 300

    timeout = max(
        30,
        min(
            timeout,
            1800,
        ),
    )

    # =========================================================
    # TEMPORARY JOB DIRECTORY
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"mobi-to-pdf-{job_id}",
    )

    os.makedirs(
        job_dir,
        exist_ok=True,
    )

    temporary_pdf = os.path.join(
        job_dir,
        output_filename,
    )

    # =========================================================
    # BUILD CALIBRE COMMAND
    # =========================================================

    command = [
        calibre_binary,
        input_path,
        temporary_pdf,
    ]

    # =========================================================
    # OPTIONAL PDF SETTINGS
    # =========================================================

    #
    # Only append explicitly provided options.
    #
    # This prevents sending invalid/empty Calibre arguments.
    #

    calibre_options = {
        "paper_size": "--paper-size",
        "pdf_page_margin_left": "--pdf-page-margin-left",
        "pdf_page_margin_right": "--pdf-page-margin-right",
        "pdf_page_margin_top": "--pdf-page-margin-top",
        "pdf_page_margin_bottom": "--pdf-page-margin-bottom",
        "pdf_sans_family": "--pdf-sans-family",
        "pdf_serif_family": "--pdf-serif-family",
        "pdf_mono_family": "--pdf-mono-family",
        "pdf_default_font_size": "--pdf-default-font-size",
        "pdf_mono_font_size": "--pdf-mono-font-size",
        "margin_left": "--margin-left",
        "margin_right": "--margin-right",
        "margin_top": "--margin-top",
        "margin_bottom": "--margin-bottom",
    }

    for option_name, cli_name in (
        calibre_options.items()
    ):

        value = options.get(
            option_name
        )

        if value is None:
            continue

        if str(value).strip() == "":
            continue

        command.extend(
            [
                cli_name,
                str(value),
            ]
        )

    # =========================================================
    # RUN CALIBRE
    # =========================================================

    try:

        logger.info(
            "Starting MOBI -> PDF conversion: %s",
            input_path,
        )

        result = subprocess.run(
            command,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=timeout,
            check=False,
        )

    except subprocess.TimeoutExpired as exc:

        logger.error(
            "Calibre timed out after %s seconds: %s",
            timeout,
            input_path,
        )

        raise RuntimeError(
            f"MOBI to PDF conversion timed out "
            f"after {timeout} seconds."
        ) from exc

    except FileNotFoundError as exc:

        raise RuntimeError(
            "Calibre ebook-convert executable "
            "could not be started."
        ) from exc

    except OSError as exc:

        logger.error(
            "Unable to start Calibre: %s",
            exc,
        )

        raise RuntimeError(
            f"Unable to start Calibre: {exc}"
        ) from exc

    # =========================================================
    # PROCESS RESULT
    # =========================================================

    stdout = (
        result.stdout or ""
    ).strip()

    stderr = (
        result.stderr or ""
    ).strip()

    if result.returncode != 0:

        logger.error(
            "Calibre MOBI -> PDF failed "
            "returncode=%s stderr=%s",
            result.returncode,
            stderr,
        )

        raise RuntimeError(
            "Calibre failed to convert the MOBI file. "
            f"{stderr or stdout or 'Unknown Calibre error.'}"
        )

    # =========================================================
    # OUTPUT VALIDATION
    # =========================================================

    if not os.path.isfile(
        temporary_pdf
    ):

        raise RuntimeError(
            "Calibre reported success, but "
            "the PDF output was not created."
        )

    pdf_size = os.path.getsize(
        temporary_pdf
    )

    if pdf_size <= 0:

        raise RuntimeError(
            "Calibre created an empty PDF."
        )

    # =========================================================
    # PDF STRUCTURE VALIDATION
    # =========================================================

    document = None

    try:

        document = fitz.open(
            temporary_pdf
        )

        if document.needs_pass:

            raise RuntimeError(
                "Calibre produced a password-protected "
                "PDF unexpectedly."
            )

        page_count = len(
            document
        )

        if page_count <= 0:

            raise RuntimeError(
                "Calibre produced a PDF with no pages."
            )

        # -----------------------------------------------------
        # Check every page can actually be accessed.
        # -----------------------------------------------------

        for page_index in range(
            page_count
        ):

            page = document[
                page_index
            ]

            rect = page.rect

            if (
                rect.width <= 0
                or rect.height <= 0
            ):

                raise RuntimeError(
                    f"Generated PDF page "
                    f"{page_index + 1} has invalid dimensions."
                )

    except RuntimeError:
        raise

    except Exception as exc:

        raise RuntimeError(
            "Calibre produced an invalid or "
            "unreadable PDF."
        ) from exc

    finally:

        if document is not None:

            try:
                document.close()
            except Exception:
                pass

    # =========================================================
    # ATOMIC FINAL PUBLISH
    # =========================================================

    temp_fd = None
    temp_final = None

    try:

        temp_fd, temp_final = (
            tempfile.mkstemp(
                prefix=".mobi_to_pdf_",
                suffix=".pdf",
                dir=output_dir,
            )
        )

        os.close(
            temp_fd
        )

        temp_fd = None

        shutil.copy2(
            temporary_pdf,
            temp_final,
        )

        if os.path.getsize(
            temp_final
        ) <= 0:

            raise RuntimeError(
                "Final PDF is empty."
            )

        try:

            os.chmod(
                temp_final,
                0o644,
            )

        except OSError:
            pass

        # -----------------------------------------------------
        # Atomic publish
        # -----------------------------------------------------

        os.replace(
            temp_final,
            output_path,
        )

        temp_final = None

    finally:

        if temp_fd is not None:

            try:
                os.close(
                    temp_fd
                )
            except OSError:
                pass

        if (
            temp_final
            and os.path.exists(
                temp_final
            )
        ):

            try:
                os.remove(
                    temp_final
                )
            except OSError:
                pass

    # =========================================================
    # SUCCESS
    # =========================================================

    logger.info(
        "MOBI -> PDF successful "
        "input=%s output=%s pages=%s size=%s",
        input_path,
        output_path,
        page_count,
        os.path.getsize(
            output_path
        ),
    )

    # =========================================================
    # CLEANUP
    # =========================================================

    try:

        shutil.rmtree(
            job_dir,
            ignore_errors=True,
        )

    except Exception:
        pass

    return (
        output_path,
        output_filename,
    )


def epub_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
) -> Tuple[str, str]:
    """
    Production-grade EPUB -> PDF using Calibre.

    Conversion engine:
        Calibre ebook-convert

    Guarantees:
        - EPUB input validation
        - Safe filename handling
        - Calibre availability check
        - Timeout protection
        - Temporary isolated output
        - No partial PDF exposed
        - Generated PDF validation
        - Atomic final publish
        - Guaranteed temporary cleanup
        - Production logging

    Notes:
        EPUB is a reflowable ebook format while PDF is fixed
        layout, therefore exact visual preservation cannot
        always be guaranteed.
    """

    import logging
    import os
    import re
    import shutil
    import subprocess
    import tempfile
    import uuid

    import fitz

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input EPUB file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input EPUB does not exist: {input_path}"
        )

    if not input_path.lower().endswith(
        ".epub"
    ):
        raise ValueError(
            "EPUB to PDF requires an EPUB input file."
        )

    if os.path.getsize(input_path) <= 0:
        raise ValueError(
            "Input EPUB file is empty."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE BASE NAME
    # =========================================================

    base = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base,
    ).strip(
        "._ "
    )

    if not safe_base:
        safe_base = "converted_ebook"

    output_filename = (
        f"{safe_base}.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # CALIBRE EXECUTABLE
    # =========================================================

    calibre_binary = options.get(
        "calibre_binary",
        "ebook-convert",
    )

    if not shutil.which(
        calibre_binary
    ):

        raise RuntimeError(
            "Calibre 'ebook-convert' was not found "
            "on the server. Please install Calibre "
            "and make sure ebook-convert is available "
            "in PATH."
        )

    # =========================================================
    # TIMEOUT
    # =========================================================

    try:

        timeout = int(
            options.get(
                "timeout",
                300,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        timeout = 300

    timeout = max(
        30,
        min(
            timeout,
            1800,
        ),
    )

    # =========================================================
    # TEMPORARY JOB DIRECTORY
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"epub-to-pdf-{job_id}",
    )

    os.makedirs(
        job_dir,
        exist_ok=True,
    )

    temporary_pdf = os.path.join(
        job_dir,
        output_filename,
    )

    try:

        # =====================================================
        # CALIBRE COMMAND
        # =====================================================

        command = [
            calibre_binary,
            input_path,
            temporary_pdf,
        ]

        # =====================================================
        # OPTIONAL PDF SETTINGS
        # =====================================================

        # Only allow explicitly whitelisted options.
        #
        # Never pass arbitrary frontend values directly
        # to subprocess.

        calibre_options = {
            "paper_size": "--paper-size",

            "pdf_page_margin_left":
                "--pdf-page-margin-left",

            "pdf_page_margin_right":
                "--pdf-page-margin-right",

            "pdf_page_margin_top":
                "--pdf-page-margin-top",

            "pdf_page_margin_bottom":
                "--pdf-page-margin-bottom",

            "pdf_sans_family":
                "--pdf-sans-family",

            "pdf_serif_family":
                "--pdf-serif-family",

            "pdf_mono_family":
                "--pdf-mono-family",

            "pdf_default_font_size":
                "--pdf-default-font-size",

            "pdf_mono_font_size":
                "--pdf-mono-font-size",

            "margin_left":
                "--margin-left",

            "margin_right":
                "--margin-right",

            "margin_top":
                "--margin-top",

            "margin_bottom":
                "--margin-bottom",
        }

        for option_name, cli_name in (
            calibre_options.items()
        ):

            value = options.get(
                option_name
            )

            if value is None:
                continue

            value = str(value).strip()

            if not value:
                continue

            command.extend(
                [
                    cli_name,
                    value,
                ]
            )

        # =====================================================
        # RUN CALIBRE
        # =====================================================

        logger.info(
            "Starting EPUB -> PDF conversion: %s",
            input_path,
        )

        try:

            result = subprocess.run(
                command,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=timeout,
                check=False,
            )

        except subprocess.TimeoutExpired as exc:

            logger.error(
                "EPUB -> PDF timed out "
                "after %s seconds: %s",
                timeout,
                input_path,
            )

            raise RuntimeError(
                f"EPUB to PDF conversion timed out "
                f"after {timeout} seconds."
            ) from exc

        except FileNotFoundError as exc:

            raise RuntimeError(
                "Calibre ebook-convert could not "
                "be started."
            ) from exc

        except OSError as exc:

            logger.error(
                "Unable to start Calibre: %s",
                exc,
            )

            raise RuntimeError(
                f"Unable to start Calibre: {exc}"
            ) from exc

        # =====================================================
        # CALIBRE RESULT
        # =====================================================

        stdout = (
            result.stdout or ""
        ).strip()

        stderr = (
            result.stderr or ""
        ).strip()

        if result.returncode != 0:

            logger.error(
                "Calibre EPUB -> PDF failed "
                "returncode=%s stderr=%s",
                result.returncode,
                stderr,
            )

            raise RuntimeError(
                "Calibre failed to convert the EPUB. "
                f"{stderr or stdout or 'Unknown Calibre error.'}"
            )

        # =====================================================
        # OUTPUT FILE VALIDATION
        # =====================================================

        if not os.path.isfile(
            temporary_pdf
        ):

            raise RuntimeError(
                "Calibre reported success, but "
                "the PDF file was not created."
            )

        pdf_size = os.path.getsize(
            temporary_pdf
        )

        if pdf_size <= 0:

            raise RuntimeError(
                "Calibre generated an empty PDF."
            )

        # =====================================================
        # PDF STRUCTURE VALIDATION
        # =====================================================

        document = None

        try:

            document = fitz.open(
                temporary_pdf
            )

            if document.needs_pass:

                raise RuntimeError(
                    "Generated PDF is unexpectedly "
                    "password protected."
                )

            page_count = len(
                document
            )

            if page_count <= 0:

                raise RuntimeError(
                    "Generated PDF contains no pages."
                )

            # -------------------------------------------------
            # Validate every page.
            # -------------------------------------------------

            for page_index in range(
                page_count
            ):

                page = document[
                    page_index
                ]

                rect = page.rect

                if (
                    rect.width <= 0
                    or rect.height <= 0
                ):

                    raise RuntimeError(
                        f"Generated PDF page "
                        f"{page_index + 1} "
                        "has invalid dimensions."
                    )

        except RuntimeError:
            raise

        except Exception as exc:

            raise RuntimeError(
                "Calibre produced an invalid "
                "or unreadable PDF."
            ) from exc

        finally:

            if document is not None:

                try:
                    document.close()
                except Exception:
                    pass

        # =====================================================
        # ATOMIC FINAL PUBLISH
        # =====================================================

        temp_fd = None
        temp_output = None

        try:

            temp_fd, temp_output = (
                tempfile.mkstemp(
                    prefix=".epub_to_pdf_",
                    suffix=".pdf",
                    dir=output_dir,
                )
            )

            os.close(
                temp_fd
            )

            temp_fd = None

            shutil.copy2(
                temporary_pdf,
                temp_output,
            )

            if os.path.getsize(
                temp_output
            ) <= 0:

                raise RuntimeError(
                    "Final PDF is empty."
                )

            try:

                os.chmod(
                    temp_output,
                    0o644,
                )

            except OSError:
                pass

            # -------------------------------------------------
            # Atomic replacement
            # -------------------------------------------------

            os.replace(
                temp_output,
                output_path,
            )

            temp_output = None

        finally:

            if temp_fd is not None:

                try:
                    os.close(
                        temp_fd
                    )
                except OSError:
                    pass

            if (
                temp_output
                and os.path.exists(
                    temp_output
                )
            ):

                try:
                    os.remove(
                        temp_output
                    )
                except OSError:
                    pass

        # =====================================================
        # SUCCESS
        # =====================================================

        logger.info(
            "EPUB -> PDF successful "
            "input=%s output=%s pages=%s size=%s",
            input_path,
            output_path,
            page_count,
            os.path.getsize(
                output_path
            ),
        )

        return (
            output_path,
            output_filename,
        )

    except ValueError:
        raise

    except RuntimeError:
        raise

    except Exception as exc:

        logger.error(
            "Unexpected EPUB -> PDF error: %s",
            exc,
            exc_info=True,
        )

        raise RuntimeError(
            f"EPUB to PDF conversion failed: {exc}"
        ) from exc

    finally:

        # =====================================================
        # ALWAYS CLEAN TEMPORARY FILES
        # =====================================================

        try:

            shutil.rmtree(
                job_dir,
                ignore_errors=True,
            )

        except Exception:
            pass


def epub_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
) -> Tuple[str, str]:
    """
    Production-grade EPUB -> PDF using Calibre.

    Conversion engine:
        Calibre ebook-convert

    Guarantees:
        - EPUB input validation
        - Safe filename handling
        - Calibre availability check
        - Timeout protection
        - Temporary isolated output
        - No partial PDF exposed
        - Generated PDF validation
        - Atomic final publish
        - Guaranteed temporary cleanup
        - Production logging

    Notes:
        EPUB is a reflowable ebook format while PDF is fixed
        layout, therefore exact visual preservation cannot
        always be guaranteed.
    """

    import logging
    import os
    import re
    import shutil
    import subprocess
    import tempfile
    import uuid

    import fitz

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input EPUB file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input EPUB does not exist: {input_path}"
        )

    if not input_path.lower().endswith(
        ".epub"
    ):
        raise ValueError(
            "EPUB to PDF requires an EPUB input file."
        )

    if os.path.getsize(input_path) <= 0:
        raise ValueError(
            "Input EPUB file is empty."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE BASE NAME
    # =========================================================

    base = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        base,
    ).strip(
        "._ "
    )

    if not safe_base:
        safe_base = "converted_ebook"

    output_filename = (
        f"{safe_base}.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # CALIBRE EXECUTABLE
    # =========================================================

    calibre_binary = options.get(
        "calibre_binary",
        "ebook-convert",
    )

    if not shutil.which(
        calibre_binary
    ):

        raise RuntimeError(
            "Calibre 'ebook-convert' was not found "
            "on the server. Please install Calibre "
            "and make sure ebook-convert is available "
            "in PATH."
        )

    # =========================================================
    # TIMEOUT
    # =========================================================

    try:

        timeout = int(
            options.get(
                "timeout",
                300,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        timeout = 300

    timeout = max(
        30,
        min(
            timeout,
            1800,
        ),
    )

    # =========================================================
    # TEMPORARY JOB DIRECTORY
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"epub-to-pdf-{job_id}",
    )

    os.makedirs(
        job_dir,
        exist_ok=True,
    )

    temporary_pdf = os.path.join(
        job_dir,
        output_filename,
    )

    try:

        # =====================================================
        # CALIBRE COMMAND
        # =====================================================

        command = [
            calibre_binary,
            input_path,
            temporary_pdf,
        ]

        # =====================================================
        # OPTIONAL PDF SETTINGS
        # =====================================================

        # Only allow explicitly whitelisted options.
        #
        # Never pass arbitrary frontend values directly
        # to subprocess.

        calibre_options = {
            "paper_size": "--paper-size",

            "pdf_page_margin_left":
                "--pdf-page-margin-left",

            "pdf_page_margin_right":
                "--pdf-page-margin-right",

            "pdf_page_margin_top":
                "--pdf-page-margin-top",

            "pdf_page_margin_bottom":
                "--pdf-page-margin-bottom",

            "pdf_sans_family":
                "--pdf-sans-family",

            "pdf_serif_family":
                "--pdf-serif-family",

            "pdf_mono_family":
                "--pdf-mono-family",

            "pdf_default_font_size":
                "--pdf-default-font-size",

            "pdf_mono_font_size":
                "--pdf-mono-font-size",

            "margin_left":
                "--margin-left",

            "margin_right":
                "--margin-right",

            "margin_top":
                "--margin-top",

            "margin_bottom":
                "--margin-bottom",
        }

        for option_name, cli_name in (
            calibre_options.items()
        ):

            value = options.get(
                option_name
            )

            if value is None:
                continue

            value = str(value).strip()

            if not value:
                continue

            command.extend(
                [
                    cli_name,
                    value,
                ]
            )

        # =====================================================
        # RUN CALIBRE
        # =====================================================

        logger.info(
            "Starting EPUB -> PDF conversion: %s",
            input_path,
        )

        try:

            result = subprocess.run(
                command,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=timeout,
                check=False,
            )

        except subprocess.TimeoutExpired as exc:

            logger.error(
                "EPUB -> PDF timed out "
                "after %s seconds: %s",
                timeout,
                input_path,
            )

            raise RuntimeError(
                f"EPUB to PDF conversion timed out "
                f"after {timeout} seconds."
            ) from exc

        except FileNotFoundError as exc:

            raise RuntimeError(
                "Calibre ebook-convert could not "
                "be started."
            ) from exc

        except OSError as exc:

            logger.error(
                "Unable to start Calibre: %s",
                exc,
            )

            raise RuntimeError(
                f"Unable to start Calibre: {exc}"
            ) from exc

        # =====================================================
        # CALIBRE RESULT
        # =====================================================

        stdout = (
            result.stdout or ""
        ).strip()

        stderr = (
            result.stderr or ""
        ).strip()

        if result.returncode != 0:

            logger.error(
                "Calibre EPUB -> PDF failed "
                "returncode=%s stderr=%s",
                result.returncode,
                stderr,
            )

            raise RuntimeError(
                "Calibre failed to convert the EPUB. "
                f"{stderr or stdout or 'Unknown Calibre error.'}"
            )

        # =====================================================
        # OUTPUT FILE VALIDATION
        # =====================================================

        if not os.path.isfile(
            temporary_pdf
        ):

            raise RuntimeError(
                "Calibre reported success, but "
                "the PDF file was not created."
            )

        pdf_size = os.path.getsize(
            temporary_pdf
        )

        if pdf_size <= 0:

            raise RuntimeError(
                "Calibre generated an empty PDF."
            )

        # =====================================================
        # PDF STRUCTURE VALIDATION
        # =====================================================

        document = None

        try:

            document = fitz.open(
                temporary_pdf
            )

            if document.needs_pass:

                raise RuntimeError(
                    "Generated PDF is unexpectedly "
                    "password protected."
                )

            page_count = len(
                document
            )

            if page_count <= 0:

                raise RuntimeError(
                    "Generated PDF contains no pages."
                )

            # -------------------------------------------------
            # Validate every page.
            # -------------------------------------------------

            for page_index in range(
                page_count
            ):

                page = document[
                    page_index
                ]

                rect = page.rect

                if (
                    rect.width <= 0
                    or rect.height <= 0
                ):

                    raise RuntimeError(
                        f"Generated PDF page "
                        f"{page_index + 1} "
                        "has invalid dimensions."
                    )

        except RuntimeError:
            raise

        except Exception as exc:

            raise RuntimeError(
                "Calibre produced an invalid "
                "or unreadable PDF."
            ) from exc

        finally:

            if document is not None:

                try:
                    document.close()
                except Exception:
                    pass

        # =====================================================
        # ATOMIC FINAL PUBLISH
        # =====================================================

        temp_fd = None
        temp_output = None

        try:

            temp_fd, temp_output = (
                tempfile.mkstemp(
                    prefix=".epub_to_pdf_",
                    suffix=".pdf",
                    dir=output_dir,
                )
            )

            os.close(
                temp_fd
            )

            temp_fd = None

            shutil.copy2(
                temporary_pdf,
                temp_output,
            )

            if os.path.getsize(
                temp_output
            ) <= 0:

                raise RuntimeError(
                    "Final PDF is empty."
                )

            try:

                os.chmod(
                    temp_output,
                    0o644,
                )

            except OSError:
                pass

            # -------------------------------------------------
            # Atomic replacement
            # -------------------------------------------------

            os.replace(
                temp_output,
                output_path,
            )

            temp_output = None

        finally:

            if temp_fd is not None:

                try:
                    os.close(
                        temp_fd
                    )
                except OSError:
                    pass

            if (
                temp_output
                and os.path.exists(
                    temp_output
                )
            ):

                try:
                    os.remove(
                        temp_output
                    )
                except OSError:
                    pass

        # =====================================================
        # SUCCESS
        # =====================================================

        logger.info(
            "EPUB -> PDF successful "
            "input=%s output=%s pages=%s size=%s",
            input_path,
            output_path,
            page_count,
            os.path.getsize(
                output_path
            ),
        )

        return (
            output_path,
            output_filename,
        )

    except ValueError:
        raise

    except RuntimeError:
        raise

    except Exception as exc:

        logger.error(
            "Unexpected EPUB -> PDF error: %s",
            exc,
            exc_info=True,
        )

        raise RuntimeError(
            f"EPUB to PDF conversion failed: {exc}"
        ) from exc

    finally:

        # =====================================================
        # ALWAYS CLEAN TEMPORARY FILES
        # =====================================================

        try:

            shutil.rmtree(
                job_dir,
                ignore_errors=True,
            )

        except Exception:
            pass

def xml_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
) -> Tuple[str, str]:
    """
    Production-grade XML -> PDF.

    Generic XML is not a visual document format, so this
    converter renders the XML as a structured, readable PDF.

    Rendering policy:
        - XML elements become structured sections
        - Attributes are preserved
        - Text content is preserved
        - Repeated simple child elements can be rendered
          as tables
        - Nested XML hierarchy is preserved visually
        - XML namespaces are handled
        - XML special characters are safely escaped
        - Large XML documents are protected by limits

    Features:
        - Secure XML parsing
        - XXE protection
        - Input validation
        - File-size limits
        - Depth limits
        - Element-count limits
        - Safe filename
        - Temporary output
        - Atomic final publish
        - Generated PDF validation
        - Cleanup
    """

    import logging
    import os
    import re
    import shutil
    import tempfile
    import uuid

    from lxml import etree

    from reportlab.lib import colors
    from reportlab.lib.enums import TA_LEFT
    from reportlab.lib.pagesizes import A4, landscape
    from reportlab.lib.styles import (
        ParagraphStyle,
        getSampleStyleSheet,
    )
    from reportlab.lib.units import cm
    from reportlab.platypus import (
        KeepTogether,
        Paragraph,
        SimpleDocTemplate,
        Spacer,
        Table,
        TableStyle,
    )
    from xml.sax.saxutils import escape

    import fitz

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input XML file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input XML does not exist: {input_path}"
        )

    if not input_path.lower().endswith(
        ".xml"
    ):
        raise ValueError(
            "XML to PDF requires an XML input file."
        )

    input_size = os.path.getsize(
        input_path
    )

    if input_size <= 0:
        raise ValueError(
            "Input XML file is empty."
        )

    # ---------------------------------------------------------
    # File-size protection
    # ---------------------------------------------------------

    try:

        max_file_size = int(
            options.get(
                "max_file_size",
                50 * 1024 * 1024,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        max_file_size = (
            50 * 1024 * 1024
        )

    max_file_size = max(
        1024 * 1024,
        min(
            max_file_size,
            500 * 1024 * 1024,
        ),
    )

    if input_size > max_file_size:

        raise ValueError(
            f"XML file is too large. "
            f"Maximum supported size is "
            f"{max_file_size // (1024 * 1024)} MB."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE FILENAME
    # =========================================================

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
        safe_base_name = "converted_xml"

    output_filename = (
        f"{safe_base_name}.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # OPTIONS
    # =========================================================

    page_size_option = str(
        options.get(
            "page_size",
            "A4",
        )
    ).upper()

    if page_size_option == "LETTER":

        from reportlab.lib.pagesizes import LETTER

        page_size = LETTER

    elif page_size_option == "A4_LANDSCAPE":

        page_size = landscape(
            A4
        )

    elif page_size_option == "LETTER_LANDSCAPE":

        from reportlab.lib.pagesizes import LETTER

        page_size = landscape(
            LETTER
        )

    else:

        page_size = A4

    try:

        margin_cm = float(
            options.get(
                "margin_cm",
                2,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        margin_cm = 2.0

    margin_cm = max(
        0.5,
        min(
            margin_cm,
            5.0,
        ),
    )

    margin = (
        margin_cm * cm
    )

    # =========================================================
    # XML LIMITS
    # =========================================================

    try:

        max_elements = int(
            options.get(
                "max_elements",
                250_000,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        max_elements = 250_000

    try:

        max_depth = int(
            options.get(
                "max_depth",
                100,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        max_depth = 100

    max_elements = max(
        1000,
        min(
            max_elements,
            2_000_000,
        ),
    )

    max_depth = max(
        10,
        min(
            max_depth,
            500,
        ),
    )

    # =========================================================
    # SECURE XML PARSER
    # =========================================================

    parser = etree.XMLParser(
        resolve_entities=False,
        no_network=True,
        load_dtd=False,
        dtd_validation=False,
        attribute_defaults=False,
        recover=False,
        huge_tree=False,
        remove_comments=False,
        remove_blank_text=False,
    )

    # =========================================================
    # PARSE XML
    # =========================================================

    try:

        tree = etree.parse(
            input_path,
            parser,
        )

    except etree.XMLSyntaxError as exc:

        raise ValueError(
            f"Invalid XML document: {exc}"
        ) from exc

    except Exception as exc:

        raise RuntimeError(
            f"Unable to parse XML: {exc}"
        ) from exc

    root = tree.getroot()

    if root is None:

        raise ValueError(
            "XML document has no root element."
        )

    # =========================================================
    # XML HELPERS
    # =========================================================

    def local_name(tag):
        """
        Convert:
            {namespace}element
        to:
            element
        """

        if not isinstance(
            tag,
            str,
        ):

            return "text"

        if tag.startswith("{"):

            return tag.split(
                "}",
                1,
            )[-1]

        return tag

    def clean_text(value):
        if value is None:
            return ""

        value = str(value)

        value = (
            value
            .replace(
                "\r\n",
                "\n",
            )
            .replace(
                "\r",
                "\n",
            )
        )

        # Preserve meaningful line breaks but collapse
        # excessive horizontal whitespace.
        lines = []

        for line in value.split(
            "\n"
        ):

            line = re.sub(
                r"[ \t]+",
                " ",
                line,
            ).strip()

            if line:
                lines.append(
                    line
                )

        return "\n".join(
            lines
        )

    def escaped_text(value):
        """
        Safely convert XML text into ReportLab paragraph
        content.

        This is important because ReportLab Paragraph
        interprets a subset of HTML/XML-like markup.
        """

        value = clean_text(
            value
        )

        if not value:
            return ""

        return escape(
            value,
            {
                '"': "&quot;",
                "'": "&apos;",
            },
        ).replace(
            "\n",
            "<br/>",
        )

    def escaped_attr(value):
        return escape(
            clean_text(value),
            {
                '"': "&quot;",
                "'": "&apos;",
            },
        )

    # =========================================================
    # ELEMENT COUNT / DEPTH VALIDATION
    # =========================================================

    element_count = 0

    def validate_structure(
        element,
        depth=0,
    ):

        nonlocal element_count

        element_count += 1

        if element_count > max_elements:

            raise ValueError(
                f"XML contains too many elements. "
                f"Maximum supported is {max_elements}."
            )

        if depth > max_depth:

            raise ValueError(
                f"XML nesting is too deep. "
                f"Maximum depth is {max_depth}."
            )

        for child in element:

            if not isinstance(
                child.tag,
                str,
            ):
                continue

            validate_structure(
                child,
                depth + 1,
            )

    validate_structure(
        root
    )

    # =========================================================
    # STYLES
    # =========================================================

    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        "XMLTitle",
        parent=styles["Title"],
        fontName="Helvetica-Bold",
        fontSize=18,
        leading=22,
        spaceAfter=14,
        alignment=TA_LEFT,
    )

    root_style = ParagraphStyle(
        "XMLRoot",
        parent=styles["Heading1"],
        fontName="Helvetica-Bold",
        fontSize=15,
        leading=19,
        spaceBefore=10,
        spaceAfter=8,
    )

    heading_styles = {}

    for level in range(
        2,
        7,
    ):

        heading_styles[level] = (
            ParagraphStyle(
                f"XMLHeading{level}",
                parent=styles[
                    f"Heading{min(level, 6)}"
                ],
                fontName="Helvetica-Bold",
                fontSize=max(
                    10,
                    15 - level,
                ),
                leading=max(
                    13,
                    19 - level,
                ),
                spaceBefore=8,
                spaceAfter=5,
            )
        )

    normal_style = ParagraphStyle(
        "XMLNormal",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9.5,
        leading=14,
        spaceAfter=5,
    )

    label_style = ParagraphStyle(
        "XMLLabel",
        parent=normal_style,
        fontName="Helvetica-Bold",
        spaceAfter=2,
    )

    small_style = ParagraphStyle(
        "XMLSmall",
        parent=normal_style,
        fontSize=8,
        leading=11,
    )

    # =========================================================
    # STORY
    # =========================================================

    story: List = []

    # =========================================================
    # DOCUMENT TITLE
    # =========================================================

    story.append(
        Paragraph(
            escape(
                base_name
            ),
            title_style,
        )
    )

    story.append(
        Paragraph(
            "XML Document",
            small_style,
        )
    )

    story.append(
        Spacer(
            1,
            8,
        )
    )

    # =========================================================
    # ATTRIBUTE RENDERING
    # =========================================================

    def render_attributes(
        element,
    ):

        if not element.attrib:
            return

        data = [
            [
                Paragraph(
                    "<b>Attribute</b>",
                    small_style,
                ),
                Paragraph(
                    "<b>Value</b>",
                    small_style,
                ),
            ]
        ]

        for key, value in (
            element.attrib.items()
        ):

            key_name = local_name(
                key
            )

            data.append(
                [
                    Paragraph(
                        escaped_text(
                            key_name
                        ),
                        small_style,
                    ),
                    Paragraph(
                        escaped_text(
                            value
                        ),
                        small_style,
                    ),
                ]
            )

        table = Table(
            data,
            colWidths=[
                5 * cm,
                None,
            ],
            repeatRows=1,
            hAlign="LEFT",
        )

        table.setStyle(
            TableStyle(
                [
                    (
                        "GRID",
                        (
                            0,
                            0,
                            -1,
                            -1,
                        ),
                        0.35,
                        colors.grey,
                    ),
                    (
                        "BACKGROUND",
                        (
                            0,
                            0,
                            -1,
                            0,
                        ),
                        colors.HexColor(
                            "#eeeeee"
                        ),
                    ),
                    (
                        "VALIGN",
                        (
                            0,
                            0,
                            -1,
                            -1,
                        ),
                        "TOP",
                    ),
                    (
                        "LEFTPADDING",
                        (
                            0,
                            0,
                            -1,
                            -1,
                        ),
                        5,
                    ),
                    (
                        "RIGHTPADDING",
                        (
                            0,
                            0,
                            -1,
                            -1,
                        ),
                        5,
                    ),
                    (
                        "TOPPADDING",
                        (
                            0,
                            0,
                            -1,
                            -1,
                        ),
                        4,
                    ),
                    (
                        "BOTTOMPADDING",
                        (
                            0,
                            0,
                            -1,
                            -1,
                        ),
                        4,
                    ),
                ]
            )
        )

        story.append(
            KeepTogether(
                [
                    Paragraph(
                        "Attributes",
                        label_style,
                    ),
                    table,
                    Spacer(
                        1,
                        6,
                    ),
                ]
            )
        )

    # =========================================================
    # SIMPLE REPEATED CHILD TABLE
    # =========================================================

        # =========================================================
    # SIMPLE REPEATED CHILD TABLE
    # =========================================================

    def try_render_repeated_table(element):
        """
        Detect repeated child structures and render them
        as a ReportLab table.

        Example:

        <users>
            <user>
                <name>Ali</name>
                <age>25</age>
            </user>
            <user>
                <name>Sara</name>
                <age>30</age>
            </user>
        </users>
        """

        children = [
            child
            for child in element
            if isinstance(child.tag, str)
        ]

        # Need at least two records.
        if len(children) < 2:
            return False

        # -----------------------------------------------------
        # All children must have the same tag name
        # -----------------------------------------------------

        child_names = [
            local_name(child.tag)
            for child in children
        ]

        if len(set(child_names)) != 1:
            return False

        records = []
        column_names = []

        # -----------------------------------------------------
        # Extract rows
        # -----------------------------------------------------

        for child in children:

            subchildren = [
                subchild
                for subchild in child
                if isinstance(subchild.tag, str)
            ]

            if not subchildren:
                return False

            row = {}

            for subchild in subchildren:

                key = local_name(
                    subchild.tag
                )

                value = clean_text(
                    "".join(
                        subchild.itertext()
                    )
                )

                row[key] = value

                if key not in column_names:
                    column_names.append(key)

            if row:
                records.append(row)

        if not records or not column_names:
            return False

        # -----------------------------------------------------
        # Safety limit
        # -----------------------------------------------------

        if len(records) > 10000:
            return False

        # -----------------------------------------------------
        # Build table data
        # -----------------------------------------------------

        data = []

        # Header
        header_row = []

        for column in column_names:
            header_row.append(
                Paragraph(
                    escaped_text(column),
                    small_style,
                )
            )

        data.append(header_row)

        # Body
        for row in records:

            body_row = []

            for column in column_names:

                value = row.get(
                    column,
                    "",
                )

                body_row.append(
                    Paragraph(
                        escaped_text(value),
                        small_style,
                    )
                )

            data.append(body_row)

        # -----------------------------------------------------
        # Create table
        # -----------------------------------------------------

        table = Table(
            data,
            repeatRows=1,
            hAlign="LEFT",
        )

        # -----------------------------------------------------
        # IMPORTANT:
        # Every TableStyle command MUST have:
        #
        # ("COMMAND", (start_col, start_row),
        #             (end_col, end_row), ...)
        #
        # -----------------------------------------------------

        table_commands = [

            (
                "GRID",
                (0, 0),
                (-1, -1),
                0.35,
                colors.grey,
            ),

            (
                "BACKGROUND",
                (0, 0),
                (-1, 0),
                colors.HexColor("#eeeeee"),
            ),

            (
                "FONTNAME",
                (0, 0),
                (-1, 0),
                "Helvetica-Bold",
            ),

            (
                "VALIGN",
                (0, 0),
                (-1, -1),
                "TOP",
            ),

            (
                "LEFTPADDING",
                (0, 0),
                (-1, -1),
                4,
            ),

            (
                "RIGHTPADDING",
                (0, 0),
                (-1, -1),
                4,
            ),

            (
                "TOPPADDING",
                (0, 0),
                (-1, -1),
                4,
            ),

            (
                "BOTTOMPADDING",
                (0, 0),
                (-1, -1),
                4,
            ),
        ]

        # -----------------------------------------------------
        # Defensive validation
        # -----------------------------------------------------

        for command in table_commands:

            if not isinstance(command, tuple):
                raise RuntimeError(
                    f"Invalid ReportLab table command: {command!r}"
                )

            if len(command) < 3:
                raise RuntimeError(
                    f"Incomplete ReportLab table command: {command!r}"
                )

            start = command[1]
            end = command[2]

            if (
                not isinstance(start, tuple)
                or len(start) != 2
            ):
                raise RuntimeError(
                    f"Invalid ReportLab start coordinate: "
                    f"{start!r} in {command!r}"
                )

            if (
                not isinstance(end, tuple)
                or len(end) != 2
            ):
                raise RuntimeError(
                    f"Invalid ReportLab end coordinate: "
                    f"{end!r} in {command!r}"
                )

        # -----------------------------------------------------
        # Apply style
        # -----------------------------------------------------

        table.setStyle(
            TableStyle(
                table_commands
            )
        )

        # -----------------------------------------------------
        # Add to PDF story
        # -----------------------------------------------------

        story.append(
            KeepTogether(
                [
                    Paragraph(
                        escaped_text(
                            local_name(
                                element.tag
                            )
                        ),
                        heading_styles[3],
                    ),

                    table,

                    Spacer(
                        1,
                        8,
                    ),
                ]
            )
        )

        return True
    # ELEMENT RENDERING
    # =========================================================

    def render_element(
        element,
        depth=0,
    ):

        if not isinstance(
            element.tag,
            str,
        ):

            return

        tag_name = local_name(
            element.tag
        )

        # -----------------------------------------------------
        # Root / heading
        # -----------------------------------------------------

        if depth == 0:

            story.append(
                Paragraph(
                    escaped_text(
                        tag_name
                    ),
                    root_style,
                )
            )

        else:

            heading_level = min(
                depth + 1,
                6,
            )

            story.append(
                Paragraph(
                    escaped_text(
                        tag_name
                    ),
                    heading_styles[
                        heading_level
                    ],
                )
            )

        # -----------------------------------------------------
        # Attributes
        # -----------------------------------------------------

        render_attributes(
            element
        )

        # -----------------------------------------------------
        # Direct text
        # -----------------------------------------------------

        direct_text = clean_text(
            element.text
        )

        if direct_text:

            story.append(
                Paragraph(
                    escaped_text(
                        direct_text
                    ),
                    normal_style,
                )
            )

        # -----------------------------------------------------
        # Repeated structured children
        # -----------------------------------------------------

        if try_render_repeated_table(
            element
        ):

            return

        # -----------------------------------------------------
        # Children
        # -----------------------------------------------------

        for child in element:

            if not isinstance(
                child.tag,
                str,
            ):
                continue

            render_element(
                child,
                depth + 1,
            )

            # -------------------------------------------------
            # Tail text is real XML content.
            #
            # The original implementation lost this.
            # -------------------------------------------------

            tail = clean_text(
                child.tail
            )

            if tail:

                story.append(
                    Paragraph(
                        escaped_text(
                            tail
                        ),
                        normal_style,
                    )
                )

        story.append(
            Spacer(
                1,
                3,
            )
        )

    # =========================================================
    # RENDER XML
    # =========================================================

    render_element(
        root
    )

    if not story:

        raise ValueError(
            "XML did not contain renderable content."
        )

    # =========================================================
    # TEMPORARY OUTPUT
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"xml-to-pdf-{job_id}",
    )

    os.makedirs(
        job_dir,
        exist_ok=True,
    )

    temporary_pdf = os.path.join(
        job_dir,
        output_filename,
    )

    try:

        # =====================================================
        # BUILD PDF
        # =====================================================

        doc = SimpleDocTemplate(
            temporary_pdf,
            pagesize=page_size,
            topMargin=margin,
            bottomMargin=margin,
            leftMargin=margin,
            rightMargin=margin,
            title=base_name,
            author="XML to PDF Converter",
            subject="Converted XML document",
            creator="Django XML to PDF Converter",
        )

        try:

            doc.build(
                story
            )

        except Exception as exc:

            raise RuntimeError(
                f"Failed to render XML as PDF: {exc}"
            ) from exc

        # =====================================================
        # OUTPUT VALIDATION
        # =====================================================

        if not os.path.isfile(
            temporary_pdf
        ):

            raise RuntimeError(
                "PDF output was not created."
            )

        pdf_size = os.path.getsize(
            temporary_pdf
        )

        if pdf_size <= 0:

            raise RuntimeError(
                "Generated PDF is empty."
            )

        # =====================================================
        # PDF STRUCTURE VALIDATION
        # =====================================================

        pdf_document = None

        try:

            pdf_document = fitz.open(
                temporary_pdf
            )

            if pdf_document.needs_pass:

                raise RuntimeError(
                    "Generated PDF is unexpectedly "
                    "password protected."
                )

            page_count = len(
                pdf_document
            )

            if page_count <= 0:

                raise RuntimeError(
                    "Generated PDF contains no pages."
                )

            for page_index in range(
                page_count
            ):

                page = pdf_document[
                    page_index
                ]

                rect = page.rect

                if (
                    rect.width <= 0
                    or rect.height <= 0
                ):

                    raise RuntimeError(
                        f"Generated PDF page "
                        f"{page_index + 1} "
                        "has invalid dimensions."
                    )

        except RuntimeError:
            raise

        except Exception as exc:

            raise RuntimeError(
                "Generated PDF failed validation."
            ) from exc

        finally:

            if pdf_document is not None:

                try:
                    pdf_document.close()
                except Exception:
                    pass

        # =====================================================
        # ATOMIC FINAL PUBLISH
        # =====================================================

        temp_fd = None
        temp_final = None

        try:

            temp_fd, temp_final = (
                tempfile.mkstemp(
                    prefix=".xml_to_pdf_",
                    suffix=".pdf",
                    dir=output_dir,
                )
            )

            os.close(
                temp_fd
            )

            temp_fd = None

            shutil.copy2(
                temporary_pdf,
                temp_final,
            )

            if os.path.getsize(
                temp_final
            ) <= 0:

                raise RuntimeError(
                    "Final PDF is empty."
                )

            try:

                os.chmod(
                    temp_final,
                    0o644,
                )

            except OSError:
                pass

            os.replace(
                temp_final,
                output_path,
            )

            temp_final = None

        finally:

            if temp_fd is not None:

                try:
                    os.close(
                        temp_fd
                    )
                except OSError:
                    pass

            if (
                temp_final
                and os.path.exists(
                    temp_final
                )
            ):

                try:
                    os.remove(
                        temp_final
                    )
                except OSError:
                    pass

        logger.info(
            "XML -> PDF successful "
            "input=%s output=%s "
            "elements=%s pages=%s size=%s",
            input_path,
            output_path,
            element_count,
            page_count,
            os.path.getsize(
                output_path
            ),
        )

        return (
            output_path,
            output_filename,
        )

    finally:

        # =====================================================
        # ALWAYS CLEAN TEMP FILES
        # =====================================================

        shutil.rmtree(
            job_dir,
            ignore_errors=True,
        )




def html_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
) -> Tuple[str, str]:
    """
    Production-grade HTML -> PDF using WeasyPrint.

    Rendering engine:
        WeasyPrint

    Features:
        - Input validation
        - Safe filename handling
        - File-size protection
        - Temporary output
        - Atomic final publish
        - PDF validation
        - Controlled URL/resource access
        - Optional base URL
        - PDF metadata
        - Cleanup
        - Production logging

    Important:
        HTML -> PDF is layout-sensitive. WeasyPrint is used
        instead of ReportLab because it is designed to render
        HTML/CSS into print-quality PDF.
    """

    import logging
    import os
    import re
    import shutil
    import tempfile
    import uuid
    from pathlib import Path

    import fitz
    from weasyprint import HTML

    logger = logging.getLogger(__name__)

    options = options or {}

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input HTML file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input HTML does not exist: {input_path}"
        )

    if not input_path.lower().endswith(
        (".html", ".htm")
    ):
        raise ValueError(
            "HTML to PDF requires an HTML or HTM file."
        )

    input_size = os.path.getsize(
        input_path
    )

    if input_size <= 0:
        raise ValueError(
            "Input HTML file is empty."
        )

    # =========================================================
    # FILE SIZE LIMIT
    # =========================================================

    try:

        max_file_size = int(
            options.get(
                "max_file_size",
                50 * 1024 * 1024,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        max_file_size = (
            50 * 1024 * 1024
        )

    max_file_size = max(
        1024 * 1024,
        min(
            max_file_size,
            500 * 1024 * 1024,
        ),
    )

    if input_size > max_file_size:

        raise ValueError(
            f"HTML file is too large. "
            f"Maximum supported size is "
            f"{max_file_size // (1024 * 1024)} MB."
        )

    # =========================================================
    # OUTPUT DIRECTORY
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # =========================================================
    # SAFE OUTPUT NAME
    # =========================================================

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
        safe_base_name = "converted_html"

    output_filename = (
        f"{safe_base_name}.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # TEMPORARY JOB DIRECTORY
    # =========================================================

    job_id = uuid.uuid4().hex

    job_dir = os.path.join(
        tempfile.gettempdir(),
        f"html-to-pdf-{job_id}",
    )

    os.makedirs(
        job_dir,
        exist_ok=True,
    )

    temporary_pdf = os.path.join(
        job_dir,
        output_filename,
    )

    try:

        # =====================================================
        # PAGE SIZE
        # =====================================================

        # Page size is normally controlled by the HTML's
        # @page CSS. We do NOT force A4 here because that
        # could override the user's intended print layout.

        # =====================================================
        # BASE URL
        # =====================================================

        base_url = options.get(
            "base_url"
        )

        if base_url:

            base_url = str(
                base_url
            )

        else:

            # Resolve relative resources such as:
            #
            #   <img src="images/logo.png">
            #   <link href="css/style.css">
            #
            # relative to the uploaded HTML file.
            base_url = str(
                Path(
                    input_path
                ).resolve().parent
            )

        # =====================================================
        # RESOURCE SECURITY
        # =====================================================

        #
        # IMPORTANT:
        #
        # WeasyPrint can load resources referenced by HTML.
        #
        # For a public file-conversion service, do NOT allow
        # arbitrary URLs or server-local resources without
        # controlling the URL fetcher.
        #
        # For local uploaded HTML, restricting the resource
        # root to the input file directory is much safer.
        #

        allowed_root = Path(
            base_url
        ).resolve()

        def secure_url_fetcher(
            url,
            timeout=10,
            ssl_context=None,
        ):
            """
            Allow resources only from the local HTML
            directory.

            This prevents uploaded HTML from freely
            requesting arbitrary remote/server resources.
            """

            from urllib.parse import urlparse

            parsed = urlparse(
                url
            )

            scheme = (
                parsed.scheme.lower()
            )

            # -------------------------------------------------
            # Local file resources
            # -------------------------------------------------

            if scheme in (
                "",
                "file",
            ):

                if scheme == "file":

                    from urllib.request import (
                        url2pathname,
                    )

                    resource_path = Path(
                        url2pathname(
                            parsed.path
                        )
                    ).resolve()

                else:

                    resource_path = Path(
                        url
                    ).resolve()

                try:

                    resource_path.relative_to(
                        allowed_root
                    )

                except ValueError:

                    raise ValueError(
                        "HTML resource is outside "
                        "the allowed directory."
                    )

                if not resource_path.is_file():

                    raise FileNotFoundError(
                        f"HTML resource not found: "
                        f"{resource_path}"
                    )

                return {
                    "file_obj": open(
                        resource_path,
                        "rb",
                    ),
                    "mime_type": None,
                    "encoding": None,
                }

            # -------------------------------------------------
            # Optional remote resources
            # -------------------------------------------------

            if scheme in (
                "http",
                "https",
            ):

                if not options.get(
                    "allow_remote_resources",
                    False,
                ):

                    raise ValueError(
                        "Remote HTML resources are "
                        "disabled."
                    )

                # If remote resources are enabled,
                # use WeasyPrint's default fetcher.
                #
                # In a public service, this should ideally
                # be further restricted with an allowlist /
                # network proxy.

                from weasyprint.urls import (
                    default_url_fetcher,
                )

                return default_url_fetcher(
                    url,
                    timeout=timeout,
                    ssl_context=ssl_context,
                )

            raise ValueError(
                f"Unsupported HTML resource scheme: "
                f"{scheme}"
            )

        # =====================================================
        # OPTIONAL HTML SETTINGS
        # =====================================================

        presentational_hints = bool(
            options.get(
                "presentational_hints",
                False,
            )
        )

        optimize_images = bool(
            options.get(
                "optimize_images",
                False,
            )
        )

        jpeg_quality = options.get(
            "jpeg_quality"
        )

        dpi = options.get(
            "dpi"
        )

        # =====================================================
        # BUILD WEASYPRINT DOCUMENT
        # =====================================================

        logger.info(
            "Starting HTML -> PDF conversion: %s",
            input_path,
        )

        try:

            html = HTML(
                filename=input_path,
                base_url=base_url,
                url_fetcher=secure_url_fetcher,
                encoding=options.get(
                    "encoding"
                ),
            )

            write_options = {
                "presentational_hints":
                    presentational_hints,
                "optimize_images":
                    optimize_images,
            }

            if jpeg_quality is not None:

                try:

                    write_options[
                        "jpeg_quality"
                    ] = int(
                        jpeg_quality
                    )

                except (
                    TypeError,
                    ValueError,
                ):

                    pass

            if dpi is not None:

                try:

                    write_options[
                        "dpi"
                    ] = float(
                        dpi
                    )

                except (
                    TypeError,
                    ValueError,
                ):

                    pass

            html.write_pdf(
                temporary_pdf,
                **write_options,
            )

        except Exception as exc:

            logger.error(
                "WeasyPrint HTML -> PDF failed: %s",
                exc,
                exc_info=True,
            )

            raise RuntimeError(
                f"HTML to PDF conversion failed: {exc}"
            ) from exc

        # =====================================================
        # OUTPUT VALIDATION
        # =====================================================

        if not os.path.isfile(
            temporary_pdf
        ):

            raise RuntimeError(
                "WeasyPrint reported success, "
                "but the PDF was not created."
            )

        pdf_size = os.path.getsize(
            temporary_pdf
        )

        if pdf_size <= 0:

            raise RuntimeError(
                "WeasyPrint generated an empty PDF."
            )

        # =====================================================
        # PDF STRUCTURE VALIDATION
        # =====================================================

        pdf_document = None

        try:

            pdf_document = fitz.open(
                temporary_pdf
            )

            if pdf_document.needs_pass:

                raise RuntimeError(
                    "Generated PDF is unexpectedly "
                    "password protected."
                )

            page_count = len(
                pdf_document
            )

            if page_count <= 0:

                raise RuntimeError(
                    "Generated PDF contains no pages."
                )

            # -------------------------------------------------
            # Validate every page
            # -------------------------------------------------

            for page_index in range(
                page_count
            ):

                page = pdf_document[
                    page_index
                ]

                rect = page.rect

                if (
                    rect.width <= 0
                    or rect.height <= 0
                ):

                    raise RuntimeError(
                        f"Generated PDF page "
                        f"{page_index + 1} "
                        "has invalid dimensions."
                    )

        except RuntimeError:
            raise

        except Exception as exc:

            raise RuntimeError(
                "Generated PDF failed structural validation."
            ) from exc

        finally:

            if pdf_document is not None:

                try:
                    pdf_document.close()
                except Exception:
                    pass

        # =====================================================
        # ATOMIC FINAL PUBLISH
        # =====================================================

        temp_fd = None
        temp_final = None

        try:

            temp_fd, temp_final = (
                tempfile.mkstemp(
                    prefix=".html_to_pdf_",
                    suffix=".pdf",
                    dir=output_dir,
                )
            )

            os.close(
                temp_fd
            )

            temp_fd = None

            shutil.copy2(
                temporary_pdf,
                temp_final,
            )

            if os.path.getsize(
                temp_final
            ) <= 0:

                raise RuntimeError(
                    "Final PDF is empty."
                )

            try:

                os.chmod(
                    temp_final,
                    0o644,
                )

            except OSError:
                pass

            # Atomic replacement.
            os.replace(
                temp_final,
                output_path,
            )

            temp_final = None

        finally:

            if temp_fd is not None:

                try:
                    os.close(
                        temp_fd
                    )
                except OSError:
                    pass

            if (
                temp_final
                and os.path.exists(
                    temp_final
                )
            ):

                try:
                    os.remove(
                        temp_final
                    )

                except OSError:
                    pass

        # =====================================================
        # SUCCESS
        # =====================================================

        logger.info(
            "HTML -> PDF successful "
            "input=%s output=%s pages=%s size=%s",
            input_path,
            output_path,
            page_count,
            os.path.getsize(
                output_path,
            ),
        )

        return (
            output_path,
            output_filename,
        )

    finally:

        # =====================================================
        # ALWAYS CLEAN TEMP FILES
        # =====================================================

        shutil.rmtree(
            job_dir,
            ignore_errors=True,
        )


def image_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
    fmt: str = "jpg",
) -> Tuple[str, str]:
    """
    Production-grade Image -> PDF conversion.

    Supported:
        JPEG / JPG
        PNG
        WebP
        TIFF / multi-page TIFF
        HEIC / HEIF (with pillow-heif)

    Design goals:
        - Preserve image pixels whenever possible
        - Correct EXIF orientation
        - Preserve transparency by flattening onto white
        - Preserve multi-page images
        - Support configurable PDF page sizes
        - Support contain / cover / stretch
        - Avoid unnecessary upscaling
        - Protect against huge images
        - Validate generated PDF
        - Atomic final output
        - Clean resource handling
    """

    import os
    import re
    import tempfile

    import fitz
    from PIL import Image, ImageOps

    options = options or {}

    # =========================================================
    # LIMITS
    # =========================================================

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

    # =========================================================
    # INPUT VALIDATION
    # =========================================================

    if not input_path:
        raise ValueError(
            "Input image file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input image does not exist: {input_path}"
        )

    # =========================================================
    # FORMAT VALIDATION
    # =========================================================

    fmt = (
        fmt or
        os.path.splitext(input_path)[1]
        .lower()
        .lstrip(".")
    )

    fmt = fmt.lower().strip().lstrip(".")

    supported_formats = {
        "jpg",
        "jpeg",
        "png",
        "webp",
        "tif",
        "tiff",
        "heic",
        "heif",
    }

    if fmt not in supported_formats:
        raise ValueError(
            f"Unsupported image format: {fmt}"
        )

    # =========================================================
    # HEIC / HEIF
    # =========================================================

    if fmt in {
        "heic",
        "heif",
    }:

        try:
            import pillow_heif

            pillow_heif.register_heif_opener()

        except ImportError as exc:

            raise RuntimeError(
                "HEIC/HEIF support requires pillow-heif."
            ) from exc

    # =========================================================
    # OUTPUT
    # =========================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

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
        safe_base_name = "converted_image"

    output_filename = (
        f"{safe_base_name}.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # =========================================================
    # OPTIONS
    # =========================================================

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

    page_size = str(
        options.get(
            "page_size",
            "original",
        )
    ).lower().strip()

    orientation = str(
        options.get(
            "orientation",
            "auto",
        )
    ).lower().strip()

    fit = str(
        options.get(
            "fit",
            "contain",
        )
    ).lower().strip()

    if fit not in {
        "contain",
        "cover",
        "stretch",
    }:

        fit = "contain"

    if orientation not in {
        "auto",
        "portrait",
        "landscape",
    }:

        orientation = "auto"

    # Margin is in PDF points.
    try:

        margin = float(
            options.get(
                "margin",
                0,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        margin = 0.0

    margin = max(
        0.0,
        min(
            margin,
            200.0,
        ),
    )

    # =========================================================
    # PAGE SIZES
    # =========================================================

    PAGE_SIZES = {
        "a4": (
            595.2756,
            841.8898,
        ),
        "letter": (
            612.0,
            792.0,
        ),
        "legal": (
            612.0,
            1008.0,
        ),
    }

    # =========================================================
    # IMAGE NORMALIZATION
    # =========================================================

    def normalize_image(
        image: Image.Image,
    ) -> Image.Image:

        # -----------------------------------------------------
        # EXIF orientation
        # -----------------------------------------------------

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

        if width * height > MAX_PIXELS:

            raise ValueError(
                f"Image exceeds the maximum "
                f"supported pixel count "
                f"({MAX_PIXELS:,})."
            )

        # -----------------------------------------------------
        # RGB
        # -----------------------------------------------------

        if image.mode == "RGB":
            return image

        # -----------------------------------------------------
        # RGBA / LA
        # -----------------------------------------------------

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

        # -----------------------------------------------------
        # Palette
        # -----------------------------------------------------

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

        # -----------------------------------------------------
        # Other modes
        # -----------------------------------------------------

        return image.convert(
            "RGB"
        )

    # =========================================================
    # PAGE DIMENSIONS
    # =========================================================

    def get_page_size(
        width_px: int,
        height_px: int,
    ):

        if page_size in PAGE_SIZES:

            width_pt, height_pt = (
                PAGE_SIZES[
                    page_size
                ]
            )

            if orientation == "landscape":

                return (
                    max(
                        width_pt,
                        height_pt,
                    ),
                    min(
                        width_pt,
                        height_pt,
                    ),
                )

            if orientation == "portrait":

                return (
                    min(
                        width_pt,
                        height_pt,
                    ),
                    max(
                        width_pt,
                        height_pt,
                    ),
                )

            # AUTO

            if width_px >= height_px:

                return (
                    max(
                        width_pt,
                        height_pt,
                    ),
                    min(
                        width_pt,
                        height_pt,
                    ),
                )

            return (
                min(
                    width_pt,
                    height_pt,
                ),
                max(
                    width_pt,
                    height_pt,
                ),
            )

        # -----------------------------------------------------
        # ORIGINAL
        # -----------------------------------------------------

        width_pt = (
            width_px / dpi
        ) * 72.0

        height_pt = (
            height_px / dpi
        ) * 72.0

        if orientation == "landscape":

            if height_pt > width_pt:

                width_pt, height_pt = (
                    height_pt,
                    width_pt,
                )

        elif orientation == "portrait":

            if width_pt > height_pt:

                width_pt, height_pt = (
                    height_pt,
                    width_pt,
                )

        return (
            width_pt,
            height_pt,
        )

    # =========================================================
    # PREPARE IMAGE
    # =========================================================

    def prepare_image(
        image: Image.Image,
    ) -> Image.Image:

        image = normalize_image(
            image
        )

        # -----------------------------------------------------
        # Original page
        #
        # Don't resize unnecessarily.
        # -----------------------------------------------------

        if page_size == "original":

            return image

        page_width_pt, page_height_pt = (
            get_page_size(
                image.width,
                image.height,
            )
        )

        available_width = max(
            1.0,
            page_width_pt
            - margin * 2,
        )

        available_height = max(
            1.0,
            page_height_pt
            - margin * 2,
        )

        image_width_pt = (
            image.width / dpi
        ) * 72.0

        image_height_pt = (
            image.height / dpi
        ) * 72.0

        if (
            image_width_pt <= 0
            or image_height_pt <= 0
        ):

            raise ValueError(
                "Invalid image dimensions."
            )

        # -----------------------------------------------------
        # Stretch
        # -----------------------------------------------------

        if fit == "stretch":

            target_width = max(
                1,
                round(
                    available_width
                    * dpi
                    / 72.0
                ),
            )

            target_height = max(
                1,
                round(
                    available_height
                    * dpi
                    / 72.0
                ),
            )

            return image.resize(
                (
                    target_width,
                    target_height,
                ),
                Image.Resampling.LANCZOS,
            )

        # -----------------------------------------------------
        # Contain
        # -----------------------------------------------------

        if fit == "contain":

            scale = min(
                available_width
                / image_width_pt,

                available_height
                / image_height_pt,
            )

        # -----------------------------------------------------
        # Cover
        # -----------------------------------------------------

        else:

            scale = max(
                available_width
                / image_width_pt,

                available_height
                / image_height_pt,
            )

        target_width = max(
            1,
            round(
                image.width
                * scale
            ),
        )

        target_height = max(
            1,
            round(
                image.height
                * scale
            ),
        )

        # -----------------------------------------------------
        # Don't upscale unnecessarily.
        #
        # A small image should not suddenly become a giant
        # raster simply because the PDF page is large.
        # -----------------------------------------------------

        if scale > 1:

            target_width = image.width
            target_height = image.height

        if (
            target_width == image.width
            and target_height == image.height
        ):

            return image

        return image.resize(
            (
                target_width,
                target_height,
            ),
            Image.Resampling.LANCZOS,
        )

    # =========================================================
    # VERIFY INPUT
    # =========================================================

    verifier = None

    try:

        verifier = Image.open(
            input_path
        )

        verifier.verify()

    except Exception as exc:

        raise ValueError(
            f"Invalid or corrupted image: {exc}"
        ) from exc

    finally:

        if verifier is not None:

            try:
                verifier.close()
            except Exception:
                pass

    # =========================================================
    # OPEN SOURCE
    # =========================================================

    source = Image.open(
        input_path
    )

    frames = []

    try:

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
                f"Image contains {frame_count} "
                f"frames. Maximum supported is "
                f"{MAX_FRAMES}."
            )

        # -----------------------------------------------------
        # Extract frames
        # -----------------------------------------------------

        for frame_index in range(
            frame_count
        ):

            source.seek(
                frame_index
            )

            frame = source.copy()

            try:

                prepared = (
                    prepare_image(
                        frame
                    )
                )

                # prepare_image may return the original
                # frame or a new image.
                if prepared is not frame:

                    frame.close()

                frames.append(
                    prepared
                )

            except Exception:

                frame.close()
                raise

        if not frames:

            raise ValueError(
                "No valid image frames found."
            )

        # =====================================================
        # TEMPORARY PDF
        # =====================================================

        fd, temp_path = tempfile.mkstemp(
            prefix=".image_to_pdf_",
            suffix=".pdf",
            dir=output_dir,
        )

        os.close(
            fd
        )

        try:

            first = frames[0]

            first.save(
                temp_path,
                format="PDF",
                save_all=True,
                append_images=frames[1:],
                resolution=dpi,
            )

            # -------------------------------------------------
            # Basic file validation
            # -------------------------------------------------

            if not os.path.isfile(
                temp_path
            ):

                raise RuntimeError(
                    "PDF was not generated."
                )

            if os.path.getsize(
                temp_path
            ) <= 0:

                raise RuntimeError(
                    "Generated PDF is empty."
                )

            # -------------------------------------------------
            # PDF signature
            # -------------------------------------------------

            with open(
                temp_path,
                "rb",
            ) as file:

                if file.read(5) != b"%PDF-":

                    raise RuntimeError(
                        "Generated file is not a valid PDF."
                    )

            # =================================================
            # REAL PDF VALIDATION
            # =================================================

            pdf = None

            try:

                pdf = fitz.open(
                    temp_path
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
                        "Generated PDF page count "
                        "does not match input frame count."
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

            # =================================================
            # ATOMIC PUBLISH
            # =================================================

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

        for frame in frames:

            try:
                frame.close()
            except Exception:
                pass

        try:
            source.close()
        except Exception:
            pass

    return (
        output_path,
        output_filename,
    )

def _libreoffice_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
) -> Tuple[str, str]:
    """
    Production-grade Office/OpenDocument -> PDF conversion.

    Rendering engine:
        LibreOffice

    Designed for:
        Django
        Celery
        Concurrent conversion jobs
        Internet-facing upload services

    Features:
        - Headless LibreOffice
        - Isolated LO profile per job
        - Isolated conversion directory
        - No shell execution
        - Timeout handling
        - Process-tree cleanup
        - Safe filename handling
        - Output validation
        - PDF structural validation
        - Atomic final publish
        - Cleanup on success/failure
    """

    import logging
    import os
    import re
    import shutil
    import signal
    import subprocess
    import tempfile
    import uuid

    import fitz

    logger = logging.getLogger(__name__)

    options = options or {}

    # ================================================================
    # INPUT VALIDATION
    # ================================================================

    if not input_path:
        raise ValueError(
            "Input file path is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input file does not exist: {input_path}"
        )

    # ================================================================
    # SUPPORTED FORMATS
    # ================================================================

    supported_extensions = {
        ".doc",
        ".docx",
        ".docm",
        ".dot",
        ".dotx",
        ".dotm",

        ".xls",
        ".xlsx",
        ".xlsm",
        ".xlt",
        ".xltx",
        ".xltm",

        ".ppt",
        ".pptx",
        ".pptm",
        ".pps",
        ".ppsx",
        ".pot",
        ".potx",

        ".odt",
        ".ott",
        ".ods",
        ".ots",
        ".odp",
        ".otp",

        ".rtf",
        ".txt",
        ".csv",
    }

    input_extension = (
        os.path.splitext(
            input_path
        )[1]
        .lower()
    )

    if input_extension not in supported_extensions:

        raise ValueError(
            "Unsupported Office/OpenDocument format: "
            f"{input_extension or 'unknown'}"
        )

    # ================================================================
    # OUTPUT DIRECTORY
    # ================================================================

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # ================================================================
    # SAFE OUTPUT NAME
    # ================================================================

    original_base = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    safe_base_name = re.sub(
        r"[^A-Za-z0-9._ -]+",
        "_",
        original_base,
    ).strip(
        "._ "
    )

    if not safe_base_name:
        safe_base_name = "converted_document"

    output_filename = (
        f"{safe_base_name}.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # ================================================================
    # TIMEOUT
    # ================================================================

    try:

        timeout = int(
            options.get(
                "timeout",
                300,
            )
        )

    except (
        TypeError,
        ValueError,
    ):

        timeout = 300

    timeout = max(
        30,
        min(
            timeout,
            1800,
        ),
    )

    # ================================================================
    # LOCATE LIBREOFFICE
    # ================================================================

    soffice_candidates = [
        "soffice",
        "libreoffice",
        "/usr/bin/soffice",
        "/usr/local/bin/soffice",
        "/usr/bin/libreoffice",
        "/usr/local/bin/libreoffice",
    ]

    soffice_path = None

    for candidate in soffice_candidates:

        if os.path.isabs(candidate):

            if os.path.isfile(candidate):

                soffice_path = candidate
                break

        else:

            resolved = shutil.which(
                candidate
            )

            if resolved:

                soffice_path = resolved
                break

    if not soffice_path:

        raise RuntimeError(
            "LibreOffice is not installed or "
            "soffice/libreoffice is unavailable."
        )

    # ================================================================
    # JOB ID
    # ================================================================

    job_id = uuid.uuid4().hex

    # ================================================================
    # ISOLATED JOB DIRECTORY
    #
    # Never let LibreOffice write directly into the shared
    # Django/Celery output directory.
    # ================================================================

    job_dir = tempfile.mkdtemp(
        prefix=f"lo-job-{job_id}-",
    )

    conversion_dir = os.path.join(
        job_dir,
        "output",
    )

    profile_dir = os.path.join(
        job_dir,
        "profile",
    )

    os.makedirs(
        conversion_dir,
        exist_ok=True,
    )

    os.makedirs(
        profile_dir,
        exist_ok=True,
    )

    # ================================================================
    # FILE URI FOR LIBREOFFICE PROFILE
    # ================================================================

    profile_uri = (
        "file:///"
        + profile_dir
        .replace(
            os.sep,
            "/",
        )
        .lstrip("/")
    )

    # ================================================================
    # EXPECTED TEMP PDF
    # ================================================================

    expected_pdf = os.path.join(
        conversion_dir,
        f"{original_base}.pdf",
    )

    # ================================================================
    # COMMAND
    # ================================================================

    cmd = [
        soffice_path,

        "--headless",
        "--nologo",
        "--nodefault",
        "--nofirststartwizard",
        "--norestore",
        "--nolockcheck",

        f"-env:UserInstallation={profile_uri}",

        "--convert-to",
        "pdf",

        "--outdir",
        conversion_dir,

        input_path,
    ]

    logger.info(
        "Starting LibreOffice conversion "
        "job=%s input=%s format=%s",
        job_id,
        input_path,
        input_extension,
    )

    process = None

    try:

        # ============================================================
        # RUN LIBREOFFICE
        # ============================================================

        process = subprocess.Popen(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,

            # Prevent inherited file descriptors.
            close_fds=True,

            # Create process group on POSIX so timeout cleanup
            # can terminate LibreOffice children as well.
            start_new_session=True,
        )

        try:

            stdout, stderr = (
                process.communicate(
                    timeout=timeout,
                )
            )

        except subprocess.TimeoutExpired as exc:

            logger.error(
                "LibreOffice timeout "
                "job=%s timeout=%ss",
                job_id,
                timeout,
            )

            # --------------------------------------------------------
            # Kill entire LibreOffice process group.
            # --------------------------------------------------------

            try:

                os.killpg(
                    process.pid,
                    signal.SIGKILL,
                )

            except (
                ProcessLookupError,
                OSError,
            ):

                try:
                    process.kill()
                except OSError:
                    pass

            # Reap process.
            try:
                process.communicate(
                    timeout=10,
                )
            except Exception:
                pass

            raise RuntimeError(
                f"LibreOffice conversion timed out "
                f"after {timeout} seconds."
            ) from exc

        stdout = (
            stdout.strip()
            if stdout
            else ""
        )

        stderr = (
            stderr.strip()
            if stderr
            else ""
        )

        # ============================================================
        # PROCESS RESULT
        # ============================================================

        if process.returncode != 0:

            details = (
                stderr
                or stdout
                or "Unknown LibreOffice error."
            )

            logger.error(
                "LibreOffice failed "
                "job=%s returncode=%s error=%s",
                job_id,
                process.returncode,
                details,
            )

            raise RuntimeError(
                "LibreOffice conversion failed: "
                f"{details}"
            )

        # ============================================================
        # NEVER SEARCH SHARED OUTPUT DIRECTORY
        #
        # We only inspect our isolated conversion directory.
        # ============================================================

        generated_pdf = None

        if os.path.isfile(
            expected_pdf
        ):

            generated_pdf = (
                expected_pdf
            )

        else:

            # LibreOffice can normalize unusual filenames.
            # Search ONLY inside this job's private directory.

            pdf_candidates = []

            for filename in os.listdir(
                conversion_dir
            ):

                if not filename.lower().endswith(
                    ".pdf"
                ):
                    continue

                candidate = os.path.join(
                    conversion_dir,
                    filename,
                )

                if os.path.isfile(
                    candidate
                ):

                    pdf_candidates.append(
                        candidate
                    )

            if len(pdf_candidates) == 1:

                generated_pdf = (
                    pdf_candidates[0]
                )

            elif len(pdf_candidates) > 1:

                raise RuntimeError(
                    "LibreOffice generated multiple "
                    "PDF files unexpectedly."
                )

        # ============================================================
        # OUTPUT EXISTENCE
        # ============================================================

        if not generated_pdf:

            details = (
                stderr
                or stdout
                or ""
            )

            raise RuntimeError(
                "LibreOffice completed but did not "
                "produce a PDF."
                + (
                    f" Details: {details}"
                    if details
                    else ""
                )
            )

        # ============================================================
        # SIZE VALIDATION
        # ============================================================

        generated_size = os.path.getsize(
            generated_pdf
        )

        if generated_size <= 0:

            raise RuntimeError(
                "LibreOffice generated an empty PDF."
            )

        # ============================================================
        # PDF SIGNATURE
        # ============================================================

        with open(
            generated_pdf,
            "rb",
        ) as pdf_file:

            header = pdf_file.read(
                5
            )

        if header != b"%PDF-":

            raise RuntimeError(
                "LibreOffice produced a file "
                "that is not a valid PDF."
            )

        # ============================================================
        # REAL PDF VALIDATION
        # ============================================================

        pdf = None

        try:

            pdf = fitz.open(
                generated_pdf
            )

            if pdf.needs_pass:

                raise RuntimeError(
                    "Generated PDF is unexpectedly "
                    "password protected."
                )

            page_count = len(
                pdf
            )

            if page_count <= 0:

                raise RuntimeError(
                    "Generated PDF contains no pages."
                )

            # --------------------------------------------------------
            # Validate every page.
            # --------------------------------------------------------

            for page_number in range(
                page_count
            ):

                page = pdf[
                    page_number
                ]

                rect = page.rect

                if (
                    rect.width <= 0
                    or rect.height <= 0
                ):

                    raise RuntimeError(
                        f"Generated PDF page "
                        f"{page_number + 1} "
                        "has invalid dimensions."
                    )

        except RuntimeError:

            raise

        except Exception as exc:

            raise RuntimeError(
                "Generated PDF failed structural validation."
            ) from exc

        finally:

            if pdf is not None:

                pdf.close()

        # ============================================================
        # ATOMIC FINAL PUBLISH
        # ============================================================

        fd, temporary_final = tempfile.mkstemp(
            prefix=".office_to_pdf_",
            suffix=".pdf",
            dir=output_dir,
        )

        os.close(
            fd
        )

        try:

            shutil.copy2(
                generated_pdf,
                temporary_final,
            )

            # Validate copied file too.
            if os.path.getsize(
                temporary_final
            ) <= 0:

                raise RuntimeError(
                    "Temporary final PDF is empty."
                )

            os.chmod(
                temporary_final,
                0o644,
            )

            os.replace(
                temporary_final,
                output_path,
            )

            temporary_final = None

        finally:

            if (
                temporary_final
                and os.path.exists(
                    temporary_final
                )
            ):

                try:
                    os.remove(
                        temporary_final
                    )
                except OSError:
                    pass

        # ============================================================
        # FINAL VALIDATION
        # ============================================================

        if not os.path.isfile(
            output_path
        ):

            raise RuntimeError(
                "Final PDF output is missing."
            )

        final_size = os.path.getsize(
            output_path
        )

        if final_size <= 0:

            raise RuntimeError(
                "Final PDF output is empty."
            )

        logger.info(
            "LibreOffice conversion successful "
            "job=%s pages=%s size=%s",
            job_id,
            page_count,
            final_size,
        )

        return (
            output_path,
            output_filename,
        )

    except OSError as exc:

        logger.error(
            "LibreOffice execution error "
            "job=%s error=%s",
            job_id,
            exc,
            exc_info=True,
        )

        raise RuntimeError(
            "Unable to execute LibreOffice."
        ) from exc

    finally:

        # ============================================================
        # CLEAN EVERYTHING
        # ============================================================

        if process is not None:

            try:

                if process.poll() is None:

                    process.kill()

                    process.wait(
                        timeout=10
                    )

            except Exception:

                pass

        shutil.rmtree(
            job_dir,
            ignore_errors=True,
        )