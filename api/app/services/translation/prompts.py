import json

from app.services.translation.glossary import GLOSSARY


def build_translation_system_prompt() -> str:
    return (
        "You translate Simplified Chinese website copy into concise, natural English. "
        "Do not invent facts. Keep names and glossary terms consistent. "
        "If the source includes HTML, preserve the HTML structure and only translate the text nodes."
    )


def build_batch_translation_user_prompt(source: dict[str, str]) -> str:
    glossary_lines = "\n".join(f"- {source_text} => {target_text}" for source_text, target_text in GLOSSARY.items())
    source_json = json.dumps(source, ensure_ascii=False, indent=2)
    return (
        "Translate every Simplified Chinese value in the JSON object below into natural English.\n"
        "Return a JSON object only.\n"
        "Keep the exact same keys.\n"
        "Every value must stay a string.\n"
        "Do not add extra keys, comments, or markdown fences.\n\n"
        f"Glossary:\n{glossary_lines}\n\n"
        f"Source JSON:\n{source_json}"
    )
