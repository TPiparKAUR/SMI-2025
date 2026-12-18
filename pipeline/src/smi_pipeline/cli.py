"""Command-line entry point: ``smi-pipeline build``."""

from __future__ import annotations

import argparse
import logging
import sys
from pathlib import Path

from smi_pipeline.build import Paths, SourceError, build, default_root
from smi_pipeline.cells import SheetFormatError
from smi_pipeline.validate import ValidationError


def main(argv: list[str] | None = None) -> int:
    """Parse arguments and run the requested command."""
    parser = argparse.ArgumentParser(prog="smi-pipeline", description=__doc__)
    parser.add_argument("command", choices=["build", "stories"])
    parser.add_argument("--root", type=Path, default=default_root(), help="repository root")
    parser.add_argument("-v", "--verbose", action="store_true")
    args = parser.parse_args(argv)
    logging.basicConfig(
        level=logging.DEBUG if args.verbose else logging.INFO,
        format="%(levelname)s %(name)s: %(message)s",
    )
    if args.command == "stories":
        from smi_pipeline.build import SOURCE_FILE
        from smi_pipeline.stories import write_stories

        paths = Paths(root=args.root)
        try:
            out = write_stories(paths.source_dir / SOURCE_FILE, paths.site_data_dir)
        except SheetFormatError as exc:
            logging.getLogger("smi_pipeline").error("%s", exc)
            return 1
        logging.getLogger("smi_pipeline").info("Wrote %s", out)
        return 0
    try:
        frames = build(Paths(root=args.root))
    except (SourceError, SheetFormatError, ValidationError) as exc:
        logging.getLogger("smi_pipeline").error("%s", exc)
        return 1
    total = sum(frame.height for frame in frames.values())
    logging.getLogger("smi_pipeline").info("Built %d datasets, %d rows", len(frames), total)
    return 0


if __name__ == "__main__":
    sys.exit(main())
