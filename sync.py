#!/usr/bin/env python3
"""
sync.py — Converts Europe Trip Planner.xlsx → itinerary.json

Usage:
    python sync.py
    python sync.py --xlsx "Europe Trip Planner.xlsx" --out itinerary.json
"""

import json
import argparse
from pathlib import Path
from datetime import datetime
import openpyxl

YEAR = 2026

MONTHS = {
    "Jan": 1, "Feb": 2, "Mar": 3, "Apr": 4,
    "May": 5, "Jun": 6, "Jul": 7, "Aug": 8,
    "Sep": 9, "Oct": 10, "Nov": 11, "Dec": 12,
}

def parse_date(val):
    """'Sat 11 Jul' → '2026-07-11'"""
    if not val:
        return None
    parts = str(val).strip().split()
    if len(parts) < 3:
        return None
    try:
        day = int(parts[1])
        month = MONTHS.get(parts[2])
        if not month:
            return None
        return f"{YEAR}-{month:02d}-{day:02d}"
    except (ValueError, IndexError):
        return None

def parse_day_number(val):
    """'Day 7' → 7"""
    if not val:
        return None
    parts = str(val).strip().split()
    if len(parts) == 2 and parts[0] == "Day":
        try:
            return int(parts[1])
        except ValueError:
            pass
    return None

def v(val):
    """Coerce cell value to stripped string or None."""
    if val is None:
        return None
    s = str(val).strip()
    return s if s and s != "None" else None


# ── Sheet readers ────────────────────────────────────────────

def read_itinerary(ws):
    """Returns a list of day-segments, each with an activities list."""
    # key: (day_number, city) so multi-city days stay separate
    segments = {}

    for row in ws.iter_rows(min_row=4, values_only=True):
        cols = (row + (None,) * 10)[:10]
        date_str, day_str, city, time, activity, venue, transport, booking_ref, details, tips = cols

        date_iso = parse_date(date_str)
        day_num = parse_day_number(day_str)

        if date_iso is None or day_num is None or not v(activity):
            continue

        city_name = v(city) or "Unknown"
        key = (day_num, city_name)

        if key not in segments:
            segments[key] = {
                "dayNumber": day_num,
                "dateISO": date_iso,
                "dateLabel": str(date_str).strip(),
                "city": city_name,
                "activities": [],
            }

        act = {k: val for k, val in {
            "time":       v(time),
            "title":      v(activity),
            "venue":      v(venue),
            "transport":  v(transport),
            "bookingRef": v(booking_ref),
            "details":    v(details),
            "tips":       v(tips),
        }.items() if val is not None}

        segments[key]["activities"].append(act)

    return sorted(segments.values(), key=lambda d: (d["dayNumber"], d["city"]))


def read_flights(ws):
    flights = []
    for row in ws.iter_rows(min_row=3, values_only=True):
        if not any(row):
            continue
        cols = (row + (None,) * 10)[:10]
        date_str, ftype, frm, to, departs, arrives, carrier, ref, seat, notes = cols

        if not v(date_str) or not v(departs):
            continue

        entry = {k: val for k, val in {
            "dateLabel":  v(date_str),
            "dateISO":    parse_date(date_str),
            "type":       v(ftype),
            "from":       v(frm),
            "to":         v(to),
            "departs":    v(departs),
            "arrives":    v(arrives),
            "carrier":    v(carrier),
            "bookingRef": v(ref),
            "seat":       v(seat),
            "notes":      v(notes),
        }.items() if val is not None}

        flights.append(entry)
    return flights


def read_accommodation(ws):
    stays = []
    for row in ws.iter_rows(min_row=3, values_only=True):
        if not any(row):
            continue
        cols = (row + (None,) * 8)[:8]
        city, prop, checkin, checkout, nights, address, ref, notes = cols

        if not v(city) or not v(prop) or v(city) == "City":
            continue

        # Split "6979.628.421  |  PIN: 3458" into ref + pin
        ref_raw = v(ref) or ""
        pin = None
        if "PIN:" in ref_raw:
            parts = ref_raw.split("|")
            ref_clean = parts[0].strip() if len(parts) > 1 else None
            pin_part = next((p for p in parts if "PIN:" in p), None)
            pin = pin_part.split("PIN:")[-1].strip() if pin_part else None
            ref_raw = ref_clean or ref_raw
        else:
            ref_raw = ref_raw or None

        entry = {k: val for k, val in {
            "city":     v(city),
            "property": v(prop),
            "checkIn":  v(checkin),
            "checkOut": v(checkout),
            "nights":   int(nights) if isinstance(nights, (int, float)) else None,
            "address":  v(address),
            "ref":      ref_raw,
            "pin":      pin,
            "notes":    v(notes),
        }.items() if val is not None}

        stays.append(entry)
    return stays


def read_checklist(ws):
    items = []
    for row in ws.iter_rows(min_row=3, values_only=True):
        if not any(row):
            continue
        cols = (row + (None,) * 5)[:5]
        date_str, what, ref, status, notes = cols

        if not v(what):
            continue

        status_str = v(status) or ""
        entry = {k: val for k, val in {
            "dateLabel": v(date_str),
            "what":      v(what),
            "ref":       v(ref),
            "status":    status_str or None,
            "confirmed": "✅" in status_str,
            "notes":     v(notes),
        }.items() if val is not None}

        items.append(entry)
    return items


# ── Main ─────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="Sync Excel itinerary → JSON")
    parser.add_argument("--xlsx", default="Europe Trip Planner.xlsx")
    parser.add_argument("--out",  default="itinerary.json")
    args = parser.parse_args()

    xlsx_path = Path(args.xlsx)
    out_path  = Path(args.out)

    if not xlsx_path.exists():
        print(f"✗  Not found: {xlsx_path}")
        return 1

    print(f"Reading {xlsx_path} …")
    wb = openpyxl.load_workbook(xlsx_path, data_only=True)

    data = {
        "meta": {
            "title":       "Europe 2026",
            "subtitle":    "11 Jul – 1 Aug · Cathay Pacific DY64UG",
            "startDate":   "2026-07-11",
            "endDate":     "2026-08-01",
            "generatedAt": datetime.now().isoformat(timespec="seconds"),
        },
        "days":          read_itinerary(wb["📅 Daily Itinerary"]),
        "flights":       read_flights(wb["✈ Flights & Transport"]),
        "accommodation": read_accommodation(wb["🏠 Accommodation"]),
        "checklist":     read_checklist(wb["📋 Bookings Checklist"]),
    }

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(data, indent=2, ensure_ascii=False))

    days  = data["days"]
    acts  = sum(len(d["activities"]) for d in days)
    print(f"✓  {out_path}")
    print(f"   {len(days)} day-segments · {acts} activities")
    print(f"   {len(data['flights'])} flights/transport · "
          f"{len(data['accommodation'])} stays · "
          f"{len(data['checklist'])} checklist items")


if __name__ == "__main__":
    main()
