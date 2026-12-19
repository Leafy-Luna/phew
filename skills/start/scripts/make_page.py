"""Makes the page a person keeps. Holds no personal data itself.

Usage: python3 make_page.py household.json out.html

Runs the payoff plan and the budget, puts the results into page.html
and writes one file that opens in any browser, with no internet needed.
"""
import json
import os
import random
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import budget  # noqa: E402
import payoff  # noqa: E402


def make(household_path, out_path):
    with open(household_path) as f:
        h = json.load(f)
    # First page ever: the favorite opener. After that, one picked at random.
    data = {"plan": payoff.plan(h), "opener": random.randrange(1000) if os.path.exists(out_path) else 0}
    plan_order = data["plan"]["highest_rate_first"]["order"]
    if plan_order:
        first = next(c for c in h["cards"] if c["name"] == plan_order[0]["card"])
        data["firstBalance"] = float(first["balance"])
    data["household"] = h  # so the page can bring their numbers back next time
    if "spending" in h:
        data["budget"] = budget.budget(h)
    with open(os.path.join(HERE, "page.html")) as f:
        page = f.read()
    blob = json.dumps(data).replace("</", "<\\/")
    page = page.replace("/*PHEW_DATA*/null", blob)
    with open(out_path, "w") as f:
        f.write(page)
    return out_path


if __name__ == "__main__":
    print(make(sys.argv[1], sys.argv[2]))
