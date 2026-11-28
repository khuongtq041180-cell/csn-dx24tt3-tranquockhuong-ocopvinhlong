import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import type { SiteInfo } from '../types/ocop';

interface FooterProps {
  siteInfo: SiteInfo;
}

export function Footer({ siteInfo }: FooterProps) {
  return (
    <footer
      id="lien-he"
      className="bg-[#1C1B18] text-[#E7E5E4] border-t border-[#2E2C27]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#2E2C27]">
          <div className="md:col-span-5 space-y-3">
            <p className="font-serif text-2xl font-semibold text-white">
              {siteInfo.brandName}
            </p>
            <p className="text-sm text-[#A8A29E] leading-relaxed max-w-md">
              {siteInfo.contact.office}. Giới thiệu các sản phẩm nông nghiệp sạch, đặc sản chế biến và thủ công mỹ nghệ đạt chuẩn OCOP tỉnh Vĩnh Long.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-sm font-semibold text-white">
              Thông tin liên hệ giao thương
            </h2>
            <ul className="space-y-2.5 text-sm text-[#A8A29E]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#86EFAC] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteInfo.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#86EFAC] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${siteInfo.contact.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {siteInfo.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#86EFAC] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${siteInfo.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteInfo.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#86EFAC] shrink-0" aria-hidden="true" />
                <span>{siteInfo.contact.workingHours}</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Cấu hình dữ liệu</h2>
            <p className="text-xs text-[#A8A29E] leading-relaxed">
              Danh mục, giá tham khảo và hình ảnh sản phẩm được nạp trực tiếp từ tệp cấu hình{' '}
              <code className="text-[#E7E5E4] font-mono">data/ocop-products.json</code> để thuận tiện cập nhật định kỳ.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A29E]">
          <p>© {new Date().getFullYear()} {siteInfo.brandName} · {siteInfo.province}</p>
          <p>Chương trình Mỗi xã một sản phẩm (OCOP)</p>
        </div>
      </div>
    </footer>
  );
}
