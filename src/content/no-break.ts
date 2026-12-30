/**
 * Keeps words that belong together on one line (DESIGN.md 2.D). Browsers break Vietnamese
 * at every space and don't know that "điểm hẹn" is one word, so the spaces inside the
 * words below become no-break spaces when the content and the UI strings load. The YAML
 * and JSON files keep normal spaces. A word is split on a page? Add it here.
 */
const words = `
  Hà Nội, Thăng Long, Thủ đô, Việt Nam, Đông Nam Á, Bát Tràng, Hạ Thái, Phú Vinh, Vạn Phúc,
  Phú Xuyên, Gia Lâm, Bắc Bộ Phủ, Phạm Hùng, Từ Liêm, Ba Đình, Văn Miếu, Hoàn Kiếm, Hòa bình,
  Một Cột, Mông Phụ, Khuê Văn Các, Hiện linh, Sắc Mưa, Kinh Kỳ, Âm Vang, Ca trù, Art Hanoi,
  Brand Profile, Brand Guideline, công – tư, Việt – Nhật, Tuồng – Chèo, Thứ Ba, Thứ Hai, Chủ Nhật,
  tổng quan, biểu trưng, màu sắc, kiểu chữ, minh họa, đơn sắc, Hàng Dầu, Tăng Bạt Hổ,

  sáng tạo, sáng kiến, không gian, điều phối, kết nối, cung cấp, dịch vụ, hoạt động, trung tâm,
  mạng lưới, chủ thể, chỉ số, điểm hẹn, đồng hành, cộng đồng, hạ tầng, nguồn lực, thành phố,
  thành viên, thành lập, thành hình, thành thường niên, thường niên, thiết kế, ứng dụng, kiến trúc,
  đô thị, thủ công, mỹ nghệ, mỹ thuật, nghệ thuật, nghệ sĩ, nghệ nhân, thị giác, biểu diễn,
  trình diễn, đương đại, lĩnh vực, trọng tâm, trọng điểm, tiêu biểu, tính chất, cốt lõi, dự án,
  dự kiến, sự kiện, lễ hội, tuần lễ, nhạc hội, sân khấu, triển lãm, tọa đàm, đối thoại, hợp tác,
  đề xuất, liên hệ, giới thiệu, khám phá, danh hiệu, con người, đơn vị, vận hành, cơ quan,
  nhà nước, doanh nghiệp, đại học, viện trường, viện văn hóa, văn hóa, thể thao, đối tác, quốc tế,
  toàn quốc, làng nghề, bảo tàng, lịch sử, tạp chí, bảo trợ, pháp lý, chủ quản, ủy ban, nhân dân,
  hội đồng, tư vấn, chuyên môn, chuyên đề, chuyên gia, cơ cấu, ấn phẩm, quy trình, xử lý, tiếp nhận,
  trực tuyến, tham vấn, thủ tục, triển khai, truyền thông, đồng bộ, đồng tổ chức, tổ chức, tổ hợp,
  tham gia, gia nhập, đăng ký, sử dụng, công bố, bản đồ, hồ sơ, thư viện, hệ thống,
  hệ sinh thái, lan tỏa, quảng bá, quảng trường, khu vườn, âm thanh, ánh sáng, trưng bày,
  chuẩn mực, tiêu chuẩn, quy chuẩn, nhận diện, thẩm định, tháo gỡ, cấp phép, báo chí, câu chuyện,
  cổng thông tin, thông tin, chính thức, định kỳ, toàn bộ, mạng xã hội, hỗ trợ, đối ngoại,
  công cộng, công trình, công chúng, quy hoạch, vị nhân sinh, diễn đàn, tái sử dụng,
  thích ứng, nhà máy, xe lửa, thiếu nhi, khởi xướng, chất liệu, chất lượng, xúc tiến, xuất khẩu,
  hòa nhập, nhịp sống, cơ chế, địa điểm, địa chỉ, thời gian, thời trang, đại sứ quán, độc lập,
  cội nguồn, tinh hoa, hội tụ, diễn xướng, múa rối nước, nhạc cụ, dân tộc, ngôn ngữ, dàn dựng,
  xây dựng, cầu nối, giám tuyển, tác phẩm, tiếp cận, rộng rãi, sắp đặt, ngoài trời, trong nhà,
  điêu khắc, nhiếp ảnh, màu nước, cổ vật, chuyển động, sản phẩm, cuộc thi, giải quyết, bài toán,
  chủ trì, di sản, tự sinh, giúp nhau, khơi nguồn, nghị quyết, quyết định, khuôn viên, trụ sở,
  giải thưởng, ra mắt, mở rộng, triết lý, nếp mái, trực quan, giải mã, liên kết, đầu mối,
  phát triển, bền vững, mục tiêu, hàng đầu, vinh danh, trở thành, gìn giữ, khuyến khích,
  người trẻ, theo đuổi, đổi mới, dáng mái, phòng tranh, nhà tài trợ, đa chiều, gắn kết, đa phương tiện,
  mặt bằng, bao gồm, đáp ứng, quy mô, làm việc, khu vực, bàn giao, lịch trình, nội dung, tóm tắt,
  loại hình, phân khu, trang chủ, chân trang, điều hướng, tìm kiếm, kết quả, trạng thái, bộ lọc,
  tất cả, hình ảnh, chi tiết, biểu mẫu, họ và tên, điện thoại, bắt buộc, ghi chú, chương trình,
  quan tâm, bản ghi, sắp có, sắp tới, diễn ra, thực hiện, nổi bật, tiếp theo, quay lại,
  làm nghề, treo lắp, đồng sáng tạo, ven sông, Art Hanoi 2026,
  công nghệ số, giao lưu, bảo tồn, học thuật, song phương, nghiên cứu, khoa học, thực nghiệm,
  hội thảo, tham luận, chuyên sâu, rời rạc, liên thông, tình trạng, khắc phục, tư nhân, công lập,
  địa bàn, khảo sát, thực địa, tiêu chí, chuẩn hóa, cơ sở dữ liệu, tăng cường, phối hợp, kết hợp,
  biên độ, thống nhất, số hóa, trường đại học, đồng thời, thông qua, trực tiếp, quy tụ, hình thành,
  tích hợp, trải nghiệm, nền tảng, phục vụ, đời sống, thực thi, cam kết, tiên phong, đảm nhiệm,
  kiến trúc sư, nhà thiết kế, khẳng định, năng lực, tầm vóc,
  Đỗ Trịnh Hoài Nam, Mai Phượng Anh, Vũ Trịnh Hồng Đức, Phạm Ngọc Trâm, Ngô Xuân Bính,
  Trần Ngọc Linh, Trịnh Minh Tiến, Quách Phan Tuấn Anh, Thái Lan, Nhật Bản, Hội đồng Anh, Tràng Tiền,
  Craft Toolkit, Vàng Son Đất Việt, Liên hoa, Hơi thở thời đại, Sở Công Thương, Công nghiệp,
  truyền thống, góp phần, sinh viên, cựu sinh viên, giảng viên, giáo sư, sơn mài, đồ họa, nội thất,
  cảm hứng, vật liệu, thử nghiệm, thể nghiệm, tái chế, tự nhiên, kế thừa, kỹ thuật, chủ đề, thu hút,
  mẫu mã, bài dự thi, trao giải, cấu trúc, bề mặt, hiện vật, gợi mở, vệ tinh, khuôn khổ, hướng dẫn,
  mô hình, ba chiều, phần mềm, kế hoạch, kinh nghiệm, bộ công cụ, tập huấn, thương hiệu, khách hàng,
  quản lý, tài chính, thực hành, trao đổi, vũ đoàn, vũ công, ứng viên, ý tưởng, đạo diễn, biên đạo,
  cố vấn, khán giả, miễn phí, tập luyện, kỷ niệm, áo dài, bộ sưu tập, ban tổ chức, bằng khen, xuất sắc,
  tác giả, bình hút lộc, góc nhìn, cảnh sắc, cơ hội, họa sĩ, sân vườn, men gốm, danh tính, hình học,
  hội họa, phòng triển lãm, người xem, người tham gia, đa ngành, trưởng khoa, nhà hát
`
  .split(",")
  .map((word) => word.trim())
  // Longest first, so "tái sử dụng" wins over "sử dụng".
  .sort((a, b) => b.length - a.length);

const compound = new RegExp(
  `(?<!\\p{L})(?:${words.join("|")})(?!\\p{L})`,
  "giu",
);

/** The text with no-break spaces inside words, after `&`, before a dash and around numbers. */
export const noBreak = (text: string) =>
  text
    .replace(compound, (word) => word.replaceAll(" ", "\u00a0"))
    // "&" starts a line, a dash ends one.
    .replace(/& /g, "&\u00a0")
    .replace(/ (?=[–—])/g, "\u00a0")
    // "128 Không gian", "tháng 12/2024", "lần 6"
    .replace(/(?<![\p{L}\d/])(\d(?:[\d.,]*\d)?\+?) (?=\p{L})/gu, "$1\u00a0")
    .replace(/(?<!\p{L})(ngày|tháng|năm|số|lần|mùa) (?=\d)/giu, "$1\u00a0");

/** `noBreak` on every text in a content file or dictionary. */
export const noBreakAll = <T>(value: T): T =>
  (typeof value === "string"
    ? noBreak(value)
    : Array.isArray(value)
      ? value.map(noBreakAll)
      : value && typeof value === "object"
        ? Object.fromEntries(
            Object.entries(value).map(([k, v]) => [k, noBreakAll(v)]),
          )
        : value) as T;
