import { useEffect } from 'react';
import { MapPin, Phone, Plus, ShieldCheck, Star, X } from 'lucide-react';
import type { OcopProduct } from '../types/ocop';
import { formatVnd } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: OcopProduct | null;
  onClose: () => void;
  onAddInquiry: (product: OcopProduct) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddInquiry,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FAFAF8] border border-[#E6E4DD] rounded-t-2xl sm:rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-3.5 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E6E4DD]">
          <p className="text-xs font-medium text-[#57534E] tabular-nums">
            Mã chứng nhận: {product.certCode} · Năm {product.certYear}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết sản phẩm"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#57534E] hover:text-[#1C1B18] hover:bg-[#F0EFEA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {/* Left Sticky Image */}
          <div className="md:col-span-6">
            <div className="md:sticky md:top-20 aspect-[4/3] rounded-xl overflow-hidden border border-[#E6E4DD] bg-[#F3F2EE]">
              <ResilientImage
                src={product.image}
                alt={product.name}
                fallbackTitle={product.name}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>

          {/* Right Contiguous Purchase & Spec Module */}
          <div className="md:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#9A3412] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                  {product.ocopStars} Sao OCOP
                </span>
                <span aria-hidden="true">·</span>
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.district}</span>
              </div>

              <h2
                id="detail-modal-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B18] leading-snug"
              >
                {product.name}
              </h2>

              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold text-[#1B5E3A] tabular-nums">
                  {formatVnd(product.price)}
                </span>
                <span className="text-sm text-[#57534E]">/ {product.unit}</span>
              </div>

              <p className="text-sm text-[#44403C] leading-relaxed">{product.description}</p>

              <dl className="pt-4 border-t border-[#E6E4DD] space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-medium text-[#78716C]">Quy cách &amp; Tiêu chuẩn</dt>
                  <dd className="mt-0.5 text-[#1C1B18]">{product.weightOrSpec}</dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-[#78716C]">Đơn vị sản xuất</dt>
                  <dd className="mt-0.5 font-medium text-[#1C1B18] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#1B5E3A] shrink-0" aria-hidden="true" />
                    <span>{product.producer}</span>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-[#78716C]">Xuất xứ vùng nguyên liệu</dt>
                  <dd className="mt-0.5 text-[#1C1B18] flex items-start gap-1.5">
                    <MapPin className="w-4 h-4 text-[#57534E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{product.origin}</span>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-[#78716C]">Bảo quản &amp; Sử dụng</dt>
                  <dd className="mt-0.5 text-[#57534E]">{product.storage}</dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-[#E6E4DD] flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddInquiry(product);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#1B5E3A] hover:bg-[#154A2E] rounded-lg transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Thêm vào giỏ báo giá</span>
              </button>

              <a
                href={`tel:${product.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-sm font-medium text-[#1C1B18] bg-white border border-[#D6D2C7] hover:border-[#1B5E3A] rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
                <span className="tabular-nums">{product.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
