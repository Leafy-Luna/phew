"""Card payoff plan for Phew. Holds no personal data: it reads one household file.

Usage: python3 payoff.py household.json

Each month every card grows by its interest, every card gets its minimum, and
whatever is left of the monthly amount for cards goes to one card at a time.
Two ways are compared: highest rate first and smallest balance first.
New spending is assumed to be paid in full each month, so it is left out.
Prints JSON only. Claude turns it into calm words.
"""
import copy
import json
import sys

MIN_PERCENT = 1.0   # minimum payment: interest plus 1% of the balance
MIN_FLOOR = 35.0    # and never less than $35 (or the whole balance, if smaller)
MAX_MONTHS = 600


def month_add(ym, n):
    y, m = map(int, ym.split("-"))
    m += n
    return f"{y + (m - 1) // 12}-{(m - 1) % 12 + 1:02d}"


def card_min(card, interest):
    if card["balance"] <= 0:
        return 0.0
    if card.get("minimum"):
        return min(card["balance"], card["minimum"])
    return min(card["balance"], max(MIN_FLOOR, interest + MIN_PERCENT / 100 * card["balance"]))


def simulate(cards, start, monthly, method):
    cards = copy.deepcopy(cards)
    paid_off, schedule = {}, []
    total_interest, short_months = 0.0, 0
    for i in range(MAX_MONTHS):
        ym = month_add(start, i)
        left_this_month = monthly
        interest = {}
        for c in cards:
            x = c["balance"] * c["apr"] / 1200
            c["balance"] += x
            interest[c["name"]] = x
            total_interest += x
        for c in cards:
            m = card_min(c, interest[c["name"]])
            c["balance"] -= m
            left_this_month -= m
        if left_this_month < -0.005:
            short_months += 1
        open_cards = [c for c in cards if c["balance"] > 0.005]
        if method == "highest_rate":
            open_cards.sort(key=lambda c: (-c["apr"], c["balance"]))
        else:
            open_cards.sort(key=lambda c: (c["balance"], -c["apr"]))
        for c in open_cards:
            if left_this_month <= 0:
                break
            take = min(left_this_month, c["balance"])
            c["balance"] -= take
            left_this_month -= take
        for c in cards:
            if c["balance"] <= 0.005 and c["name"] not in paid_off:
                paid_off[c["name"]] = ym
        owed = sum(max(c["balance"], 0) for c in cards)
        schedule.append({"month": ym, "owed": round(owed, 2)})
        if owed <= 0.005:
            break
    done = schedule[-1]["owed"] <= 0.005
    return {
        "done": done,
        "debt_free": schedule[-1]["month"] if done else None,
        "months": len(schedule),
        "interest": round(total_interest, 2),
        "order": [{"card": k, "paid_off": v} for k, v in sorted(paid_off.items(), key=lambda kv: kv[1])],
        "months_minimums_do_not_fit": short_months,
        "schedule": schedule,
    }


def first_month_minimums(cards):
    return round(sum(card_min(c, c["balance"] * c["apr"] / 1200) for c in cards), 2)


def plan(h):
    cards = [{"name": c["name"], "balance": float(c["balance"]), "apr": float(c["apr"]),
              "minimum": c.get("minimum")} for c in h["cards"]]
    monthly = float(h["monthly_for_cards"])
    out = {
        "start": h["start"],
        "monthly_for_cards": monthly,
        "total_owed": round(sum(c["balance"] for c in cards), 2),
        "minimums_now": first_month_minimums(cards),
        "highest_rate_first": simulate(cards, h["start"], monthly, "highest_rate"),
        "smallest_balance_first": simulate(cards, h["start"], monthly, "smallest_balance"),
    }
    a, b = out["highest_rate_first"], out["smallest_balance_first"]
    out["interest_saved_by_highest_rate_first"] = round(b["interest"] - a["interest"], 2)
    return out


if __name__ == "__main__":
    with open(sys.argv[1]) as f:
        print(json.dumps(plan(json.load(f)), indent=2))
