import {
  FieldArch,
  FieldGate,
  FieldSpark,
  FieldTiers,
  FieldWeave,
  type ArtComponent,
} from "../art";

/**
 * Each field's mark: the designer's icons from the About comp's line of fields
 * ("thiết kế, kiến trúc, mỹ thuật, nghệ thuật trình diễn, thủ công mỹ nghệ"), with the
 * accent that carries it. Keyed by field slug (data/fields.yaml).
 */
export const fieldArt: Record<
  string,
  { Art: ArtComponent; tone: "frosted" | "gold" | "mauve" | "lime" | "red" }
> = {
  "thiet-ke-ung-dung": { Art: FieldWeave, tone: "frosted" },
  "kien-truc-do-thi": { Art: FieldTiers, tone: "gold" },
  "thu-cong-my-nghe": { Art: FieldGate, tone: "mauve" },
  "nghe-thuat-bieu-dien": { Art: FieldSpark, tone: "lime" },
  "my-thuat-thi-giac": { Art: FieldArch, tone: "red" },
};
