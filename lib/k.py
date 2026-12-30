def sign_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Add a visible signature appearance to a PDF.

    IMPORTANT:
        This creates a visible signature appearance/form field.
        It does NOT create a cryptographic digital signature.

    Supported:
        - Signature text
        - Optional signature image
        - Page selection
        - Position and size
        - Reason
        - Location
        - Password-protected PDFs
        - Output validation
        - Atomic file creation
    """

    import os
    import re
    import tempfile

    import fitz

    # ---------------------------------------------------------
    # Validate input
    # ---------------------------------------------------------

    if not input_path:
        raise ValueError(
            "Input PDF is required."
        )

    if not os.path.isfile(input_path):
        raise ValueError(
            "Input PDF does not exist."
        )

    if os.path.getsize(input_path) <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    if not output_dir:
        raise ValueError(
            "Output directory is required."
        )

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # ---------------------------------------------------------
    # Filename
    # ---------------------------------------------------------

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    base_name = re.sub(
        r"[^A-Za-z0-9._-]+",
        "_",
        base_name,
    ).strip("._-")

    if not base_name:
        base_name = "document"

    output_filename = (
        f"{base_name}_signed.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # ---------------------------------------------------------
    # Options
    # ---------------------------------------------------------

    page_number = int(
        options.get(
            "page",
            1,
        )
    )

    if page_number < 1:
        raise ValueError(
            "Page number must be at least 1."
        )

    x = float(
        options.get(
            "position_x",
            100,
        )
    )

    y = float(
        options.get(
            "position_y",
            100,
        )
    )

    width = float(
        options.get(
            "width",
            200,
        )
    )

    height = float(
        options.get(
            "height",
            80,
        )
    )

    if width <= 0 or height <= 0:
        raise ValueError(
            "Signature width and height must be greater than zero."
        )

    reason = str(
        options.get(
            "reason",
            "",
        )
        or ""
    ).strip()

    location = str(
        options.get(
            "location",
            "",
        )
        or ""
    ).strip()

    signature_text = str(
        options.get(
            "signature_text",
            "Digitally signed",
        )
        or "Digitally signed"
    ).strip()

    signature_image_path = str(
        options.get(
            "signature_image_path",
            "",
        )
        or ""
    ).strip()

    # ---------------------------------------------------------
    # Validate signature image
    # ---------------------------------------------------------

    if signature_image_path:

        if not os.path.isfile(
            signature_image_path
        ):
            raise ValueError(
                "Signature image does not exist."
            )

        if os.path.getsize(
            signature_image_path
        ) <= 0:
            raise ValueError(
                "Signature image is empty."
            )

    # ---------------------------------------------------------
    # Open PDF
    # ---------------------------------------------------------

    doc = None
    temp_path = None

    try:

        try:

            doc = fitz.open(
                input_path
            )

        except Exception as exc:

            raise ValueError(
                f"Unable to open PDF: {exc}"
            ) from exc

        # -----------------------------------------------------
        # Validate PDF
        # -----------------------------------------------------

        if doc.is_closed:
            raise RuntimeError(
                "Unable to open PDF."
            )

        total_pages = len(doc)

        if total_pages == 0:
            raise ValueError(
                "The PDF contains no pages."
            )

        if page_number > total_pages:
            raise ValueError(
                f"Page {page_number} does not exist. "
                f"The PDF contains {total_pages} pages."
            )

        # -----------------------------------------------------
        # Password-protected PDF
        # -----------------------------------------------------

        if doc.needs_pass:

            if not password:
                raise ValueError(
                    "PDF is password protected."
                )

            authenticated = doc.authenticate(
                password
            )

            if not authenticated:
                raise ValueError(
                    "Incorrect PDF password."
                )

        elif password:

            # Don't fail simply because a password
            # was supplied for an unprotected PDF.
            logger.debug(
                "Password supplied for an unprotected PDF."
            )

        # -----------------------------------------------------
        # Get page
        # -----------------------------------------------------

        page = doc[
            page_number - 1
        ]

        page_rect = page.rect

        # -----------------------------------------------------
        # Validate coordinates
        # -----------------------------------------------------

        rect = fitz.Rect(
            x,
            y,
            x + width,
            y + height,
        )

        if not rect.is_valid:
            raise ValueError(
                "Invalid signature rectangle."
            )

        if rect.width <= 0 or rect.height <= 0:
            raise ValueError(
                "Signature area must have positive dimensions."
            )

        # Don't silently place a signature outside the page.
        if (
            rect.x0 < page_rect.x0
            or rect.y0 < page_rect.y0
            or rect.x1 > page_rect.x1
            or rect.y1 > page_rect.y1
        ):
            raise ValueError(
                "Signature area is outside the selected page."
            )

        # -----------------------------------------------------
        # Build visible signature appearance
        # -----------------------------------------------------

        # Background / border
        shape = page.new_shape()

        shape.draw_rect(
            rect
        )

        shape.finish(
            fill=(1, 1, 1),
            color=(0.35, 0.35, 0.35),
            width=0.8,
        )

        shape.commit()

        # -----------------------------------------------------
        # Signature image
        # -----------------------------------------------------

        if signature_image_path:

            try:

                page.insert_image(
                    rect,
                    filename=signature_image_path,
                    keep_proportion=True,
                    overlay=True,
                )

            except Exception as exc:

                raise ValueError(
                    f"Unable to insert signature image: {exc}"
                ) from exc

        # -----------------------------------------------------
        # Signature text
        # -----------------------------------------------------

        text_parts = []

        if signature_text:
            text_parts.append(
                signature_text
            )

        if reason:
            text_parts.append(
                f"Reason: {reason}"
            )

        if location:
            text_parts.append(
                f"Location: {location}"
            )

        info_text = "\n".join(
            text_parts
        )

        # Only add text if an image isn't intended
        # to occupy the entire signature box.
        if info_text:

            text_rect = fitz.Rect(
                rect.x0 + 6,
                rect.y0 + 6,
                rect.x1 - 6,
                rect.y1 - 6,
            )

            page.insert_textbox(
                text_rect,
                info_text,
                fontsize=min(
                    10,
                    max(
                        6,
                        height / 8,
                    ),
                ),
                fontname="helv",
                color=(0, 0, 0),
                align=0,
                overlay=True,
            )

        # -----------------------------------------------------
        # Temporary output
        # -----------------------------------------------------

        fd, temp_path = tempfile.mkstemp(
            prefix=".pdf-sign-",
            suffix=".pdf",
            dir=output_dir,
        )

        os.close(fd)

        # -----------------------------------------------------
        # Save
        # -----------------------------------------------------

        try:

            doc.save(
                temp_path,
                garbage=3,
                deflate=True,
                clean=True,
            )

        except Exception as exc:

            raise RuntimeError(
                f"Failed to save signed PDF: {exc}"
            ) from exc

        finally:

            doc.close()
            doc = None

        # -----------------------------------------------------
        # Validate generated PDF
        # -----------------------------------------------------

        if not os.path.isfile(
            temp_path
        ):

            raise RuntimeError(
                "Signed PDF was not created."
            )

        if os.path.getsize(
            temp_path
        ) <= 0:

            raise RuntimeError(
                "Generated signed PDF is empty."
            )

        try:

            validation_doc = fitz.open(
                temp_path
            )

            if len(
                validation_doc
            ) != total_pages:

                validation_doc.close()

                raise RuntimeError(
                    "Page count changed while adding signature."
                )

            validation_doc.close()

        except RuntimeError:
            raise

        except Exception as exc:

            raise RuntimeError(
                f"Generated PDF failed validation: {exc}"
            ) from exc

        # -----------------------------------------------------
        # Atomic publish
        # -----------------------------------------------------

        os.replace(
            temp_path,
            output_path,
        )

        temp_path = None

        logger.info(
            "Visible PDF signature added: "
            "file=%s page=%d pages=%d",
            output_filename,
            page_number,
            total_pages,
        )

        return (
            output_path,
            output_filename,
        )

    finally:

        if doc is not None:

            try:
                doc.close()
            except Exception:
                pass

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

def esign_pdf(
    input_path: str,
    output_dir: str,
    signature_image_path: str,
    options: Dict,
) -> Tuple[str, str]:
    """
    Add a visible electronic signature image to a PDF.

    NOTE:
        This is an image-based electronic signature.
        It is NOT a cryptographic digital signature.

    Supports:
        - Signature image
        - Page selection
        - Position and size
        - Aspect-ratio preservation
        - Optional border
        - Optional opacity
        - Output validation
        - Atomic file creation
        - Safe cleanup
    """

    import os
    import re
    import tempfile

    import fitz
    from PIL import Image

    # ---------------------------------------------------------
    # Validate input PDF
    # ---------------------------------------------------------

    if not input_path:
        raise ValueError(
            "Input PDF is required."
        )

    if not os.path.isfile(input_path):
        raise ValueError(
            "Input PDF does not exist."
        )

    if os.path.getsize(input_path) <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # ---------------------------------------------------------
    # Validate output directory
    # ---------------------------------------------------------

    if not output_dir:
        raise ValueError(
            "Output directory is required."
        )

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # ---------------------------------------------------------
    # Validate signature image
    # ---------------------------------------------------------

    if not signature_image_path:
        raise ValueError(
            "Signature image is required."
        )

    if not os.path.isfile(
        signature_image_path
    ):
        raise ValueError(
            "Signature image does not exist."
        )

    if os.path.getsize(
        signature_image_path
    ) <= 0:
        raise ValueError(
            "Signature image is empty."
        )

    # Verify that the image can actually be opened.
    try:

        with Image.open(
            signature_image_path
        ) as signature_image:

            signature_image.verify()

    except Exception as exc:

        raise ValueError(
            "The signature file is not a valid image."
        ) from exc

    # ---------------------------------------------------------
    # Filename
    # ---------------------------------------------------------

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    base_name = re.sub(
        r"[^A-Za-z0-9._-]+",
        "_",
        base_name,
    ).strip("._-")

    if not base_name:
        base_name = "document"

    output_filename = (
        f"{base_name}_esigned.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # ---------------------------------------------------------
    # Options
    # ---------------------------------------------------------

    page_number = int(
        options.get(
            "page",
            1,
        )
    )

    if page_number < 1:
        raise ValueError(
            "Page number must be at least 1."
        )

    x = float(
        options.get(
            "position_x",
            100,
        )
    )

    y = float(
        options.get(
            "position_y",
            100,
        )
    )

    width = float(
        options.get(
            "width",
            200,
        )
    )

    height = float(
        options.get(
            "height",
            80,
        )
    )

    if width <= 0:
        raise ValueError(
            "Signature width must be greater than zero."
        )

    if height <= 0:
        raise ValueError(
            "Signature height must be greater than zero."
        )

    maintain_aspect = bool(
        options.get(
            "maintain_aspect",
            True,
        )
    )

    show_border = bool(
        options.get(
            "show_border",
            False,
        )
    )

    # ---------------------------------------------------------
    # Open PDF
    # ---------------------------------------------------------

    doc = None
    temp_path = None

    try:

        try:

            doc = fitz.open(
                input_path
            )

        except Exception as exc:

            raise ValueError(
                f"Unable to open PDF: {exc}"
            ) from exc

        total_pages = len(doc)

        if total_pages == 0:
            raise ValueError(
                "The PDF contains no pages."
            )

        if page_number > total_pages:

            raise ValueError(
                f"Page {page_number} does not exist. "
                f"The PDF contains {total_pages} pages."
            )

        # -----------------------------------------------------
        # Select page
        # -----------------------------------------------------

        page = doc[
            page_number - 1
        ]

        page_rect = page.rect

        # -----------------------------------------------------
        # Signature rectangle
        # -----------------------------------------------------

        rect = fitz.Rect(
            x,
            y,
            x + width,
            y + height,
        )

        if not rect.is_valid:
            raise ValueError(
                "Invalid signature position or dimensions."
            )

        if (
            rect.x0 < page_rect.x0
            or rect.y0 < page_rect.y0
            or rect.x1 > page_rect.x1
            or rect.y1 > page_rect.y1
        ):

            raise ValueError(
                "Signature area is outside the selected page."
            )

        # -----------------------------------------------------
        # Preserve aspect ratio if requested
        # -----------------------------------------------------

        if maintain_aspect:

            with Image.open(
                signature_image_path
            ) as signature_image:

                image_width, image_height = (
                    signature_image.size
                )

            if (
                image_width <= 0
                or image_height <= 0
            ):

                raise ValueError(
                    "Signature image has invalid dimensions."
                )

            image_ratio = (
                image_width
                / image_height
            )

            box_ratio = (
                rect.width
                / rect.height
            )

            if image_ratio > box_ratio:

                # Image is wider.
                new_width = rect.width
                new_height = (
                    new_width
                    / image_ratio
                )

            else:

                # Image is taller.
                new_height = rect.height
                new_width = (
                    new_height
                    * image_ratio
                )

            offset_x = (
                rect.width
                - new_width
            ) / 2

            offset_y = (
                rect.height
                - new_height
            ) / 2

            image_rect = fitz.Rect(
                rect.x0 + offset_x,
                rect.y0 + offset_y,
                rect.x0 + offset_x + new_width,
                rect.y0 + offset_y + new_height,
            )

        else:

            image_rect = rect

        # -----------------------------------------------------
        # Optional signature border
        # -----------------------------------------------------

        if show_border:

            shape = page.new_shape()

            shape.draw_rect(
                rect
            )

            shape.finish(
                color=(0.45, 0.45, 0.45),
                width=0.8,
                fill=None,
            )

            shape.commit()

        # -----------------------------------------------------
        # Insert signature image
        # -----------------------------------------------------

        try:

            page.insert_image(
                image_rect,
                filename=signature_image_path,
                keep_proportion=maintain_aspect,
                overlay=True,
            )

        except Exception as exc:

            raise RuntimeError(
                f"Unable to place signature image: {exc}"
            ) from exc

        # -----------------------------------------------------
        # Temporary output
        # -----------------------------------------------------

        fd, temp_path = tempfile.mkstemp(
            prefix=".pdf-esign-",
            suffix=".pdf",
            dir=output_dir,
        )

        os.close(fd)

        # -----------------------------------------------------
        # Save
        # -----------------------------------------------------

        try:

            doc.save(
                temp_path,
                garbage=3,
                deflate=True,
                clean=True,
            )

        except Exception as exc:

            raise RuntimeError(
                f"Failed to save e-signed PDF: {exc}"
            ) from exc

        finally:

            doc.close()
            doc = None

        # -----------------------------------------------------
        # Validate output
        # -----------------------------------------------------

        if not os.path.isfile(
            temp_path
        ):

            raise RuntimeError(
                "E-signed PDF was not created."
            )

        output_size = os.path.getsize(
            temp_path
        )

        if output_size <= 0:

            raise RuntimeError(
                "Generated e-signed PDF is empty."
            )

        try:

            validation_doc = fitz.open(
                temp_path
            )

            if len(
                validation_doc
            ) != total_pages:

                validation_doc.close()

                raise RuntimeError(
                    "Page count changed while adding "
                    "the electronic signature."
                )

            validation_doc.close()

        except RuntimeError:
            raise

        except Exception as exc:

            raise RuntimeError(
                f"Generated PDF failed validation: {exc}"
            ) from exc

        # -----------------------------------------------------
        # Atomic publish
        # -----------------------------------------------------

        os.replace(
            temp_path,
            output_path,
        )

        temp_path = None

        logger.info(
            "Electronic signature added successfully: "
            "file=%s page=%d pages=%d size=%d bytes",
            output_filename,
            page_number,
            total_pages,
            output_size,
        )

        return (
            output_path,
            output_filename,
        )

    finally:

        if doc is not None:

            try:
                doc.close()
            except Exception:
                pass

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


def certificate_sign_pdf(
    input_path: str,
    output_dir: str,
    cert_path: str,
    key_path: str,
    key_password: str,
    options: Dict,
) -> Tuple[str, str]:
    """
    Cryptographically sign a PDF using an X.509 certificate.

    IMPORTANT:
        This function performs a real certificate-based PDF signature.
        It must NOT fall back to creating an unsigned signature widget.

    Required:
        - input_path
        - cert_path
        - key_path
        - private-key password when applicable

    Optional:
        - reason
        - location
        - page
        - position_x
        - position_y
        - width
        - height
        - signature_text

    Returns:
        (output_path, output_filename)
    """

    import os
    import tempfile
    import re

    # ---------------------------------------------------------
    # Dependency validation
    # ---------------------------------------------------------

    try:
        from endesive import pdf
    except ImportError as exc:
        raise RuntimeError(
            "Certificate signing is unavailable because "
            "the 'endesive' package is not installed."
        ) from exc

    try:
        from cryptography import x509
        from cryptography.hazmat.primitives import hashes
        from cryptography.hazmat.primitives import serialization
    except ImportError as exc:
        raise RuntimeError(
            "Certificate signing requires the 'cryptography' package."
        ) from exc

    # ---------------------------------------------------------
    # Validate input PDF
    # ---------------------------------------------------------

    if not input_path:
        raise ValueError(
            "Input PDF is required."
        )

    if not os.path.isfile(input_path):
        raise ValueError(
            "Input PDF does not exist."
        )

    if os.path.getsize(input_path) <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # ---------------------------------------------------------
    # Validate certificate
    # ---------------------------------------------------------

    if not cert_path:
        raise ValueError(
            "Certificate file is required."
        )

    if not os.path.isfile(cert_path):
        raise ValueError(
            "Certificate file does not exist."
        )

    if os.path.getsize(cert_path) <= 0:
        raise ValueError(
            "Certificate file is empty."
        )

    # ---------------------------------------------------------
    # Validate private key
    # ---------------------------------------------------------

    if not key_path:
        raise ValueError(
            "Private key file is required."
        )

    if not os.path.isfile(key_path):
        raise ValueError(
            "Private key file does not exist."
        )

    if os.path.getsize(key_path) <= 0:
        raise ValueError(
            "Private key file is empty."
        )

    # ---------------------------------------------------------
    # Validate output directory
    # ---------------------------------------------------------

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # ---------------------------------------------------------
    # Safe base filename
    # ---------------------------------------------------------

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    base_name = re.sub(
        r"[^A-Za-z0-9._-]+",
        "_",
        base_name,
    ).strip("._-")

    if not base_name:
        base_name = "document"

    output_filename = (
        f"{base_name}_cert_signed.pdf"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # ---------------------------------------------------------
    # Options
    # ---------------------------------------------------------

    try:
        page_number = int(
            options.get("page", 1)
        )
    except (TypeError, ValueError) as exc:
        raise ValueError(
            "Page number must be a valid integer."
        ) from exc

    if page_number < 1:
        raise ValueError(
            "Page number must be at least 1."
        )

    reason = str(
        options.get("reason", "") or ""
    ).strip()

    location = str(
        options.get("location", "") or ""
    ).strip()

    signature_text = str(
        options.get(
            "signature_text",
            "Digitally signed",
        )
        or "Digitally signed"
    ).strip()

    try:
        x = float(
            options.get(
                "position_x",
                100,
            )
        )

        y = float(
            options.get(
                "position_y",
                100,
            )
        )

        width = float(
            options.get(
                "width",
                200,
            )
        )

        height = float(
            options.get(
                "height",
                80,
            )
        )

    except (TypeError, ValueError) as exc:

        raise ValueError(
            "Signature position and dimensions must be numeric."
        ) from exc

    if width <= 0:
        raise ValueError(
            "Signature width must be greater than zero."
        )

    if height <= 0:
        raise ValueError(
            "Signature height must be greater than zero."
        )

    # ---------------------------------------------------------
    # Read certificate
    # ---------------------------------------------------------

    try:

        with open(
            cert_path,
            "rb",
        ) as cert_file:

            cert_data = cert_file.read()

    except OSError as exc:

        raise RuntimeError(
            f"Unable to read certificate: {exc}"
        ) from exc

    # ---------------------------------------------------------
    # Read private key
    # ---------------------------------------------------------

    try:

        with open(
            key_path,
            "rb",
        ) as key_file:

            key_data = key_file.read()

    except OSError as exc:

        raise RuntimeError(
            f"Unable to read private key: {exc}"
        ) from exc

    # ---------------------------------------------------------
    # Validate certificate
    # ---------------------------------------------------------

    try:

        if b"-----BEGIN CERTIFICATE-----" in cert_data:

            certificate = (
                x509.load_pem_x509_certificate(
                    cert_data
                )
            )

        else:

            certificate = (
                x509.load_der_x509_certificate(
                    cert_data
                )
            )

    except Exception as exc:

        raise ValueError(
            "The certificate is invalid or unsupported."
        ) from exc

    # ---------------------------------------------------------
    # Validate private key
    # ---------------------------------------------------------

    try:

        private_key = (
            serialization.load_pem_private_key(
                key_data,
                password=(
                    key_password.encode("utf-8")
                    if key_password
                    else None
                ),
            )
        )

    except ValueError as exc:

        raise ValueError(
            "Unable to unlock the private key. "
            "The password may be incorrect."
        ) from exc

    except Exception as exc:

        raise ValueError(
            "The private key is invalid or unsupported."
        ) from exc

    # ---------------------------------------------------------
    # Validate certificate/private-key match
    # ---------------------------------------------------------

    try:

        certificate_public_key = (
            certificate.public_key()
        )

        private_public_key = (
            private_key.public_key()
        )

        certificate_public_key.public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )

        private_public_key.public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )

        if (
            certificate_public_key.public_numbers()
            != private_public_key.public_numbers()
        ):

            raise ValueError(
                "The certificate does not match the private key."
            )

    except AttributeError:

        # Some key types do not expose public_numbers().
        # Compare serialized SubjectPublicKeyInfo instead.

        cert_public = (
            certificate.public_key().public_bytes(
                serialization.Encoding.DER,
                serialization.PublicFormat.SubjectPublicKeyInfo,
            )
        )

        key_public = (
            private_key.public_key().public_bytes(
                serialization.Encoding.DER,
                serialization.PublicFormat.SubjectPublicKeyInfo,
            )
        )

        if cert_public != key_public:

            raise ValueError(
                "The certificate does not match the private key."
            )

    # ---------------------------------------------------------
    # Validate certificate dates
    # ---------------------------------------------------------

    try:

        from datetime import datetime, timezone

        now = datetime.now(timezone.utc)

        not_before = certificate.not_valid_before_utc
        not_after = certificate.not_valid_after_utc

        if now < not_before:

            raise ValueError(
                "The certificate is not valid yet."
            )

        if now > not_after:

            raise ValueError(
                "The certificate has expired."
            )

    except AttributeError:

        # Compatibility with older cryptography versions.
        now = datetime.now(timezone.utc)

        not_before = (
            certificate.not_valid_before
            .replace(tzinfo=timezone.utc)
        )

        not_after = (
            certificate.not_valid_after
            .replace(tzinfo=timezone.utc)
        )

        if now < not_before:

            raise ValueError(
                "The certificate is not valid yet."
            )

        if now > not_after:

            raise ValueError(
                "The certificate has expired."
            )

    # ---------------------------------------------------------
    # Validate PDF and target page
    # ---------------------------------------------------------

    doc = None

    try:

        doc = fitz.open(
            input_path
        )

        total_pages = len(doc)

        if total_pages == 0:

            raise ValueError(
                "The PDF contains no pages."
            )

        if page_number > total_pages:

            raise ValueError(
                f"Page {page_number} does not exist. "
                f"The PDF contains {total_pages} pages."
            )

        page = doc[
            page_number - 1
        ]

        page_rect = page.rect

        signature_rect = fitz.Rect(
            x,
            y,
            x + width,
            y + height,
        )

        if not signature_rect.is_valid:

            raise ValueError(
                "Invalid signature rectangle."
            )

        if (
            signature_rect.x0 < page_rect.x0
            or signature_rect.y0 < page_rect.y0
            or signature_rect.x1 > page_rect.x1
            or signature_rect.y1 > page_rect.y1
        ):

            raise ValueError(
                "Signature position is outside the selected page."
            )

    finally:

        if doc is not None:

            doc.close()

    # ---------------------------------------------------------
    # Certificate subject information
    # ---------------------------------------------------------

    subject = certificate.subject

    common_name_attributes = (
        subject.get_attributes_for_oid(
            x509.NameOID.COMMON_NAME
        )
    )

    signer_name = (
        common_name_attributes[0].value
        if common_name_attributes
        else certificate.subject.rfc4514_string()
    )

    # ---------------------------------------------------------
    # Signature metadata
    # ---------------------------------------------------------

    signature_metadata = {
        "sigflags": 3,
        "sigflagsft": 132,
        "contact": "",
        "location": location,
        "signingdate": __import__(
            "datetime"
        ).datetime.now(
            __import__(
                "datetime"
            ).timezone.utc
        ).strftime(
            "D:%Y%m%d%H%M%S+00'00'"
        ),
        "reason": reason,
        "signature": signature_text,
        "signer": signer_name,
    }

    # ---------------------------------------------------------
    # Build certificate chain
    # ---------------------------------------------------------

    certificate_chain = [
        certificate
    ]

    # ---------------------------------------------------------
    # Create a real PDF signature
    # ---------------------------------------------------------

    temp_path = None

    try:

        fd, temp_path = tempfile.mkstemp(
            prefix=".pdf-cert-sign-",
            suffix=".pdf",
            dir=output_dir,
        )

        os.close(fd)

        with open(
            input_path,
            "rb",
        ) as input_file:

            pdf_data = input_file.read()

        # -----------------------------------------------------
        # IMPORTANT:
        #
        # Endesive API/version differences exist.
        # This call must be compatible with the installed
        # endesive version in your Docker environment.
        # -----------------------------------------------------

        signed_data = pdf.cms.sign(
            pdf_data,
            signature_metadata,
            private_key,
            certificate,
            certificate_chain[1:],
            "sha256",
        )

        if not signed_data:

            raise RuntimeError(
                "Certificate signing returned empty data."
            )

        with open(
            temp_path,
            "wb",
        ) as output_file:

            output_file.write(
                signed_data
            )

        # -----------------------------------------------------
        # Validate generated PDF
        # -----------------------------------------------------

        if not os.path.isfile(
            temp_path
        ):

            raise RuntimeError(
                "Signed PDF was not created."
            )

        if os.path.getsize(
            temp_path
        ) <= 0:

            raise RuntimeError(
                "Generated signed PDF is empty."
            )

        # Verify that the generated file is a readable PDF.
        validation_doc = None

        try:

            validation_doc = fitz.open(
                temp_path
            )

            if len(validation_doc) != total_pages:

                raise RuntimeError(
                    "Page count changed during signing."
                )

        except Exception as exc:

            raise RuntimeError(
                f"Generated signed PDF failed validation: {exc}"
            ) from exc

        finally:

            if validation_doc is not None:

                validation_doc.close()

        # -----------------------------------------------------
        # Publish atomically
        # -----------------------------------------------------

        os.replace(
            temp_path,
            output_path,
        )

        temp_path = None

        logger.info(
            "Certificate PDF signed successfully: "
            "file=%s signer=%s page=%d",
            output_filename,
            signer_name,
            page_number,
        )

        return (
            output_path,
            output_filename,
        )

    finally:

        if temp_path and os.path.exists(
            temp_path
        ):

            try:
                os.remove(
                    temp_path
                )
            except OSError:
                pass

def verify_signature(
    input_path: str,
    output_dir: str,
) -> Tuple[str, str]:
    """
    Inspect and verify digital signatures in a PDF.

    IMPORTANT:
        Detecting a PDF signature field is NOT the same as
        cryptographically verifying a digital signature.

    The returned JSON clearly separates:
        - signature field detection
        - signed/unsigned status
        - cryptographic verification status
        - certificate information

    Returns:
        (output_path, output_filename)
    """

    import json
    import os
    import tempfile
    from datetime import datetime, timezone

    import fitz

    output_filename = (
        "signature_verification.json"
    )

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    # ---------------------------------------------------------
    # Validate input
    # ---------------------------------------------------------

    if not input_path:
        raise ValueError(
            "Input PDF is required."
        )

    if not os.path.isfile(
        input_path
    ):
        raise ValueError(
            "Input PDF does not exist."
        )

    if os.path.getsize(
        input_path
    ) <= 0:
        raise ValueError(
            "Input PDF is empty."
        )

    # ---------------------------------------------------------
    # Open PDF
    # ---------------------------------------------------------

    doc = None

    try:

        try:

            doc = fitz.open(
                input_path
            )

        except Exception as exc:

            raise ValueError(
                f"Unable to open PDF: {exc}"
            ) from exc

        if not doc.is_pdf:

            raise ValueError(
                "The uploaded file is not a valid PDF."
            )

        page_count = len(doc)

        # -----------------------------------------------------
        # Result structure
        # -----------------------------------------------------

        report = {
            "is_pdf": True,
            "page_count": page_count,
            "has_signature_fields": False,
            "signature_field_count": 0,
            "cryptographic_signatures_found": 0,
            "verified_signatures": 0,
            "invalid_signatures": 0,
            "unsigned_signature_fields": 0,
            "signatures": [],
        }

        # -----------------------------------------------------
        # Scan all pages
        # -----------------------------------------------------

        for page_index in range(
            page_count
        ):

            page = doc[
                page_index
            ]

            widgets = page.widgets()

            if widgets is None:
                continue

            for widget in widgets:

                # -------------------------------------------------
                # Only inspect signature widgets
                # -------------------------------------------------

                if (
                    widget.field_type
                    != fitz.PDF_WIDGET_TYPE_SIGNATURE
                ):
                    continue

                report[
                    "has_signature_fields"
                ] = True

                report[
                    "signature_field_count"
                ] += 1

                field_value = (
                    widget.field_value
                    or ""
                )

                # -------------------------------------------------
                # Determine whether field contains a signature
                # -------------------------------------------------

                has_value = bool(
                    str(field_value).strip()
                )

                if not has_value:

                    report[
                        "unsigned_signature_fields"
                    ] += 1

                    report[
                        "signatures"
                    ].append(
                        {
                            "page": page_index + 1,
                            "field_name": (
                                widget.field_name
                                or ""
                            ),
                            "status": "unsigned",
                            "has_signature": False,
                            "cryptographically_verified": False,
                            "message": (
                                "Signature field exists "
                                "but does not contain a signature."
                            ),
                            "rect": [
                                round(
                                    widget.rect.x0,
                                    2,
                                ),
                                round(
                                    widget.rect.y0,
                                    2,
                                ),
                                round(
                                    widget.rect.x1,
                                    2,
                                ),
                                round(
                                    widget.rect.y1,
                                    2,
                                ),
                            ],
                        }
                    )

                    continue

                # -------------------------------------------------
                # Signature field exists and has a value
                # -------------------------------------------------

                report[
                    "cryptographic_signatures_found"
                ] += 1

                signature_result = {
                    "page": page_index + 1,
                    "field_name": (
                        widget.field_name
                        or ""
                    ),
                    "status": "signature_detected",
                    "has_signature": True,
                    "cryptographically_verified": False,
                    "verification_status": (
                        "not_verified"
                    ),
                    "field_value": str(
                        field_value
                    ),
                    "rect": [
                        round(
                            widget.rect.x0,
                            2,
                        ),
                        round(
                            widget.rect.y0,
                            2,
                        ),
                        round(
                            widget.rect.x1,
                            2,
                        ),
                        round(
                            widget.rect.y1,
                            2,
                        ),
                    ],
                }

                # -------------------------------------------------
                # IMPORTANT
                #
                # PyMuPDF widget detection alone cannot establish
                # cryptographic validity.
                # -------------------------------------------------

                signature_result[
                    "message"
                ] = (
                    "A populated PDF signature field was detected. "
                    "Cryptographic validity requires CMS/PKCS#7 "
                    "signature verification."
                )

                report[
                    "signatures"
                ].append(
                    signature_result
                )

        # -----------------------------------------------------
        # Final status
        # -----------------------------------------------------

        if not report[
            "has_signature_fields"
        ]:

            report[
                "overall_status"
            ] = "no_signatures"

            report[
                "message"
            ] = (
                "No PDF signature fields were found."
            )

        elif report[
            "unsigned_signature_fields"
        ] == report[
            "signature_field_count"
        ]:

            report[
                "overall_status"
            ] = "unsigned_fields"

            report[
                "message"
            ] = (
                "Signature fields were found, "
                "but none contains a signature."
            )

        else:

            report[
                "overall_status"
            ] = "signatures_detected"

            report[
                "message"
            ] = (
                "One or more populated PDF signature "
                "fields were detected. Cryptographic "
                "validity has not been established."
            )

        # -----------------------------------------------------
        # Verification capability information
        # -----------------------------------------------------

        report[
            "verification"
        ] = {
            "cryptographic_verification_available": False,
            "algorithm": None,
            "certificate_valid": None,
            "document_integrity_valid": None,
            "signer": None,
            "reason": None,
            "location": None,
            "signing_time": None,
        }

        report[
            "generated_at"
        ] = datetime.now(
            timezone.utc
        ).isoformat()

        return_report = report

    finally:

        if doc is not None:

            try:
                doc.close()

            except Exception:
                pass

    # ---------------------------------------------------------
    # Atomic JSON output
    # ---------------------------------------------------------

    temp_path = None

    try:

        fd, temp_path = tempfile.mkstemp(
            prefix=".signature-verification-",
            suffix=".json",
            dir=output_dir,
        )

        os.close(fd)

        with open(
            temp_path,
            "w",
            encoding="utf-8",
        ) as output_file:

            json.dump(
                return_report,
                output_file,
                indent=2,
                ensure_ascii=False,
            )

            output_file.write(
                "\n"
            )

        if os.path.getsize(
            temp_path
        ) <= 0:

            raise RuntimeError(
                "Verification report is empty."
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

    logger.info(
        "PDF signature inspection completed: "
        "fields=%d populated=%d",
        return_report[
            "signature_field_count"
        ],
        return_report[
            "cryptographic_signatures_found"
        ],
    )

    return (
        output_path,
        output_filename,
    )