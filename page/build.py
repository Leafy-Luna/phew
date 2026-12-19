"""Builds the page a person keeps from the small parts in this folder.

Usage: python3 page/build.py

Edit a part (a word in words.js, a color in look/, one screen in screens/),
then run this. It joins the parts, following frame.html, and writes
skills/start/scripts/page.html. Never edit that file by hand.

Inside any part, {{path}} pulls in another part, and {{font: path}}
pulls in a font file, packed so the page needs no internet.
"""
import base64
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "skills", "start", "scripts", "page.html")
PULL = re.compile(r"\{\{(font: )?([\w./-]+)\}\}")


def part(path):
    with open(os.path.join(HERE, path)) as f:
        return f.read()


def fill(text):
    def swap(m):
        if m.group(1):
            with open(os.path.join(HERE, m.group(2)), "rb") as f:
                return base64.b64encode(f.read()).decode()
        return fill(part(m.group(2))).rstrip("\n") if m.group(2).endswith(".svg") else fill(part(m.group(2)))
    return PULL.sub(swap, text)


def build():
    page = fill(part("frame.html"))
    with open(OUT, "w") as f:
        f.write(page)
    return os.path.normpath(OUT)


if __name__ == "__main__":
    print(build())
