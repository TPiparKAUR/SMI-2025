import pytest

from smi_pipeline.cells import SheetFormatError, lookup, number, squash
from smi_pipeline.labels import AGE_CLASSES, LAND_CATEGORIES


@pytest.mark.parametrize(
    ("raw", "expected"),
    [(1.5, 1.5), (3, 3.0), (None, None), ("", None), ("2 360,2", 2360.2), ("#DIV/0!", None)],
)
def test_number(raw: object, expected: float | None) -> None:
    assert number(raw) == expected  # type: ignore[arg-type]


def test_number_rejects_text() -> None:
    with pytest.raises(SheetFormatError):
        number("metsamaa")


def test_squash_letter_spacing() -> None:
    assert squash("R i i g i m e t s k o n n a d") == "Riigimetskonnad"
    assert squash("K o k k u") == "Kokku"
    assert squash("  sealhulgas:  haritav maa") == "sealhulgas: haritav maa"


def test_lookup_strips_footnotes_but_not_age_bounds() -> None:
    assert lookup("Muud veekogud1", LAND_CATEGORIES, sheet="1.") == "other_water"
    assert lookup("…10", AGE_CLASSES, sheet="31.") == "0-10"
    assert lookup("11…20", AGE_CLASSES, sheet="31.") == "11-20"


def test_lookup_unknown_label_fails() -> None:
    with pytest.raises(SheetFormatError):
        lookup("Rabamets", LAND_CATEGORIES, sheet="1.")
