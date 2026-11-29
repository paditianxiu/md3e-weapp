"""Build the offline Material Symbols Rounded catalog and fonts for WXSS."""

import argparse
import base64
from io import BytesIO
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory

from fontTools import subset
from fontTools.merge import Merger
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "src/md3e/icon"
OUTLINE_BASE = 0xF1000
FILLED_BASE = 0xF3000
VARIABLE_NAMES = """
    account_circle add add_circle apps archive arrow_back arrow_downward arrow_drop_down
    arrow_drop_up arrow_forward arrow_upward attach_file block bookmark calendar_month call
    camera_alt cancel check check_box check_box_outline_blank check_circle chevron_left
    chevron_right close cloud code content_copy dark_mode delete done_all download edit error
    event expand_less expand_more favorite filter_list folder fullscreen fullscreen_exit help
    history home image info language light_mode link list lock login logout mail menu mic
    more_horiz more_vert music_note notifications open_in_new pause person photo_camera
    play_arrow public radio_button_checked radio_button_unchecked refresh remove reply save
    schedule search send settings share shopping_cart skip_next skip_previous star stop
    tune upload video_call videocam visibility visibility_off volume_off volume_up warning
    wifi work
""".split()


def subset_font(source, codepoints, pins=None):
    font = TTFont(source, recalcTimestamp=False)
    missing = set(codepoints) - font.getBestCmap().keys()
    if missing:
        raise ValueError(f"Missing in the font: {sorted(missing)}")
    options = subset.Options()
    options.drop_tables += ["GSUB"]  # Codepoints are bound directly in WXML.
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=codepoints)
    subsetter.subset(font)
    if pins:
        instantiateVariableFont(font, pins, inplace=True)
    return font


def catalog_font(source, source_codes):
    outline_codes = set(range(OUTLINE_BASE, OUTLINE_BASE + len(source_codes)))
    filled_codes = set(range(FILLED_BASE, FILLED_BASE + len(source_codes)))
    upstream_codes = set(source_codes)
    if outline_codes & filled_codes or (outline_codes | filled_codes) & upstream_codes:
        raise ValueError("Catalog codepoints overlap with another range")

    # Keep the two baked styles in one face. Neither range exists in the variable
    # font, so fallback cannot pick a variable glyph for a regular icon.
    regular_axes = {"wght": 400, "GRAD": 0, "opsz": 24}
    with TemporaryDirectory() as temporary_dir:
        files = []
        for fill, base in enumerate((OUTLINE_BASE, FILLED_BASE)):
            font = subset_font(source, source_codes, {**regular_axes, "FILL": fill})
            glyph_map = font.getBestCmap()
            remapped = {base + index: glyph_map[cp] for index, cp in enumerate(source_codes)}
            font["cmap"].tables = [table for table in font["cmap"].tables if table.format == 12]
            for table in font["cmap"].tables:
                table.cmap = remapped.copy()
            del font["STAT"]
            font.flavor = None
            path = Path(temporary_dir) / f"catalog-{fill}.ttf"
            font.save(path)
            files.append(path)
        return Merger().merge(files)


def encode_font(font, family):
    # Give each face its own internal identity as well as a separate CSS family.
    postscript_name = family.replace(" ", "") + "-Regular"
    names = {
        1: family,
        3: f"{font['head'].fontRevision:.3f};MD3E;{postscript_name}",
        4: f"{family} Regular",
        6: postscript_name,
    }
    for record in font["name"].names:
        if record.nameID in names:
            record.string = names[record.nameID]
    font.flavor = "woff2"
    font.recalcTimestamp = False
    output = BytesIO()
    font.save(output)
    return output.getvalue()


def font_face(family, data, weight):
    encoded = base64.b64encode(data).decode("ascii")
    return f"""@font-face {{
  font-family: '{family}';
  font-style: normal;
  font-weight: {weight};
  src: url('data:font/woff2;base64,{encoded}')
    format('woff2');
}}
"""


def glyph_literal(codepoint):
    symbol = f"\\u{codepoint:04X}" if codepoint <= 0xFFFF else f"\\u{{{codepoint:X}}}"
    return f"'{symbol}'"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Path to the reference m3e-tokens/fonts directory")
    source = parser.parse_args().source
    stem = source / "material-symbols-rounded"
    font_path = stem.with_suffix(".woff2")
    entries = (line.split() for line in stem.with_suffix(".codepoints").read_text().splitlines())
    icons = {name: int(codepoint, 16) for name, codepoint in entries}
    variable_codepoints = sorted({icons[name] for name in VARIABLE_NAMES})
    catalog_codepoints = sorted(set(icons.values()))
    catalog_index = {cp: index for index, cp in enumerate(catalog_codepoints)}

    faces = [
        ("Md3e Rounded Catalog", catalog_font(font_path, catalog_codepoints), "400"),
        ("Md3e Symbols Adjustable", subset_font(font_path, variable_codepoints), "100 700"),
    ]
    css = """/* Generated by scripts/generate-icon-font.py from Material Symbols Rounded 2.975.
 * Subsets of Google's font under Apache 2.0. See LICENSE-material-symbols.txt.
 */
"""
    font_size = 0
    for family, font, weight in faces:
        data = encode_font(font, family)
        css += "\n" + font_face(family, data, weight)
        font_size += len(data)
    glyphs = "// Generated by scripts/generate-icon-font.py.\n"
    glyphs += f"export const outlineIconBase = 0x{OUTLINE_BASE:X}\n"
    glyphs += f"export const filledIconBase = 0x{FILLED_BASE:X}\n\n"
    glyphs += "export const iconGlyphIndex = {\n"
    glyphs += "".join(f"  {name!r}: {catalog_index[cp]},\n" for name, cp in sorted(icons.items()))
    glyphs += "} as const\n\nexport type IconName = keyof typeof iconGlyphIndex\n"
    glyphs += "\nexport const adjustableIconGlyphs: Readonly<Partial<Record<number, string>>> = {\n"
    for codepoint in variable_codepoints:
        glyphs += f"  {catalog_index[codepoint]}: {glyph_literal(codepoint)},\n"
    glyphs += "}\n"
    (OUTPUT / "icon-font.css").write_text(css, encoding="utf-8", newline="\n")
    (OUTPUT / "glyphs.ts").write_text(glyphs, encoding="utf-8", newline="\n")
    shutil.copyfile(source / "LICENSE-material-symbols.txt", OUTPUT / "LICENSE-material-symbols.txt")
    print(f"Generated {len(icons):,} names and {len(catalog_codepoints):,} glyphs, {font_size:,} bytes WOFF2")


if __name__ == "__main__":
    main()
