"""Check Learncraft's portable package. Requires Python 3.8 or newer."""
import argparse
import json
import re
from pathlib import Path
from urllib.parse import unquote, urlsplit


def read_manifest(text):
    """Read this project's YAML subset: simple keys and JSON string scalars."""
    root = {}
    current = root
    line_pattern = re.compile(r'(  )?([a-z][a-z0-9_-]*):(?: (.+))?')
    for line in text.splitlines():
        if not line.strip() or line.lstrip().startswith('#'):
            continue
        match = line_pattern.fullmatch(line)
        if not match:
            raise ValueError(f"Invalid manifest line: {line}")
        indent, key, raw = match.groups()
        if not indent:
            current = root
        elif current is root or raw is None:
            raise ValueError(f"Unexpected indentation or nesting: {line}")
        if key in current:
            raise ValueError(f"Duplicate manifest key: {key}")
        if raw is None:
            root[key] = {}
            current = root[key]
        elif raw.startswith('"'):
            value = json.loads(raw)
            if not isinstance(value, str):
                raise ValueError(f"Expected string: {line}")
            current[key] = value
        elif re.fullmatch(r'[A-Za-z][A-Za-z0-9-]*', raw):
            current[key] = raw
        else:
            raise ValueError(f"Expected a plain identifier or double-quoted string: {line}")
    return root


def local_links(markdown):
    pattern = r'!?\[[^\]\n]*\]\((?:<([^>\n]+)>|([^()\s]+))\)'
    for bracketed, bare in re.findall(pattern, markdown):
        destination = urlsplit(bracketed or bare)
        if not (destination.scheme or destination.netloc) and destination.path:
            yield unquote(destination.path)


def check_links(base):
    errors = []
    for file in sorted(base.rglob('*.md')):
        if '.git' in file.relative_to(base).parts:
            continue
        for link in local_links(file.read_text(encoding='utf-8')):
            destination = (file.parent / link).resolve()
            if base not in (destination, *destination.parents) or not destination.exists():
                errors.append(f"{file.relative_to(base)}: invalid local link {link!r}")
    return errors


def validate(skill):
    errors = []
    entry = skill / 'SKILL.md'
    try:
        lines = entry.read_text(encoding='utf-8').splitlines()
        if not lines or lines[0] != '---' or '---' not in lines[1:]:
            raise ValueError("Missing YAML frontmatter delimiters")
        end = lines.index('---', 1)
        manifest = read_manifest('\n'.join(lines[1:end]))
        body = '\n'.join(lines[end + 1:])
        name = manifest.get('name')
        if not isinstance(name, str) or not re.fullmatch(r'(?=.{1,64}$)[a-z0-9]+(?:-[a-z0-9]+)*', name) or name != skill.name:
            errors.append("name must use 1–64 lowercase letters, digits and single hyphens and match the directory")
        description = manifest.get('description')
        if not isinstance(description, str) or not 1 <= len(description.strip()) <= 1024:
            errors.append("description must contain 1–1024 characters")
        if set(manifest) != {'name', 'description', 'license', 'metadata'} or manifest.get('license') != 'MIT':
            errors.append("Expected the four Learncraft frontmatter fields and MIT license")
        metadata = manifest.get('metadata')
        if not isinstance(metadata, dict) or not isinstance(metadata.get('version'), str) or not re.fullmatch(r'\d+\.\d+\.\d+', metadata['version']):
            errors.append("metadata.version must be a semantic version string")
        if not body.strip() or len(lines) > 500 or 'TODO' in body:
            errors.append("SKILL.md must have finished instructions within 500 lines")
        links = set(local_links(body))
        for reference in sorted((skill / 'references').glob('*.md')):
            if reference.relative_to(skill).as_posix() not in links:
                errors.append(f"{reference.name}: not discoverable from SKILL.md")
    except (ValueError, OSError) as exc:
        errors.append(f"SKILL.md: {exc}")

    try:
        config = read_manifest((skill / 'agents' / 'openai.yaml').read_text(encoding='utf-8'))
        interface = config.get('interface')
        expected = {'display_name', 'short_description', 'default_prompt'}
        if set(config) != {'interface'} or not isinstance(interface, dict) or set(interface) != expected:
            raise ValueError("expected the three interface fields and no required dependencies")
        if not all(isinstance(value, str) and value.strip() for value in interface.values()):
            raise ValueError("interface strings must be nonempty")
        if not 25 <= len(interface['short_description']) <= 64:
            errors.append("agents/openai.yaml: short_description must contain 25–64 characters")
        if not re.search(r'\$learncraft(?![\w-])', interface['default_prompt']):
            errors.append("agents/openai.yaml: default_prompt must mention $learncraft")
    except (ValueError, OSError) as exc:
        errors.append(f"agents/openai.yaml: {exc}")

    if not (skill / 'LICENSE').is_file():
        errors.append("Missing bundled MIT license")
    return errors + check_links(skill)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('skill', nargs='?', type=Path, default=Path(__file__).resolve().parents[1])
    options = parser.parse_args()
    errors = validate(options.skill.resolve())
    for error in errors:
        print(error)
    if errors:
        return 1
    print("Learncraft package checks passed.")
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
