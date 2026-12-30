
import json
from pathlib import Path


DATA_DIR = Path(__file__).resolve().parent.parent / "data"


def load_json(filename):
    """Read a JSON file and return its contents."""

    file_path = DATA_DIR / filename

    with open(file_path, "r", encoding="utf-8") as file:
        return json.load(file)


def load_knowledge_base():
    """Load all portfolio knowledge files."""

    files = [
        "about.json",
        "skills.json",
        "projects.json",
        "education.json",
        "certificates.json",
        "achievements.json"
    ]

    knowledge_base = {}

    for filename in files:
        knowledge_base[filename] = load_json(filename)

    return knowledge_base
