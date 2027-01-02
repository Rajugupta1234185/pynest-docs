"""Generate the PyNest public export index from the framework source tree."""

from __future__ import annotations

import argparse
import ast
from pathlib import Path


def exported_names(source: Path) -> list[tuple[str, list[str]]]:
    text = source.read_text(encoding="utf-8")
    tree = ast.parse(text)
    exports = next(
        node.value
        for node in tree.body
        if isinstance(node, ast.Assign)
        and any(isinstance(target, ast.Name) and target.id == "__all__" for target in node.targets)
        and isinstance(node.value, (ast.List, ast.Tuple))
    )
    lines = text.splitlines()
    groups: dict[str, list[str]] = {}
    group_for_line: list[tuple[int, str]] = []
    current_group = "Public exports"
    inside_exports = False
    for line_number, line in enumerate(lines, start=1):
        if line.strip().startswith("__all__ ="):
            inside_exports = True
        if inside_exports and line.strip().startswith("# "):
            current_group = line.strip()[2:]
            group_for_line.append((line_number, current_group))

    for node in exports.elts:
        if not isinstance(node, ast.Constant) or not isinstance(node.value, str):
            continue
        group = "Public exports"
        for line_number, candidate in group_for_line:
            if line_number < node.lineno:
                group = candidate
            else:
                break
        groups.setdefault(group, []).append(node.value)

    return list(groups.items())


def render(groups: list[tuple[str, list[str]]]) -> str:
    tick = chr(96)
    sections = [
        "---",
        "title: Public API exports",
        "description: The names exported from the top-level pynest package, generated from the framework source.",
        "---",
        "",
        "This reference index is generated from the package's public " + tick + "__all__" + tick + " list in " + tick + "pynest/__init__.py" + tick + ". It records names that can be imported from " + tick + "pynest" + tick + "; it does not imply that every name is a stable low-level extension point.",
        "",
        "For behavior and examples, follow the linked feature guides. Regenerate this page after changing the public export list:",
        "",
        "    python scripts/generate-api-reference.py",
        "",
    ]
    for group, names in groups:
        sections.extend([f"## {group}", "", "| Export | Import |", "| --- | --- |"])
        for name in names:
            sections.append(f"| {tick}{name}{tick} | {tick}from pynest import {name}{tick} |")
        sections.append("")
    sections.extend([
        "## Django integration",
        "",
        "The Django bridge is optional and is imported from " + tick + "pynest.integrations.django" + tick + ", not from the package root.",
        "",
        "| Export | Import |",
        "| --- | --- |",
        "| " + tick + "DjangoApplication" + tick + " | " + tick + "from pynest.integrations.django import DjangoApplication" + tick + " |",
        "| " + tick + "create_django_app" + tick + " | " + tick + "from pynest.integrations.django import create_django_app" + tick + " |",
        "",
        "See [Django integration](/docs/integrations/django) for its optional dependency and request boundaries.",
        "",
    ])
    return "\n".join(sections)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--source",
        type=Path,
        help="Path to pynest/__init__.py (defaults to the sibling framework checkout).",
    )
    parser.add_argument(
        "--output",
        type=Path,
        help="Output MDX file (defaults to content/docs/api-reference/public-exports.mdx).",
    )
    args = parser.parse_args()

    docs_root = Path(__file__).resolve().parents[1]
    framework_root = docs_root.parent / "pynest" / "pynest-framework" / "src" / "pynest"
    source = args.source or framework_root / "__init__.py"
    output = args.output or docs_root / "content" / "docs" / "api-reference" / "public-exports.mdx"

    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(render(exported_names(source)), encoding="utf-8", newline="\n")
    print(f"Generated {output} from {source}")


if __name__ == "__main__":
    main()
