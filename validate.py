
from pathlib import Path

def validate_website():
    file_path = Path("index.html")

    if not file_path.exists():
        raise FileNotFoundError("index.html is missing!")

    content = file_path.read_text(encoding="utf-8")

    required_items = [
        "<html",
        "<title>",
        "CloudDeploy",
        "Version 1.0"
    ]

    for item in required_items:
        if item not in content:
            raise ValueError(f"Missing required content: {item}")

    print("SUCCESS: Website validation passed!")

if __name__ == "__main__":
    validate_website()
