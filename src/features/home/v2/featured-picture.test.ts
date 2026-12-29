import assert from "node:assert/strict";
import { test } from "node:test";
import { featuredPicture } from "./featured-picture.ts";

const photo = {
  src: "/projects/x/a.webp",
  width: 735,
  height: 904,
  alt: "Ảnh",
};

test("a project shows its photo, then its first field, then the mandala", () => {
  assert.deepEqual(
    featuredPicture({ images: [photo], fields: ["thu-cong-my-nghe"] }),
    { kind: "photo", photo },
  );
  assert.deepEqual(
    featuredPicture({
      images: [],
      fields: ["thu-cong-my-nghe", "my-thuat-thi-giac"],
    }),
    { kind: "field", slug: "thu-cong-my-nghe" },
  );
  assert.deepEqual(featuredPicture({ images: [], fields: [] }), {
    kind: "mandala",
  });
});
