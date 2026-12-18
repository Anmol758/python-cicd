
from pathlib import Path
import sys

REQUIRED_FILES = [
    "index.html",
    "style.css",
    "script.js"
]

REQUIRED_CONTENT = [
    "Anmol",
    "Gajbhiye",
    "About Me",
    "Technical Skills",
    "Featured Projects",
    "Experience",
    "Education",
    "Get In Touch"
]


def validate_website():
    print("Starting portfolio website validation...")

    for filename in REQUIRED_FILES:
        file_path = Path(filename)

        if not file_path.exists():
            print(f"FAILED: {filename} is missing.")
            sys.exit(1)

        if file_path.stat().st_size == 0:
            print(f"FAILED: {filename} is empty.")
            sys.exit(1)

        print(f"PASSED: {filename} exists.")

    html = Path("index.html").read_text(encoding="utf-8")

    for item in REQUIRED_CONTENT:
        if item not in html:
            print(f"FAILED: Required content missing: {item}")
            sys.exit(1)

    if 'href="style.css"' not in html:
        print("FAILED: CSS file is not linked.")
        sys.exit(1)

    if 'src="script.js"' not in html:
        print("FAILED: JavaScript file is not linked.")
        sys.exit(1)

    print("--------------------------------")
    print("SUCCESS: All validation checks passed!")
    print("Portfolio is ready for deployment.")


if __name__ == "__main__":
    validate_website()
