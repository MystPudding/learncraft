import json
import re
import shutil
import sys
import tempfile
import unittest
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / 'skills' / 'learncraft'
sys.path.insert(0, str(SKILL / 'scripts'))
from validate_skill import check_links, read_manifest, validate


class LabHTML(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.urls = []
        self.label_targets = []
        self.inline_scripts = 0

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'label' and 'for' in attrs:
            self.label_targets.append(attrs['for'])
        if tag == 'script' and 'src' not in attrs:
            self.inline_scripts += 1
        for attribute in ('src', 'href', 'srcset', 'action', 'poster'):
            if attribute in attrs:
                self.urls.append(attrs[attribute])


class StructureTests(unittest.TestCase):
    def test_package(self):
        self.assertEqual(validate(SKILL), [])

    def test_all_local_markdown_links(self):
        self.assertEqual(check_links(ROOT), [])

    def test_manifest_parser_rejects_duplicate_keys(self):
        with self.assertRaises(ValueError):
            read_manifest('name: learncraft\nname: other')
        with self.assertRaises(ValueError):
            read_manifest('interface:\n  display_name: "bad')

    def test_detached_copy(self):
        with tempfile.TemporaryDirectory() as directory:
            destination = Path(directory) / '.agents' / 'skills' / 'learncraft'
            shutil.copytree(SKILL, destination, ignore=shutil.ignore_patterns('__pycache__'))
            self.assertEqual(validate(destination), [])
            self.assertEqual((destination / 'LICENSE').read_bytes(), (ROOT / 'LICENSE').read_bytes())

    def test_exercise_artifacts_are_standalone(self):
        expected = [
            SKILL / 'assets' / 'templates' / 'local-lab.html',
            ROOT / 'examples' / 'physics' / 'feedback-lab.html',
            ROOT / 'examples' / 'computer-science' / 'recursion-lab.html',
        ]
        self.assertEqual(set(ROOT.rglob('*.html')), set(expected))
        for file in expected:
            with self.subTest(file=file.name):
                source = file.read_text(encoding='utf-8')
                lab = LabHTML()
                lab.feed(source)
                self.assertEqual(lab.urls, [])
                self.assertEqual(lab.inline_scripts, 1)
                self.assertEqual(len(lab.ids), len(set(lab.ids)))
                self.assertTrue(set(lab.label_targets).issubset(lab.ids))
                self.assertIn('<noscript>', source)
                self.assertNotRegex(source, r'(?i)https?://|@import|url\s*\(|\b(fetch|XMLHttpRequest|WebSocket|sendBeacon)\s*\(')

    def test_eval_case_integrity(self):
        evals = ROOT / 'tests' / 'evals'
        cases = json.loads((evals / 'cases.json').read_text(encoding='utf-8'))
        self.assertGreaterEqual(len(cases), 12)
        self.assertEqual(len({case['id'] for case in cases}), len(cases))
        dimensions = {'accuracy', 'causality', 'prerequisites', 'analogy', 'source',
                      'load', 'visual', 'interaction', 'repair', 'transfer'}
        self.assertEqual({key for case in cases for key in case['dimensions']}, dimensions)
        for case in cases:
            with self.subTest(case=case['id']):
                turns = case['prompt'] if isinstance(case['prompt'], list) else [case['prompt']]
                self.assertTrue(all(isinstance(turn, str) and turn.strip() for turn in turns))
                self.assertTrue(case['must'] and all(assertion.strip() for assertion in case['must']))
                self.assertTrue(case['route'])
                if 'fixture' in case:
                    file = (evals / case['fixture']).resolve()
                    self.assertIn(ROOT / 'tests' / 'fixtures', file.parents)
                    self.assertTrue(file.is_file())

    def test_readme_install_points_to_packaged_entrypoint(self):
        for name in ('README.md', 'README.zh-CN.md'):
            with self.subTest(readme=name):
                source = (ROOT / name).read_text(encoding='utf-8')
                self.assertIn('skills/learncraft/SKILL.md', source)
                self.assertIn('.agents/skills', source)
                self.assertIn('$learncraft', source)
                self.assertNotRegex(source, re.compile(r'npx skills add|git clone', re.I))


if __name__ == '__main__':
    unittest.main()
