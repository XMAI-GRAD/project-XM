import type { ComponentType } from "react";
import type { ArtProps } from "./art-props";
import { FieldThietKeUngDungArt } from "./art/field-thiet-ke-ung-dung";
import { FieldKienTrucDoThiArt } from "./art/field-kien-truc-do-thi";
import { FieldThuCongMyNgheArt } from "./art/field-thu-cong-my-nghe";
import { FieldNgheThuatBieuDienArt } from "./art/field-nghe-thuat-bieu-dien";
import { FieldMyThuatThiGiacArt } from "./art/field-my-thuat-thi-giac";
import { GlyphThietKeUngDungArt } from "./art/glyph-thiet-ke-ung-dung";
import { GlyphKienTrucDoThiArt } from "./art/glyph-kien-truc-do-thi";
import { GlyphThuCongMyNgheArt } from "./art/glyph-thu-cong-my-nghe";
import { GlyphNgheThuatBieuDienArt } from "./art/glyph-nghe-thuat-bieu-dien";
import { GlyphMyThuatThiGiacArt } from "./art/glyph-my-thuat-thi-giac";

/** Field drawings and glyphs by field slug. For server components only: it pulls in all ten drawings. */
export const fieldDrawings: Record<string, ComponentType<ArtProps>> = {
  "thiet-ke-ung-dung": FieldThietKeUngDungArt,
  "kien-truc-do-thi": FieldKienTrucDoThiArt,
  "thu-cong-my-nghe": FieldThuCongMyNgheArt,
  "nghe-thuat-bieu-dien": FieldNgheThuatBieuDienArt,
  "my-thuat-thi-giac": FieldMyThuatThiGiacArt,
};

export const fieldGlyphs: Record<string, ComponentType<ArtProps>> = {
  "thiet-ke-ung-dung": GlyphThietKeUngDungArt,
  "kien-truc-do-thi": GlyphKienTrucDoThiArt,
  "thu-cong-my-nghe": GlyphThuCongMyNgheArt,
  "nghe-thuat-bieu-dien": GlyphNgheThuatBieuDienArt,
  "my-thuat-thi-giac": GlyphMyThuatThiGiacArt,
};
