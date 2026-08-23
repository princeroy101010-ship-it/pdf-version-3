Extended Conversion services — 24 additional conversion functions.
"""
import os
import csv
import json
import shutil
import zipfile
import subprocess
import tempfile
import logging
from typing import Dict, Tuple, List
import re
logger = logging.getLogger(__name__)

def word_to_html(
    input_path: str,
    output_dir: str,
    options: dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Convert Microsoft Word documents (.doc/.docx) to HTML.

    LibreOffice may create supporting files/assets alongside the HTML.
    The generated HTML and its assets are packaged into a ZIP archive
    when required, so the result remains portable.
    """

    return _libreoffice_convert(
        input_path=input_path,
        output_dir=output_dir,
        target_format="html",
    )


def _libreoffice_convert(
    input_path: str,
    output_dir: str,
    target_format: str,
) -> Tuple[str, str]:
    """
    Generic LibreOffice headless conversion with:

    - isolated LibreOffice profile
    - timeout protection
    - output validation
    - safe filename handling
    - HTML asset detection
    - cleanup of temporary profile
    """

    import os
    import shutil
    import subprocess
    import tempfile
    import uuid
    import zipfile

    # ---------------------------------------------------------
    # Validate input
    # ---------------------------------------------------------

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input file does not exist: {input_path}"
        )

    os.makedirs(output_dir, exist_ok=True)

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    target_format = target_format.lower().strip()

    ext_map = {
        "pdf": "pdf",
        "html": "html",
        "png": "png",
        "jpg": "jpg",
        "jpeg": "jpg",
    }

    ext = ext_map.get(
        target_format,
        target_format,
    )

    output_filename = f"{base_name}.{ext}"
    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # ---------------------------------------------------------
    # Find LibreOffice
    # ---------------------------------------------------------

    soffice = shutil.which("soffice")

    if not soffice:
        # Some Linux installations expose LibreOffice differently.
        for candidate in (
            "/usr/bin/soffice",
            "/usr/local/bin/soffice",
            "/opt/libreoffice/program/soffice",
        ):
            if os.path.isfile(candidate) and os.access(candidate, os.X_OK):
                soffice = candidate
                break

    if not soffice:
        raise RuntimeError(
            "LibreOffice (soffice) is not installed."
        )

    # ---------------------------------------------------------
    # Unique isolated LibreOffice profile
    # ---------------------------------------------------------

    profile_dir = os.path.join(
        tempfile.gettempdir(),
        f"libreoffice-{uuid.uuid4().hex}",
    )

    os.makedirs(
        profile_dir,
        exist_ok=True,
    )

    profile_uri = (
        "file://"
        + profile_dir.replace(os.sep, "/")
    )

    # ---------------------------------------------------------
    # LibreOffice format
    # ---------------------------------------------------------

    if target_format == "html":
        convert_format = "html:HTML"
    else:
        convert_format = target_format

    cmd = [
        soffice,
        "--headless",
        "--nologo",
        "--nodefault",
        "--nofirststartwizard",
        "--norestore",
        f"-env:UserInstallation={profile_uri}",
        "--convert-to",
        convert_format,
        "--outdir",
        output_dir,
        input_path,
    ]

    try:

        # -----------------------------------------------------
        # Remove previous expected output
        # -----------------------------------------------------

        if os.path.exists(output_path):
            os.remove(output_path)

        logger.info(
            "LibreOffice conversion started: %s -> %s",
            input_path,
            target_format,
        )

        # -----------------------------------------------------
        # Run LibreOffice
        # -----------------------------------------------------

        result = subprocess.run(
            cmd,
            timeout=300,
            capture_output=True,
            text=True,
            check=False,
        )

        stdout = (
            result.stdout.strip()
            if result.stdout
            else ""
        )

        stderr = (
            result.stderr.strip()
            if result.stderr
            else ""
        )

        logger.info(
            "LibreOffice stdout: %s",
            stdout,
        )

        if stderr:
            logger.warning(
                "LibreOffice stderr: %s",
                stderr,
            )

        if result.returncode != 0:
            raise RuntimeError(
                "LibreOffice conversion failed "
                f"(exit code {result.returncode}): "
                + (
                    stderr
                    or stdout
                    or "Unknown LibreOffice error"
                )
            )

        # -----------------------------------------------------
        # Locate generated output
        # -----------------------------------------------------

        if not os.path.isfile(output_path):

            candidates = []

            expected_extension = f".{ext.lower()}"

            for filename in os.listdir(output_dir):

                candidate = os.path.join(
                    output_dir,
                    filename,
                )

                if not os.path.isfile(candidate):
                    continue

                if not filename.lower().endswith(
                    expected_extension
                ):
                    continue

                # Don't accidentally pick an old file.
                try:
                    if os.path.getmtime(candidate) < (
                        os.path.getmtime(input_path) - 1
                    ):
                        continue
                except OSError:
                    pass

                candidates.append(candidate)

            if candidates:
                output_path = max(
                    candidates,
                    key=os.path.getmtime,
                )

        # -----------------------------------------------------
        # Output must exist
        # -----------------------------------------------------

        if not os.path.isfile(output_path):
            raise RuntimeError(
                "LibreOffice did not produce the expected "
                f"{target_format.upper()} output."
            )

        size = os.path.getsize(output_path)

        if size <= 0:
            raise RuntimeError(
                "LibreOffice produced an empty output file."
            )

        # -----------------------------------------------------
        # PDF validation
        # -----------------------------------------------------

        if target_format == "pdf":

            with open(
                output_path,
                "rb",
            ) as f:
                header = f.read(5)

            if header != b"%PDF-":
                raise RuntimeError(
                    "LibreOffice produced an invalid PDF."
                )

        # -----------------------------------------------------
        # HTML validation
        # -----------------------------------------------------

        if target_format == "html":

            with open(
                output_path,
                "rb",
            ) as f:
                html_header = f.read(4096)

            if not html_header:
                raise RuntimeError(
                    "LibreOffice produced an empty HTML file."
                )

            # Make sure the generated file is actually HTML.
            html_text = html_header.decode(
                "utf-8",
                errors="ignore",
            ).lower()

            if (
                "<html" not in html_text
                and "<!doctype" not in html_text
            ):
                logger.warning(
                    "LibreOffice HTML output does not contain "
                    "a standard <html> or <!doctype> marker."
                )

            # -------------------------------------------------
            # Check for LibreOffice-generated assets
            # -------------------------------------------------

            output_basename = os.path.splitext(
                os.path.basename(output_path)
            )[0]

            related_files = []

            for filename in os.listdir(output_dir):

                if filename == os.path.basename(output_path):
                    continue

                candidate = os.path.join(
                    output_dir,
                    filename,
                )

                if not os.path.isfile(candidate):
                    continue

                # Only files created around this conversion.
                try:
                    if os.path.getmtime(candidate) >= (
                        os.path.getmtime(output_path) - 2
                    ):
                        related_files.append(candidate)
                except OSError:
                    pass

            # -------------------------------------------------
            # If there are assets, package everything together.
            # -------------------------------------------------

            if related_files:

                zip_filename = (
                    f"{output_basename}_html.zip"
                )

                zip_path = os.path.join(
                    output_dir,
                    zip_filename,
                )

                if os.path.exists(zip_path):
                    os.remove(zip_path)

                with zipfile.ZipFile(
                    zip_path,
                    "w",
                    compression=zipfile.ZIP_DEFLATED,
                ) as archive:

                    archive.write(
                        output_path,
                        arcname=os.path.basename(
                            output_path
                        ),
                    )

                    for asset_path in related_files:

                        if os.path.exists(asset_path):

                            archive.write(
                                asset_path,
                                arcname=os.path.basename(
                                    asset_path
                                ),
                            )

                # Remove loose files after packaging.
                try:
                    os.remove(output_path)
                except OSError:
                    pass

                for asset_path in related_files:
                    try:
                        os.remove(asset_path)
                    except OSError:
                        pass

                if not os.path.isfile(zip_path):
                    raise RuntimeError(
                        "Failed to create HTML assets ZIP."
                    )

                zip_size = os.path.getsize(zip_path)

                if zip_size <= 0:
                    raise RuntimeError(
                        "Generated HTML ZIP is empty."
                    )

                logger.info(
                    "LibreOffice HTML conversion successful: "
                    "%s -> %s (%s bytes)",
                    input_path,
                    zip_path,
                    zip_size,
                )

                return (
                    zip_path,
                    os.path.basename(zip_path),
                )

        # -----------------------------------------------------
        # Normal successful output
        # -----------------------------------------------------

        logger.info(
            "LibreOffice conversion successful: "
            "%s -> %s (%s bytes)",
            input_path,
            output_path,
            size,
        )

        return (
            output_path,
            os.path.basename(output_path),
        )

    except subprocess.TimeoutExpired as exc:

        raise RuntimeError(
            "LibreOffice conversion timed out after "
            "300 seconds."
        ) from exc

    finally:

        # -----------------------------------------------------
        # Always clean isolated profile
        # -----------------------------------------------------

        shutil.rmtree(
            profile_dir,
            ignore_errors=True,
        )


def svg_to_pdf(input_path, output_dir, options, password=''):
    try:
        import cairosvg
        base_name = os.path.splitext(os.path.basename(input_path))[0]
        output_filename = f'{base_name}.pdf'
        output_path = os.path.join(output_dir, output_filename)
        cairosvg.svg2pdf(url=input_path, write_to=output_path)
        return output_path, output_filename
    except ImportError:
        # Fallback: use svglib + reportlab
        from svglib.svglib import svg2rlg
        from reportlab.graphics import renderPDF
        base_name = os.path.splitext(os.path.basename(input_path))[0]
        output_filename = f'{base_name}.pdf'
        output_path = os.path.join(output_dir, output_filename)
        drawing = svg2rlg(input_path)
        renderPDF.drawToFile(drawing, output_path)
        return output_path, output_filename


def rtf_to_pdf(input_path, output_dir, options, password=''):
    return _libreoffice_convert(input_path, output_dir, 'pdf')


def txt_to_pdf(input_path, output_dir, options, password=''):
    from reportlab.lib.pagesizes import A4, letter
    from reportlab.lib.styles import getSampleStyleSheet
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
    from reportlab.lib.units import cm
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    output_filename = f'{base_name}.pdf'
    output_path = os.path.join(output_dir, output_filename)
    page_size = letter if options.get('page_size', 'a4') == 'letter' else A4
    font_size = options.get('font_size', 12)
    doc = SimpleDocTemplate(output_path, pagesize=page_size, topMargin=2*cm, bottomMargin=2*cm, leftMargin=2*cm, rightMargin=2*cm)
    styles = getSampleStyleSheet()
    style = styles['Normal']
    style.fontSize = font_size
    story = []
    with open(input_path, 'r', encoding='utf-8', errors='ignore') as f:
        for line in f:
            line = line.rstrip('\n')
            if line:
                story.append(Paragraph(line, style))
            else:
                story.append(Spacer(1, font_size * 0.5))
    doc.build(story)
    return output_path, output_filename


def pdf_to_pdfa(input_path, output_dir, options, password=''):
    """
    Convert PDF to PDF/A using Ghostscript.

    Tested for Ghostscript 9.53.x.
    """

    import os
    import re
    import shutil
    import subprocess

    os.makedirs(output_dir, exist_ok=True)

    if not os.path.isfile(input_path):
        raise RuntimeError(
            f"Input file not found: {input_path}"
        )

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    output_filename = f"{base_name}_pdfa.pdf"

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # ---------------------------------------------------------
    # Ghostscript
    # ---------------------------------------------------------

    gs_binary = shutil.which("gs")

    if not gs_binary:
        raise RuntimeError(
            "Ghostscript ('gs') is not installed"
        )

    # ---------------------------------------------------------
    # Find PDF/A definition file
    # ---------------------------------------------------------

    template_candidates = [
        "/usr/share/ghostscript/9.53.3/lib/PDFA_def.ps",
        "/usr/share/ghostscript/10.05.1/lib/PDFA_def.ps",
        "/usr/share/ghostscript/lib/PDFA_def.ps",
    ]

    pdfa_template = None

    for candidate in template_candidates:
        if os.path.isfile(candidate):
            pdfa_template = candidate
            break

    if not pdfa_template:
        raise RuntimeError(
            "PDFA_def.ps template not found"
        )

    # ---------------------------------------------------------
    # Find ICC profile
    # ---------------------------------------------------------

    icc_candidates = [
        "/usr/share/color/icc/ghostscript/srgb.icc",
        "/usr/share/color/icc/sRGB.icc",
        "/usr/share/color/icc/srgb.icc",
    ]

    icc_profile = None

    for candidate in icc_candidates:
        if os.path.isfile(candidate):
            icc_profile = candidate
            break

    if not icc_profile:
        raise RuntimeError(
            "sRGB ICC profile not found"
        )

    # ---------------------------------------------------------
    # Create private PDFA_def.ps
    # ---------------------------------------------------------

    custom_pdfa_def = os.path.join(
        output_dir,
        f".{base_name}_PDFA_def.ps",
    )

    try:

        with open(
            pdfa_template,
            "r",
            encoding="latin-1",
        ) as f:
            pdfa_def = f.read()

        if "/ICCProfile" not in pdfa_def:
            raise RuntimeError(
                "Could not locate /ICCProfile in PDFA_def.ps"
            )

        # Use absolute ICC path.
        #
        # Ghostscript will be launched with -dNOSAFER,
        # therefore it can read this file.
        pdfa_def = re.sub(
            r"/ICCProfile\s*\([^)]*\)",
            f"/ICCProfile ({icc_profile})",
            pdfa_def,
            count=1,
        )

        with open(
            custom_pdfa_def,
            "w",
            encoding="latin-1",
        ) as f:
            f.write(pdfa_def)

        # -----------------------------------------------------
        # Ghostscript
        # -----------------------------------------------------

        gs_cmd = [
            gs_binary,

            # IMPORTANT:
            # Ghostscript 9.53.3 otherwise blocks ICC file access.
            "-dNOSAFER",

            # PDF/A-2
            "-dPDFA=2",

            "-dBATCH",
            "-dNOPAUSE",
            "-dNOOUTERSAVE",

            "-sDEVICE=pdfwrite",

            "-dCompatibilityLevel=1.7",

            "-sColorConversionStrategy=RGB",
            "-sProcessColorModel=DeviceRGB",

            "-dConvertCMYKImagesToRGB=true",

            "-dEmbedAllFonts=true",
            "-dSubsetFonts=true",

            # Don't abort immediately on PDF/A compatibility issues.
            "-dPDFACompatibilityPolicy=1",

            f"-sOutputFile={output_path}",

            # PDF/A definition BEFORE input PDF
            custom_pdfa_def,
            input_path,
        ]

        result = subprocess.run(
            gs_cmd,
            capture_output=True,
            text=True,
            timeout=300,
        )

        if result.returncode != 0:

            if os.path.exists(output_path):
                try:
                    os.remove(output_path)
                except OSError:
                    pass

            version_result = subprocess.run(
                [gs_binary, "--version"],
                capture_output=True,
                text=True,
            )

            gs_version = (
                version_result.stdout.strip()
                or version_result.stderr.strip()
                or "unknown"
            )

            raise RuntimeError(
                "Ghostscript PDF/A conversion failed.\n\n"
                f"Ghostscript version: {gs_version}\n"
                f"Exit code: {result.returncode}\n\n"
                f"STDOUT:\n{result.stdout}\n\n"
                f"STDERR:\n{result.stderr}"
            )

        # -----------------------------------------------------
        # Verify output
        # -----------------------------------------------------

        if not os.path.isfile(output_path):
            raise RuntimeError(
                "Ghostscript completed but PDF/A file was not generated"
            )

        if os.path.getsize(output_path) == 0:
            raise RuntimeError(
                "PDF/A file was generated but is empty"
            )

        return output_path, output_filename

    except subprocess.TimeoutExpired:
        raise RuntimeError(
            "Ghostscript PDF/A conversion timed out after 300 seconds"
        )

    finally:

        if os.path.exists(custom_pdfa_def):
            try:
                os.remove(custom_pdfa_def)
            except OSError:
                pass

def pdf_to_rtf(input_path, output_dir, options, password=''):
    import pdfplumber
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    output_filename = f'{base_name}.rtf'
    output_path = os.path.join(output_dir, output_filename)
    pages_str = options.get('pages', '')
    rtf_lines = [r'{\rtf1\ansi\deff0 {\fonttbl {\f0 Times New Roman;}} \f0 ']
    with pdfplumber.open(input_path, password=password or '') as pdf:
        total = len(pdf.pages)
        if pages_str:
            from apps.common.validation import parse_page_range
            indices = parse_page_range(pages_str, total)
        else:
            indices = list(range(total))
        for idx in indices:
            text = pdf.pages[idx].extract_text() or ''
            for line in text.split('\n'):
                escaped = line.replace('\\', '\\\\').replace('{', '\\{').replace('}', '\\}')
                rtf_lines.append(escaped + r' \par ')
    rtf_lines.append('}')
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(rtf_lines))
    return output_path, output_filename


def pdf_to_mobi(input_path, output_dir, options, password=''):
    """PDF → MOBI via Calibre's ebook-convert."""
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    output_filename = f'{base_name}.mobi'
    output_path = os.path.join(output_dir, output_filename)
    cmd = ['ebook-convert', input_path, output_path]
    result = subprocess.run(cmd, timeout=300, capture_output=True, text=True)
    if result.returncode != 0:
        raise RuntimeError(f'ebook-convert failed: {result.stderr}')
    return output_path, output_filename


def pdf_to_epub(input_path, output_dir, options, password=''):
    """PDF → EPUB via Calibre's ebook-convert."""
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    output_filename = f'{base_name}.epub'
    output_path = os.path.join(output_dir, output_filename)
    cmd = ['ebook-convert', input_path, output_path]
    title = options.get('title', '')
    author = options.get('author', '')
    if title:
        cmd.extend(['--title', title])
    if author:
        cmd.extend(['--authors', author])
    result = subprocess.run(cmd, timeout=300, capture_output=True, text=True)
    if result.returncode != 0:
        raise RuntimeError(f'ebook-convert failed: {result.stderr}')
    return output_path, output_filename


# ── Data conversions ──

def csv_to_excel(input_path, output_dir, options, password=''):
    import pandas as pd
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    output_filename = f'{base_name}.xlsx'
    output_path = os.path.join(output_dir, output_filename)
    delimiter = options.get('delimiter', ',')
    df = pd.read_csv(input_path, delimiter=delimiter)
    df.to_excel(output_path, index=False, engine='openpyxl')
    return output_path, output_filename


def excel_to_csv(input_path, output_dir, options, password=''):
    import pandas as pd
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    output_filename = f'{base_name}.csv'
    output_path = os.path.join(output_dir, output_filename)
    sheet_name = options.get('sheet_name', '') or 0
    df = pd.read_excel(input_path, sheet_name=sheet_name, engine='openpyxl')
    df.to_csv(output_path, index=False)
    return output_path, output_filename


def json_to_excel(input_path, output_dir, options, password=''):
    import pandas as pd
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    output_filename = f'{base_name}.xlsx'
    output_path = os.path.join(output_dir, output_filename)
    with open(input_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    if isinstance(data, list):
        df = pd.DataFrame(data)
    elif isinstance(data, dict):
        df = pd.DataFrame([data])
    else:
        df = pd.DataFrame({'value': [data]})
    df.to_excel(output_path, index=False, engine='openpyxl')
    return output_path, output_filename


def excel_to_json(
    input_path: str,
    output_dir: str,
    options: dict,
    password: str = "",
):
    """
    Convert Excel files (.xlsx/.xlsm/.xltx/.xltm) to JSON.

    Default behavior:
        - Converts the first worksheet
        - JSON format: array of objects
        - Preserves Unicode characters
        - Converts missing values to null

    Options:
        sheet_name:
            Sheet name or sheet index.
            Default: first sheet.

        all_sheets:
            If True, exports all worksheets as:
            {
                "Sheet1": [...],
                "Sheet2": [...]
            }

        indent:
            JSON indentation. Default: 2.
    """

    import json
    import math
    import os

    import pandas as pd

    # ---------------------------------------------------------
    # Validate input
    # ---------------------------------------------------------

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"Input Excel file does not exist: {input_path}"
        )

    os.makedirs(output_dir, exist_ok=True)

    # ---------------------------------------------------------
    # Validate extension
    # ---------------------------------------------------------

    input_ext = os.path.splitext(input_path)[1].lower()

    supported_extensions = {
        ".xlsx",
        ".xlsm",
        ".xltx",
        ".xltm",
    }

    if input_ext not in supported_extensions:
        raise ValueError(
            "Unsupported Excel format. "
            "Supported formats: .xlsx, .xlsm, .xltx, .xltm"
        )

    # ---------------------------------------------------------
    # Password-protected Excel
    # ---------------------------------------------------------

    if password:
        raise ValueError(
            "Password-protected Excel files are not supported "
            "by this converter."
        )

    # ---------------------------------------------------------
    # Output
    # ---------------------------------------------------------

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    output_filename = f"{base_name}.json"

    output_path = os.path.join(
        output_dir,
        output_filename,
    )

    # ---------------------------------------------------------
    # Options
    # ---------------------------------------------------------

    sheet_name = options.get(
        "sheet_name",
        "",
    )

    all_sheets = options.get(
        "all_sheets",
        False,
    )

    indent = options.get(
        "indent",
        2,
    )

    try:
        indent = int(indent)
    except (TypeError, ValueError):
        indent = 2

    if indent < 0:
        indent = 2

    # ---------------------------------------------------------
    # Read workbook
    # ---------------------------------------------------------

    try:

        if all_sheets:

            workbook = pd.read_excel(
                input_path,
                sheet_name=None,
                engine="openpyxl",
            )

        else:

            # Empty sheet_name means first sheet.
            selected_sheet = (
                sheet_name
                if sheet_name not in ("", None)
                else 0
            )

            workbook = pd.read_excel(
                input_path,
                sheet_name=selected_sheet,
                engine="openpyxl",
            )

    except ValueError as exc:

        raise RuntimeError(
            f"Could not read Excel worksheet: {exc}"
        ) from exc

    except ImportError as exc:

        raise RuntimeError(
            "Required Excel dependency is missing. "
            "Install pandas and openpyxl."
        ) from exc

    except Exception as exc:

        raise RuntimeError(
            f"Failed to read Excel file: {exc}"
        ) from exc

    # ---------------------------------------------------------
    # Convert pandas values to JSON-safe values
    # ---------------------------------------------------------

    def make_json_safe(value):

        if pd.isna(value):
            return None

        # pandas / numpy scalar values
        if hasattr(value, "item"):
            try:
                value = value.item()
            except (ValueError, TypeError):
                pass

        # Timestamp / datetime
        if isinstance(
            value,
            (
                pd.Timestamp,
            ),
        ):
            return value.isoformat()

        # Python datetime/date
        try:
            from datetime import date, datetime

            if isinstance(
                value,
                (
                    datetime,
                    date,
                ),
            ):
                return value.isoformat()

        except Exception:
            pass

        # Float infinity / NaN
        if isinstance(value, float):

            if not math.isfinite(value):
                return None

        # Nested dictionaries/lists
        if isinstance(value, dict):
            return {
                str(k): make_json_safe(v)
                for k, v in value.items()
            }

        if isinstance(value, (list, tuple)):
            return [
                make_json_safe(v)
                for v in value
            ]

        # JSON primitive
        if isinstance(
            value,
            (
                str,
                int,
                float,
                bool,
            ),
        ):
            return value

        # Final fallback
        return str(value)

    # ---------------------------------------------------------
    # DataFrame -> records
    # ---------------------------------------------------------

    def dataframe_to_records(df):

        if df is None:
            return []

        # Replace pandas missing values.
        df = df.where(
            pd.notna(df),
            None,
        )

        records = df.to_dict(
            orient="records"
        )

        return [
            {
                str(key): make_json_safe(value)
                for key, value in record.items()
            }
            for record in records
        ]

    # ---------------------------------------------------------
    # Convert all sheets
    # ---------------------------------------------------------

    if all_sheets:

        if not isinstance(workbook, dict):
            raise RuntimeError(
                "Unexpected Excel workbook structure."
            )

        data = {
            str(sheet): dataframe_to_records(df)
            for sheet, df in workbook.items()
        }

    else:

        data = dataframe_to_records(
            workbook
        )

    # ---------------------------------------------------------
    # Write JSON
    # ---------------------------------------------------------

    try:

        with open(
            output_path,
            "w",
            encoding="utf-8",
        ) as f:

            json.dump(
                data,
                f,
                ensure_ascii=False,
                indent=indent,
                allow_nan=False,
            )

    except (TypeError, ValueError) as exc:

        raise RuntimeError(
            f"Failed to serialize Excel data to JSON: {exc}"
        ) from exc

    except OSError as exc:

        raise RuntimeError(
            f"Could not write JSON output: {exc}"
        ) from exc

    # ---------------------------------------------------------
    # Validate output
    # ---------------------------------------------------------

    if not os.path.isfile(output_path):
        raise RuntimeError(
            "JSON output file was not created."
        )

    output_size = os.path.getsize(
        output_path
    )

    if output_size <= 0:
        raise RuntimeError(
            "Generated JSON file is empty."
        )

    # Verify generated JSON is actually valid.
    try:

        with open(
            output_path,
            "r",
            encoding="utf-8",
        ) as f:

            json.load(f)

    except Exception as exc:

        raise RuntimeError(
            f"Generated JSON validation failed: {exc}"
        ) from exc

    logger.info(
        "Excel to JSON conversion successful: "
        "%s -> %s (%s bytes)",
        input_path,
        output_path,
        output_size,
    )

    return (
        output_path,
        output_filename,
    )


# ── Image/Office crossover ──

def images_to_powerpoint(file_paths, output_dir, options):
    from pptx import Presentation
    from pptx.util import Inches
    output_filename = 'images_slideshow.pptx'
    output_path = os.path.join(output_dir, output_filename)
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    layout = options.get('slide_layout', 'full')
    for img_path in file_paths:
        slide = prs.slides.add_slide(prs.slide_layouts[6])
        if layout == 'full':
            slide.shapes.add_picture(img_path, Inches(0), Inches(0), width=prs.slide_width, height=prs.slide_height)
        elif layout == 'centered':
            from PIL import Image
            img = Image.open(img_path)
            w, h = img.size
            img.close()
            ratio = min(12 / (w / 96), 6.5 / (h / 96))
            new_w = Inches((w / 96) * ratio)
            new_h = Inches((h / 96) * ratio)
            left = (prs.slide_width - new_w) // 2
            top = (prs.slide_height - new_h) // 2
            slide.shapes.add_picture(img_path, left, top, width=new_w, height=new_h)
        else:
            slide.shapes.add_picture(img_path, Inches(1), Inches(1), width=Inches(11), height=Inches(5.5))
    prs.save(output_path)
    return output_path, output_filename


def powerpoint_to_images(input_path, output_dir, options, password=''):
    """Convert PPTX to images via LibreOffice → PDF → images."""
    out_fmt = options.get('output_format', 'png')
    dpi = options.get('dpi', 150)
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    # Convert to PDF first
    pdf_path, _ = _libreoffice_convert(input_path, output_dir, 'pdf')
    # Then render PDF pages as images
    import fitz
    doc = fitz.open(pdf_path)
    images = []
    for i in range(len(doc)):
        page = doc[i]
        pix = page.get_pixmap(dpi=dpi)
        ext = 'jpg' if out_fmt == 'jpg' else 'png'
        fname = f'{base_name}_slide_{i+1}.{ext}'
        fpath = os.path.join(output_dir, fname)
        if out_fmt == 'jpg':
            pix.save(fpath, jpg_quality=95)
        else:
            pix.save(fpath)
        images.append((fpath, fname))
    doc.close()
    os.remove(pdf_path)
    if len(images) == 1:
        return images[0][0], images[0][1]
    # Zip all images
    output_filename = f'{base_name}_slides.zip'
    output_path = os.path.join(output_dir, output_filename)
    with zipfile.ZipFile(output_path, 'w', zipfile.ZIP_DEFLATED) as zf:
        for fpath, fname in images:
            zf.write(fpath, fname)
    for fpath, _ in images:
        os.remove(fpath)
    return output_path, output_filename


# ── Word conversions ──

def word_to_jpg(input_path, output_dir, options, password=''):
    dpi = options.get('dpi', 150)
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    pdf_path, _ = _libreoffice_convert(input_path, output_dir, 'pdf')
    import fitz
    doc = fitz.open(pdf_path)
    images = []
    for i in range(len(doc)):
        page = doc[i]
        pix = page.get_pixmap(dpi=dpi)
        fname = f'{base_name}_page_{i+1}.jpg'
        fpath = os.path.join(output_dir, fname)
        pix.save(fpath, jpg_quality=95)
        images.append((fpath, fname))
    doc.close()
    os.remove(pdf_path)
    if len(images) == 1:
        return images[0][0], images[0][1]
    output_filename = f'{base_name}_images.zip'
    output_path = os.path.join(output_dir, output_filename)
    with zipfile.ZipFile(output_path, 'w', zipfile.ZIP_DEFLATED) as zf:
        for fpath, fname in images:
            zf.write(fpath, fname)
    for fpath, _ in images:
        os.remove(fpath)
    return output_path, output_filename


# ── Generic converters ──

def pdf_converter(input_path, output_dir, options, password=''):
    """Auto-detect input format and convert to PDF."""
    ext = os.path.splitext(input_path)[1].lower().lstrip('.')
    image_exts = {'jpg', 'jpeg', 'png', 'webp', 'tiff', 'tif', 'bmp', 'gif', 'heic', 'heif'}
    office_exts = {'docx', 'doc', 'xlsx', 'xls', 'pptx', 'ppt', 'odt', 'ods', 'odp', 'rtf', 'pub'}
    web_exts = {'html', 'htm', 'xml'}
    text_exts = {'txt'}
    ebook_exts = {'epub', 'mobi'}

    if ext in image_exts:
        from .services import image_to_pdf
        return image_to_pdf(input_path, output_dir, options, ext)
    elif ext in office_exts or ext in web_exts or ext in text_exts or ext in ebook_exts:
        return _libreoffice_convert(input_path, output_dir, 'pdf')
    elif ext == 'svg':
        return svg_to_pdf(input_path, output_dir, options, password)
    else:
        return _libreoffice_convert(input_path, output_dir, 'pdf')


def ebooks_to_pdf(input_path, output_dir, options, password=''):
    ext = os.path.splitext(input_path)[1].lower().lstrip('.')

    if ext == "epub":
        from .services import epub_to_pdf
        return epub_to_pdf(input_path, output_dir, options)

    elif ext in ("mobi", "azw", "azw3"):
        from .services import mobi_to_pdf
        return mobi_to_pdf(input_path, output_dir, options)

    elif ext in ("fb2", "lit"):
        return _libreoffice_convert(input_path, output_dir, "pdf")

    raise ValueError(f"Unsupported ebook format: {ext}")

def openoffice_to_pdf(input_path, output_dir, options, password=''):
    return _libreoffice_convert(input_path, output_dir, 'pdf')


def iwork_to_pdf(
    input_path: str,
    output_dir: str,
    options: Dict,
    password: str = "",
) -> Tuple[str, str]:
    """
    Convert Apple iWork files to PDF on Linux/Ubuntu.

    Supported:
        .pages
        .numbers
        .key

    iWork files are ZIP/package containers.

    Strategy:
        1. Extract embedded preview.pdf when available.
        2. Otherwise search for preview images.
        3. Convert preview images into a valid PDF.
        4. Never return an empty PDF.
        5. LibreOffice is NOT used because LibreOffice does not
           reliably support native Apple iWork formats.
    """

    import io
    import os
    import zipfile
    import tempfile
    import shutil

    from PIL import Image as PILImage

    # ------------------------------------------------------------
    # Validate input
    # ------------------------------------------------------------

    if not input_path:
        raise ValueError("Input file path is required.")

    if not os.path.isfile(input_path):
        raise FileNotFoundError(
            f"iWork input file does not exist: {input_path}"
        )

    # ------------------------------------------------------------
    # Validate extension
    # ------------------------------------------------------------

    extension = os.path.splitext(input_path)[1].lower()

    supported = {
        ".pages",
        ".numbers",
        ".key",
    }

    if extension not in supported:
        raise ValueError(
            f"Unsupported iWork format: {extension}. "
            f"Supported formats: .pages, .numbers, .key"
        )

    # ------------------------------------------------------------
    # Prepare output
    # ------------------------------------------------------------

    os.makedirs(output_dir, exist_ok=True)

    base_name = os.path.splitext(
        os.path.basename(input_path)
    )[0]

    output_filename = f"{base_name}.pdf"
    output_path = os.path.join(
        output_dir,
        output_filename
    )

    logger.info(
        "Starting iWork conversion: input=%s type=%s",
        input_path,
        extension,
    )

    # ------------------------------------------------------------
    # iWork files are ZIP containers
    # ------------------------------------------------------------

    if not zipfile.is_zipfile(input_path):
        raise RuntimeError(
            f"{extension} file is not a valid iWork ZIP/package."
        )

    # ------------------------------------------------------------
    # Open package
    # ------------------------------------------------------------

    with zipfile.ZipFile(input_path, "r") as zf:

        names = zf.namelist()

        logger.info(
            "iWork package contains %s files",
            len(names),
        )

        # ========================================================
        # STEP 1
        # Search for embedded PDF preview
        # ========================================================

        pdf_candidates = []

        for name in names:
            if name.endswith("/"):
                continue

            lower = name.lower()

            if not lower.endswith(".pdf"):
                continue

            score = 0

            # Prefer preview.pdf
            if "preview.pdf" in lower:
                score += 100

            # Other preview-related files
            if "preview" in lower:
                score += 50

            # QuickLook preview
            if "quicklook" in lower:
                score += 40

            pdf_candidates.append(
                (score, name)
            )

        pdf_candidates.sort(
            key=lambda item: item[0],
            reverse=True,
        )

        logger.info(
            "Found %s PDF candidates inside iWork package",
            len(pdf_candidates),
        )

        for _, pdf_name in pdf_candidates:

            try:
                pdf_data = zf.read(pdf_name)

                # Basic PDF validation
                if not pdf_data.startswith(b"%PDF-"):
                    continue

                if len(pdf_data) < 100:
                    continue

                with open(
                    output_path,
                    "wb",
                ) as output_file:
                    output_file.write(pdf_data)

                final_size = os.path.getsize(
                    output_path
                )

                if final_size <= 0:
                    continue

                logger.info(
                    "iWork PDF preview extracted: %s -> %s (%s bytes)",
                    pdf_name,
                    output_path,
                    final_size,
                )

                return (
                    output_path,
                    output_filename,
                )

            except Exception as exc:
                logger.warning(
                    "Unable to use embedded PDF %s: %s",
                    pdf_name,
                    exc,
                )

        # ========================================================
        # STEP 2
        # Search for preview images
        # ========================================================

        image_extensions = (
            ".jpg",
            ".jpeg",
            ".png",
            ".webp",
            ".tif",
            ".tiff",
        )

        image_candidates = []

        for name in names:

            if name.endswith("/"):
                continue

            lower = name.lower()

            if not lower.endswith(image_extensions):
                continue

            score = 0

            # Preview images are preferred
            if "preview" in lower:
                score += 100

            if "quicklook" in lower:
                score += 80

            if "thumbnail" in lower:
                score += 50

            # Avoid obvious icons
            if "icon" in lower:
                score -= 100

            image_candidates.append(
                (score, name)
            )

        image_candidates.sort(
            key=lambda item: item[0],
            reverse=True,
        )

        logger.info(
            "Found %s image candidates inside iWork package",
            len(image_candidates),
        )

        # ========================================================
        # STEP 3
        # Convert preview images to PDF
        # ========================================================

        images = []

        for score, image_name in image_candidates:

            # Ignore very low-value files
            if score < 0:
                continue

            try:
                image_data = zf.read(image_name)

                if not image_data:
                    continue

                image = PILImage.open(
                    io.BytesIO(image_data)
                )

                # Force decode while ZIP is open
                image.load()

                # Ignore tiny images/icons
                if image.width < 200 or image.height < 200:
                    continue

                # Convert to RGB for PDF
                if image.mode != "RGB":
                    if image.mode in (
                        "RGBA",
                        "LA",
                    ):
                        background = PILImage.new(
                            "RGB",
                            image.size,
                            "white",
                        )

                        if image.mode == "RGBA":
                            background.paste(
                                image,
                                mask=image.getchannel(
                                    "A"
                                ),
                            )
                        else:
                            background.paste(
                                image,
                                mask=image.getchannel(
                                    "A"
                                ),
                            )

                        image = background

                    else:
                        image = image.convert(
                            "RGB"
                        )

                images.append(
                    image.copy()
                )

                logger.info(
                    "Using iWork preview image: %s (%sx%s)",
                    image_name,
                    image.width,
                    image.height,
                )

                # For safety, use the best preview
                # rather than creating huge PDFs from
                # internal assets.
                if len(images) >= 20:
                    break

            except Exception as exc:
                logger.debug(
                    "Skipping iWork image %s: %s",
                    image_name,
                    exc,
                )

        # ========================================================
        # STEP 4
        # Create PDF from preview images
        # ========================================================

        if images:

            try:
                first_image = images[0]

                if len(images) == 1:
                    first_image.save(
                        output_path,
                        "PDF",
                        resolution=150.0,
                    )

                else:
                    first_image.save(
                        output_path,
                        "PDF",
                        resolution=150.0,
                        save_all=True,
                        append_images=images[1:],
                    )

                # Free image memory
                for image in images:
                    try:
                        image.close()
                    except Exception:
                        pass

                # Validate
                if not os.path.isfile(
                    output_path
                ):
                    raise RuntimeError(
                        "Image conversion did not create PDF."
                    )

                final_size = os.path.getsize(
                    output_path
                )

                if final_size <= 0:
                    raise RuntimeError(
                        "Generated iWork PDF is empty."
                    )

                # Validate PDF signature
                with open(
                    output_path,
                    "rb",
                ) as pdf_file:
                    header = pdf_file.read(5)

                if header != b"%PDF-":
                    raise RuntimeError(
                        "Generated file is not a valid PDF."
                    )

                logger.info(
                    "iWork preview image conversion successful: "
                    "%s -> %s (%s bytes)",
                    input_path,
                    output_path,
                    final_size,
                )

                return (
                    output_path,
                    output_filename,
                )

            except Exception as exc:
                # Don't leave broken output
                try:
                    if os.path.exists(output_path):
                        os.remove(output_path)
                except Exception:
                    pass

                raise RuntimeError(
                    f"Unable to create PDF from iWork preview: {exc}"
                ) from exc

    # ============================================================
    # Nothing usable found
    # ============================================================

    raise RuntimeError(
        f"Unable to convert {extension} file on Linux. "
        "The iWork package contains neither an embedded PDF "
        "preview nor a usable preview image. "
        "Native full-fidelity Apple iWork rendering requires "
        "Apple Pages/Numbers/Keynote or another compatible "
        "iWork rendering engine."
    )
def publisher_to_pdf(input_path, output_dir, options, password=''):
    return _libreoffice_convert(input_path, output_dir, 'pdf')


def autocad_to_pdf(input_path, output_dir, options, password=''):
    """
    Convert CAD/BIM/3D drawing formats to PDF using Aspose.CAD.

    Supported input formats:
        DWG, DWT, DXF,
        DGN,
        DWF, DWFx,
        IFC,
        STL,
        STEP, STP,
        IGES, IGS,
        PLT, HPGL,
        3DS,
        DAE

    PDF input:
        PDF is already the target format and is copied unchanged.

    Returns:
        Tuple[str, str]: (output_path, output_filename)
    """

    import os
    import shutil

    from apps.common.file_utils import ensure_dir

    ensure_dir(output_dir)

    base_name = os.path.splitext(os.path.basename(input_path))[0]
    ext = os.path.splitext(input_path)[1].lower().lstrip('.')

    output_filename = f'{base_name}.pdf'
    output_path = os.path.join(output_dir, output_filename)

    # ---------------------------------------------------------
    # Supported formats
    # ---------------------------------------------------------

    supported_formats = {
        'dwg',
        'dwt',
        'dxf',
        'dgn',
        'dwf',
        'dwfx',
        'ifc',
        'stl',
        'step',
        'stp',
        'iges',
        'igs',
        'plt',
        'hpgl',
        '3ds',
        'dae',
    }

    # ---------------------------------------------------------
    # PDF input
    # ---------------------------------------------------------

    if ext == 'pdf':
        logger.info(
            f'Input is already PDF, copying directly: {input_path}'
        )

        shutil.copy2(input_path, output_path)

        if not os.path.exists(output_path):
            raise RuntimeError(
                'Failed to create PDF output file.'
            )

        return output_path, output_filename

    # ---------------------------------------------------------
    # Validate format
    # ---------------------------------------------------------

    if ext not in supported_formats:
        raise ValueError(
            f'Unsupported CAD/BIM format: .{ext}'
        )

    # ---------------------------------------------------------
    # Page settings
    # ---------------------------------------------------------

    page_size = str(
        options.get('page_size', 'a3')
    ).lower()

    page_sizes = {
        'a0': (3359.0, 4742.0),
        'a1': (2384.0, 3359.0),
        'a2': (1684.0, 2384.0),
        'a3': (1191.0, 1684.0),
        'a4': (842.0, 1191.0),
        'letter': (1024.0, 1280.0),
        'legal': (1024.0, 1707.0),
        'tabloid': (1707.0, 1280.0),
    }

    page_width, page_height = page_sizes.get(
        page_size,
        page_sizes['a3']
    )

    # ---------------------------------------------------------
    # Import Aspose.CAD only when required
    # ---------------------------------------------------------

    try:
        from aspose.cad import Image
        from aspose.cad.imageoptions import (
            PdfOptions,
            CadRasterizationOptions,
        )
    except ImportError as exc:
        raise RuntimeError(
            'Aspose.CAD is not installed correctly.'
        ) from exc

    logger.info(
        f'Loading CAD/BIM file: {input_path} '
        f'(format=.{ext})'
    )

    cad_image = None

    try:
        # -----------------------------------------------------
        # Load source
        # -----------------------------------------------------

        cad_image = Image.load(input_path)

        logger.info(
            f'Loaded .{ext} successfully'
        )

        # -----------------------------------------------------
        # Rasterization options
        # -----------------------------------------------------

        rasterization_options = CadRasterizationOptions()

        rasterization_options.page_width = page_width
        rasterization_options.page_height = page_height

        # -----------------------------------------------------
        # Layout handling
        # -----------------------------------------------------

        requested_layout = options.get('layout')

        if requested_layout:
            rasterization_options.layouts = [
                str(requested_layout)
            ]

        # -----------------------------------------------------
        # Background
        # -----------------------------------------------------

        if hasattr(rasterization_options, 'background_color'):
            try:
                from aspose.pydrawing import Color

                rasterization_options.background_color = (
                    Color.white
                )
            except Exception:
                pass

        # -----------------------------------------------------
        # PDF options
        # -----------------------------------------------------

        pdf_options = PdfOptions()

        pdf_options.vector_rasterization_options = (
            rasterization_options
        )

        # -----------------------------------------------------
        # Convert
        # -----------------------------------------------------

        logger.info(
            f'Converting .{ext} -> PDF '
            f'(page_size={page_size}, '
            f'{page_width}x{page_height})'
        )

        cad_image.save(
            output_path,
            pdf_options
        )

        # -----------------------------------------------------
        # Validate output
        # -----------------------------------------------------

        if not os.path.exists(output_path):
            raise RuntimeError(
                'Aspose.CAD did not produce a PDF file.'
            )

        output_size = os.path.getsize(output_path)

        if output_size <= 0:
            raise RuntimeError(
                'Aspose.CAD produced an empty PDF file.'
            )

        logger.info(
            f'CAD conversion complete: '
            f'{input_path} -> {output_path} '
            f'({output_size} bytes)'
        )

        return output_path, output_filename

    except Exception as exc:
        logger.exception(
            f'CAD -> PDF conversion failed '
            f'for .{ext}: {input_path}'
        )

        # Remove incomplete output
        if os.path.exists(output_path):
            try:
                os.remove(output_path)
            except OSError:
                pass

        raise RuntimeError(
            f'Failed to convert .{ext.upper()} to PDF: {exc}'
        ) from exc

    finally:
        # Release Aspose native resources
        if cad_image is not None:
            try:
                cad_image.dispose()
            except Exception:
                try:
                    cad_image.close()
                except Exception:
                    pass


def dicom_to_pdf(input_path, output_dir, options, password=''):
    """Convert DICOM medical image to PDF."""
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    output_filename = f'{base_name}.pdf'
    output_path = os.path.join(output_dir, output_filename)

    try:
        import pydicom
        import numpy as np
        from PIL import Image

        ds = pydicom.dcmread(input_path)
        pixel_data = ds.pixel_array

        print("SOP:", ds.SOPClassUID)
        print("Transfer:", ds.file_meta.TransferSyntaxUID)
        print("Shape:", pixel_data.shape)
        print("dtype:", pixel_data.dtype)
        print("Rows:", ds.Rows)
        print("Columns:", ds.Columns)
        print("Samples:", getattr(ds, "SamplesPerPixel", None))
        print("Frames:", getattr(ds, "NumberOfFrames", 1))

        pixel_data = (
            (pixel_data - pixel_data.min())
            / (pixel_data.max() - pixel_data.min())
            * 255
        ).astype(np.uint8)

        if pixel_data.ndim == 3:
            pixel_data = pixel_data[0]

        pixel_data = np.squeeze(pixel_data)

        print("Final shape:", pixel_data.shape)

        img = Image.fromarray(pixel_data)

        if img.mode != "RGB":
            img = img.convert("RGB")

        img.save(output_path, "PDF", resolution=300.0)
        img.close()

        return output_path, output_filename

    except ImportError:
        raise RuntimeError("pydicom not installed: pip install pydicom numpy pillow")

def batch_pdf_converter(file_paths, output_dir, options):
    """Convert multiple files to PDF and package as ZIP."""
    pdf_files = []
    for fpath in file_paths:
        try:
            pdf_path, pdf_name = pdf_converter(fpath, output_dir, options)
            pdf_files.append((pdf_path, pdf_name))
        except Exception as e:
            logger.warning(f'Failed to convert {fpath}: {e}')
    if not pdf_files:
        raise RuntimeError('No files could be converted to PDF')
    if len(pdf_files) == 1:
        return pdf_files[0][0], pdf_files[0][1]
    output_filename = 'batch_converted.zip'
    output_path = os.path.join(output_dir, output_filename)
    with zipfile.ZipFile(output_path, 'w', zipfile.ZIP_DEFLATED) as zf:
        for fpath, fname in pdf_files:
            zf.write(fpath, fname)
    for fpath, _ in pdf_files:
        os.remove(fpath)
    return output_path, output_filename


def zip_to_pdf(input_path, output_dir, options, password=''):
    """Extract images from a ZIP file and combine into a single PDF."""
    from PIL import Image
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    output_filename = f'{base_name}_combined.pdf'
    output_path = os.path.join(output_dir, output_filename)
    image_exts = {'.jpg', '.jpeg', '.png', '.webp', '.bmp', '.tiff', '.tif', '.gif'}
    temp_dir = os.path.join(output_dir, '_zip_extracted')
    os.makedirs(temp_dir, exist_ok=True)
    with zipfile.ZipFile(input_path, 'r') as zf:
        zf.extractall(temp_dir)
    images = []
    for root, dirs, files in os.walk(temp_dir):
        for f in sorted(files):
            if os.path.splitext(f)[1].lower() in image_exts:
                images.append(os.path.join(root, f))
    if not images:
        shutil.rmtree(temp_dir, ignore_errors=True)
        raise RuntimeError('No images found in ZIP file')
    image_list = []
    for img_path in images:
        img = Image.open(img_path)
        if img.mode in ('RGBA', 'P', 'CMYK'):
            bg = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'P':
                img = img.convert('RGBA')
            bg.paste(img, mask=img.split()[-1] if 'A' in img.mode else None)
            img = bg
        elif img.mode != 'RGB':
            img = img.convert('RGB')
        image_list.append(img)
    image_list[0].save(output_path, 'PDF', save_all=True, append_images=image_list[1:], resolution=300.0)
    for img in image_list:
        img.close()
    shutil.rmtree(temp_dir, ignore_errors=True)
    return output_path, output_filename