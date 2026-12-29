export type FieldTone = "cobalt" | "jade" | "vermilion" | "amber" | "cyan";

// The color of each field's poster (DESIGN.md 2.A). Unknown slugs fall back to cobalt.
const tones: Record<string, FieldTone> = {
  "thiet-ke-ung-dung": "cobalt",
  "kien-truc-do-thi": "jade",
  "thu-cong-my-nghe": "vermilion",
  "nghe-thuat-bieu-dien": "amber",
  "my-thuat-thi-giac": "cyan",
};

export function fieldTone(slug: string): FieldTone {
  return tones[slug] ?? "cobalt";
}
