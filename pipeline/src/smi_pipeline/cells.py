"""Helpers for reading values and labels from the presentation-formatted workbook."""

from __future__ import annotations

import re
from collections.abc import Mapping

from openpyxl.worksheet.worksheet import Worksheet

CellValue = str | int | float | None

# Excel error values. They appear where a ratio has a zero denominator (for example
# removals per hectare for a cutting type with no cut area), so they mean "no value".
EXCEL_ERRORS = frozenset({"#DIV/0!", "#N/A", "#VALUE!", "#REF!", "#NUM!", "#NAME?", "#NULL!"})


class SheetFormatError(ValueError):
    """Raised when a sheet does not have the layout the parser expects."""


def number(value: CellValue) -> float | None:
    """Return a cell as float, treating blanks and empty strings as missing."""
    if value is None or isinstance(value, bool):
        return None
    if isinstance(value, int | float):
        return float(value)
    if value.strip() in EXCEL_ERRORS:
        return None
    text = value.strip().replace("\u00a0", "").replace(" ", "").replace(",", ".")
    if text in {"", "-", "–"}:
        return None
    try:
        return float(text)
    except ValueError as exc:
        raise SheetFormatError(f"Expected a number, found {value!r}") from exc


def squash(text: CellValue) -> str:
    """Normalise a label: drop letter spacing, line breaks and repeated blanks.

    Headers such as ``"R i i g i m e t s k o n n a d"`` become ``"RIIGIMETSKONNAD"``
    when ``text`` is fully letter-spaced; ordinary labels keep single spaces.
    """
    if text is None:
        return ""
    raw = str(text).replace("\n", " ").strip()
    tokens = raw.split()
    if len(tokens) > 3 and all(len(t) == 1 for t in tokens):
        return "".join(tokens)
    return re.sub(r"\s+", " ", raw)


def lookup(label: str, mapping: Mapping[str, str], *, sheet: str) -> str:
    """Map a squashed label to a code, failing loudly on anything unknown."""
    key = squash(label).lower().rstrip("*").strip()
    # A footnote number glued to a word, e.g. "Muud veekogud1"; not "…10" or "11…20".
    key = re.sub(r"(?<=[a-zõäöüšž])\d+$", "", key).strip()
    try:
        return mapping[key]
    except KeyError as exc:
        raise SheetFormatError(f"Sheet {sheet}: unknown label {label!r}") from exc


def cell(ws: Worksheet, row: int, column: int) -> CellValue:
    """Return one cell's value as str, int, float or None (1-based row and column)."""
    value = ws.cell(row=row, column=column).value
    if value is None or isinstance(value, str | int | float):
        return value
    return str(value)


def row_values(ws: Worksheet, row: int, max_col: int | None = None) -> list[CellValue]:
    """Return the values of one worksheet row, 1-based, as a list starting at column A."""
    last = max_col or ws.max_column
    return [cell(ws, row, c) for c in range(1, last + 1)]
