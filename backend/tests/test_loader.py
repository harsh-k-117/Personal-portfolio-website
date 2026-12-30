
from app.rag.loader import load_knowledge_base


def test_load_knowledge_base():
    knowledge = load_knowledge_base()

    for filename, data in knowledge.items():
        print(f"{filename}: Loaded successfully")

    assert len(knowledge) == 6


if __name__ == "__main__":
    test_load_knowledge_base()
