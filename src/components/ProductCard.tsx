import { Plus, Star } from 'lucide-react';
import type { OcopProduct } from '../types/ocop';
import { formatVnd } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: OcopProduct;
  onSelect: (product: OcopProduct) => void;
  onAddInquiry: (product: OcopProduct) => void;
}

export function ProductCard({ product, onSelect, onAddInquiry }: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-[#E6E4DD] rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#CBC6B8]">
      {/* 4:3 Media Frame */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`Xem chi tiết ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F2EE] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B5E3A]"
      >
        <ResilientImage
          src={product.image}
          alt={`${product.name} – ${product.district}, Tỉnh Vĩnh Long`}
          fallbackTitle={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 justify-between p-4 sm:p-5 gap-4">
        <div className="space-y-2">
          {/* Unboxed Zero-Pill Metadata Line */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E]">
            <span className="inline-flex items-center gap-1 font-semibold text-[#9A3412] tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
              {product.ocopStars} Sao OCOP
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.district}</span>
          </div>

          <h3 className="text-base font-semibold text-[#1C1B18] leading-snug line-clamp-2">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left hover:text-[#1B5E3A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-xs text-[#78716C] truncate">{product.producer}</p>

          <p className="text-sm text-[#57534E] line-clamp-2 leading-relaxed">
            {product.shortDesc}
          </p>
        </div>

        {/* Baseline Price + Actions */}
        <div className="pt-3 border-t border-[#F0EFEA] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-base font-semibold text-[#1B5E3A] tabular-nums truncate">
              {formatVnd(product.price)}
            </p>
            <p className="text-xs text-[#78716C] truncate">/ {product.unit}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="px-3 py-2 min-h-[40px] text-xs font-medium text-[#1C1B18] bg-[#F3F2EE] hover:bg-[#E8E5DC] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E3A]"
            >
              Chi tiết
            </button>
            <button
              type="button"
              onClick={() => onAddInquiry(product)}
              aria-label={`Thêm ${product.name} vào danh sách báo giá`}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[40px] text-xs font-semibold text-white bg-[#1B5E3A] hover:bg-[#154A2E] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#1B5E3A]"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Báo giá</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
