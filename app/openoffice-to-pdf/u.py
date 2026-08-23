cd ~/projects/converso/converso_backend && python3 - <<'PY'
from pathlib import Path
import re

p = Path("apps/conversion/services_extended.py")
s = p.read_text()

new = '''def word_to_jpg(
    input_path,
    output_dir,
    options,
    password="",
):
    """
    Convert Word documents to JPG images.

    Uses LibreOffice for DOC/DOCX -> PDF conversion,
    then PyMuPDF for PDF page rendering.
    """

    import os
    import zipfile
    import fitz

    if not input_path:
        raise ValueError(
            "Word input file is required."
        )

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Word input file does not exist: {input_path}"
        )

    os.makedirs(
        output_dir,
        exist_ok=True,
    )

    options = options or {}

    dpi = options.get("dpi", 150)

    try:
        dpi = int(dpi)
    except (TypeError, ValueError):
        raise ValueError(
            "DPI must be a valid integer."
        )

    if dpi <= 0:
        raise ValueError(
            "DPI must be greater than 0."
        )

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    pdf_path = None
    images = []
    doc = None

    try:
        pdf_path, _ = _libreoffice_to_pdf(
            input_path,
            output_dir,
            "pdf",
        )

        if not pdf_path or not os.path.isfile(pdf_path):
            raise RuntimeError(
                "LibreOffice did not produce a valid PDF."
            )

        doc = fitz.open(pdf_path)

        if doc.page_count == 0:
            raise RuntimeError(
                "Converted PDF contains no pages."
            )

        for page_number in range(doc.page_count):
            page = doc[page_number]

            pix = page.get_pixmap(
                dpi=dpi,
                alpha=False,
            )

            filename = (
                f"{base_name}_page_{page_number + 1}.jpg"
            )

            filepath = os.path.join(
                output_dir,
                filename,
            )

            pix.save(
                filepath,
                jpg_quality=95,
            )

            if not os.path.isfile(filepath):
                raise RuntimeError(
                    f"Failed to create JPG: {filename}"
                )

            images.append(
                (filepath, filename)
            )

        if len(images) == 1:
            return images[0][0], images[0][1]

        output_filename = (
            f"{base_name}_images.zip"
        )

        output_path = os.path.join(
            output_dir,
            output_filename,
        )

        with zipfile.ZipFile(
            output_path,
            "w",
            compression=zipfile.ZIP_DEFLATED,
        ) as zf:
            for filepath, filename in images:
                zf.write(
                    filepath,
                    arcname=filename,
                )

        if not os.path.isfile(output_path):
            raise RuntimeError(
                "Failed to create JPG ZIP archive."
            )

        return output_path, output_filename

    except Exception as exc:
        logger.exception(
            "Word -> JPG conversion failed: %s",
            input_path,
        )

        raise RuntimeError(
            f"Failed to convert Word file to JPG: {exc}"
        ) from exc

    finally:
        if doc is not None:
            try:
                doc.close()
            except Exception:
                pass

        if pdf_path and os.path.isfile(pdf_path):
            try:
                os.remove(pdf_path)
            except Exception:
                logger.warning(
                    "Unable to remove temporary PDF: %s",
                    pdf_path,
                )

        if len(images) > 1:
            for filepath, _ in images:
                try:
                    if os.path.isfile(filepath):
                        os.remove(filepath)
                except Exception:
                    logger.warning(
                        "Unable to remove temporary JPG: %s",
                        filepath,
                    )


'''

pattern = r'def word_to_jpg\(.*?(?=^def |\Z)'

if not re.search(pattern, s, re.S | re.M):
    raise SystemExit(
        "word_to_jpg function not found. Nothing changed."
    )

s = re.sub(
    pattern,
    new,
    s,
    count=1,
    flags=re.S | re.M,
)

p.write_text(s)

print("word_to_jpg replaced successfully.")
PY