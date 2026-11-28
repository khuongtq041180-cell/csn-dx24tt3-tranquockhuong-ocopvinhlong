export function HeritageSection() {
  const pillars = [
    {
      index: '01',
      region: 'Thị xã Bình Minh & Huyện Bình Tân',
      title: 'Thủ phủ Bưởi Năm Roi và Khoai lang tím xuất khẩu',
      description:
        'Dải phù sa ven sông Hậu tạo nên độ phì nhiêu đặc biệt cho giống Bưởi Năm Roi Mỹ Hòa mọng nước không hạt và vùng chuyên canh Khoai lang tím Nhật lớn nhất Đồng bằng sông Cửu Long.',
    },
    {
      index: '02',
      region: 'Huyện Mang Thít',
      title: 'Di sản Vương quốc Gốm đỏ trăm năm bên dòng Cổ Chiên',
      description:
        'Đất sét tự nhiên hòa cùng kỹ thuật nung trấu truyền thống trong các lò gạch cổ tạo nên dòng gốm đỏ mộc mạc không tráng men, mang bản sắc kiến trúc và mỹ nghệ độc bản của Vĩnh Long.',
    },
    {
      index: '03',
      region: 'Huyện Trà Ôn & Huyện Long Hồ',
      title: 'Cù lao cây trái ngọt lành và Làng nghề Bánh tráng Cù lao Mây',
      description:
        'Những cù lao xanh mướt giữa hai nhánh sông Tiền – sông Hậu gìn giữ nghề tráng bánh truyền thống hơn thế kỷ cùng vườn nhãn xuồng, chôm chôm, sầu riêng Ri6 trứ danh.',
    },
    {
      index: '04',
      region: 'Huyện Vũng Liêm & Huyện Tam Bình',
      title: 'Nông nghiệp hữu cơ và Nghề đan lát lục bình xuất khẩu',
      description:
        'Gạo hữu cơ Nàng Thơm, nấm dược liệu sạch cùng các sản phẩm thủ công mỹ nghệ từ lục bình và chiếu lát đã mở ra sinh kế bền vững cho hàng nghìn hộ nông dân địa phương.',
    },
  ];

  return (
    <section
      id="vung-nguyen-lieu"
      aria-labelledby="heritage-heading"
      className="py-14 lg:py-20 bg-[#F3F2EE] border-t border-[#E6E4DD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#57534E]">
            Bản đồ vùng nguyên liệu &amp; làng nghề
          </p>
          <h2
            id="heritage-heading"
            className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1C1B18] leading-tight"
          >
            Bốn trụ cột bản sắc trong chương trình OCOP Vĩnh Long
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 pt-8 border-t border-[#DFDCD2]">
          {pillars.map((item) => (
            <article key={item.index} className="space-y-2.5">
              <div className="flex items-center gap-3 text-xs font-medium text-[#57534E]">
                <span className="font-semibold text-[#1B5E3A] tabular-nums">{item.index}.</span>
                <span aria-hidden="true">·</span>
                <span>{item.region}</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#1C1B18] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
