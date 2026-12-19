# Phew

A calm helper for credit card debt and spending, shared as a Claude plugin.

## Where things live

- `skills/start/SKILL.md`: what Phew says and asks in the chat.
- `skills/start/scripts/`: the payoff math (`payoff.py`), the spending math (`budget.py`), and `make_page.py`, which puts a person's plan into the page.
- `page/`: the kept page, in small parts. `words.js` holds every word, `look/` the colors and layout, `screens/` each screen, `scripts/` the drawing and moving between screens, `fonts/` the fonts.
- `examples/sample-household.json`: a made up household for testing.

## How to change the page

1. Edit one part in `page/`.
2. Run `python3 page/build.py`.
3. Test: `python3 skills/start/scripts/make_page.py examples/sample-household.json /tmp/test.html`, then open it.

Never edit `skills/start/scripts/page.html` by hand. It is built from `page/`.

## Rules

- Phew holds no personal data. Test with the made up household only.
- Plain words and a calm tone, as in `SKILL.md`. No dashes, no hyphens inside words.
