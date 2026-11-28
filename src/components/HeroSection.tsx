import { ArrowDownRight, ArrowRight } from 'lucide-react';
import type { SiteInfo } from '../types/ocop';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  siteInfo: SiteInfo;
  stats: {
    totalProducts: number;
    totalDistricts: number;
    fiveStarCount: number;
    fourStarCount: number;
  };
}

export function HeroSection({ siteInfo, stats }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-[#E6E4DD] bg-[#FAFAF8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#57534E]">
                Chương trình Mỗi xã một sản phẩm · {siteInfo.province}
              </p>

              <h1
                id="hero-heading"
                className="font-serif font-semibold text-[#1C1B18] tracking-tight leading-[1.12]"
                style={{ fontSize: 'clamp(2.15rem, 4vw, 3.35rem)' }}
              >
                {siteInfo.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-xl">
                {siteInfo.heroSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#danh-muc"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[44px] bg-[#1B5E3A] hover:bg-[#154A2E] text-white text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B5E3A]"
              >
                <span>Khám phá {stats.totalProducts} sản phẩm</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#vung-nguyen-lieu"
                className="inline-flex items-center gap-1.5 px-4 py-3 min-h-[44px] text-sm font-semibold text-[#1C1B18] hover:text-[#1B5E3A] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E3A] rounded-lg"
              >
                <span>Câu chuyện làng nghề</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Photographic Showcase Column */}
          <div className="lg:col-span-6 flex">
            <figure className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#E6E4DD] bg-[#F3F2EE]">
              <ResilientImage
                src="/src/assets/images/hero_vinh_long_ocop_1795874816788.jpg"
                alt="Đặc sản OCOP Vĩnh Long gồm Bưởi Năm Roi Bình Minh, Khoai lang tím Bình Tân và Gốm đỏ Mang Thít"
                className="w-full h-full object-cover"
                priority
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 sm:p-6">
                <p className="text-xs sm:text-sm font-medium text-white/95">
                  Bưởi Năm Roi Bình Minh, Khoai lang tím Bình Tân &amp; Gốm đỏ Mang Thít
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Province Summary Strip */}
        <dl className="mt-10 lg:mt-14 pt-8 border-t border-[#E6E4DD] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <dt className="text-xs sm:text-sm text-[#57534E]">Sản phẩm giới thiệu</dt>
            <dd className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B18] tabular-nums">
              {stats.totalProducts}
            </dd>
          </div>
          <div>
            <dt className="text-xs sm:text-sm text-[#57534E]">Địa phương tham gia</dt>
            <dd className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B18] tabular-nums">
              {stats.totalDistricts} huyện, thị
            </dd>
          </div>
          <div>
            <dt className="text-xs sm:text-sm text-[#57534E]">Đạt chuẩn 4–5 sao</dt>
            <dd className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1B5E3A] tabular-nums">
              {stats.fiveStarCount + stats.fourStarCount} sản phẩm
            </dd>
          </div>
          <div>
            <dt className="text-xs sm:text-sm text-[#57534E]">Truy xuất nguồn gốc</dt>
            <dd className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B18] tabular-nums">
              100% OCOP
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
