"""Spending budget for Phew. Holds no personal data: it reads one household file.

Usage: python3 budget.py household.json

The household file's "spending" holds each category with what it costs now
and the monthly cap the person chose, plus a cushion for surprises.
Prints JSON only. Claude turns it into calm words.
"""
import json
import sys


def budget(h):
    s = h["spending"]
    rows = sorted(({"category": k, "now": float(v["now"]), "cap": float(v["cap"]),
                    "freed": round(float(v["now"]) - float(v["cap"]), 2)}
                   for k, v in s["categories"].items()), key=lambda r: -r["now"])
    now = round(sum(r["now"] for r in rows), 2)
    cap = round(sum(r["cap"] for r in rows), 2)
    cushion = float(s.get("cushion", 0))
    out = {"categories": rows, "now_total": now, "cap_total": cap, "cushion": cushion,
           "plan_total": round(cap + cushion, 2),
           # What their trims free up: each category that went down, by how much.
           "freed_each_month": round(sum(max(r["freed"], 0) for r in rows), 2)}
    if "income" in h:
        bills = sum(float(v) for v in h.get("bills", {}).values())
        out["income"] = float(h["income"])
        out["bills"] = round(bills, 2)
        out["left_for_cards"] = round(out["income"] - bills - out["plan_total"], 2)
    return out


if __name__ == "__main__":
    with open(sys.argv[1]) as f:
        print(json.dumps(budget(json.load(f)), indent=2))
