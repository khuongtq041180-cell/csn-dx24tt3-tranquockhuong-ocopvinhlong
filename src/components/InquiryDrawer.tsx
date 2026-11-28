import { useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import type { InquiryItem, InquiryResponse } from '../types/ocop';
import { formatVnd } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface InquiryDrawerProps {
  isOpen: boolean;
  items: InquiryItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearItems: () => void;
}

export default function InquiryDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearItems,
}: InquiryDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<InquiryResponse | null>(null);

  if (!isOpen) return null;

  const estimatedTotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          email,
          organization,
          note,
          items: items.map((item) => ({
            id: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Không thể gửi yêu cầu báo giá.');
      }

      setConfirmation(result as InquiryResponse);
      onClearItems();
      setCustomerName('');
      setPhone('');
      setEmail('');
      setOrganization('');
      setNote('');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Lỗi kết nối máy chủ.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#FAFAF8] border-l border-[#E6E4DD] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E6E4DD] flex items-center justify-between bg-white">
          <div>
            <h2 id="inquiry-drawer-title" className="font-serif text-xl font-semibold text-[#1C1B18]">
              Giỏ báo giá &amp; Kết nối
            </h2>
            <p className="text-xs text-[#57534E] tabular-nums">
              {items.length} mặt hàng đang chọn
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              onClose();
            }}
            aria-label="Đóng giỏ báo giá"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#57534E] hover:text-[#1C1B18] hover:bg-[#F0EFEA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {confirmation ? (
            <div className="p-6 bg-white border border-[#E6E4DD] rounded-xl space-y-4">
              <div className="w-11 h-11 rounded-full bg-[#ECFDF5] text-[#1B5E3A] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif text-xl font-semibold text-[#1C1B18]">
                  Đã ghi nhận yêu cầu
                </h3>
                <p className="text-sm text-[#57534E]">{confirmation.message}</p>
              </div>
              <div className="pt-3 border-t border-[#F0EFEA] text-sm space-y-1">
                <p className="text-[#57534E]">
                  Mã tham chiếu:{' '}
                  <strong className="font-semibold text-[#1C1B18] tabular-nums">
                    #{confirmation.referenceCode}
                  </strong>
                </p>
                <p className="text-xs text-[#78716C]">
                  Đơn vị xúc tiến thương mại sẽ liên hệ lại trong vòng 24 giờ làm việc.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  onClose();
                }}
                className="w-full py-2.5 min-h-[44px] bg-[#1B5E3A] hover:bg-[#154A2E] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Tiếp tục xem sản phẩm
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="font-serif text-lg font-semibold text-[#1C1B18]">
                Chưa có sản phẩm nào
              </p>
              <p className="text-sm text-[#57534E]">
                Nhấn nút &ldquo;+ Báo giá&rdquo; trên các sản phẩm OCOP để lập danh sách kết nối hợp tác xã.
              </p>
            </div>
          ) : (
            <>
              {/* Itemized List */}
              <ul className="divide-y divide-[#E6E4DD] bg-white border border-[#E6E4DD] rounded-xl">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="p-3.5 flex gap-3.5">
                    <div className="w-20 aspect-[4/3] rounded-lg overflow-hidden bg-[#F3F2EE] shrink-0">
                      <ResilientImage
                        src={product.image}
                        alt={product.name}
                        fallbackTitle={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#1C1B18] line-clamp-1">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#57534E] tabular-nums mt-0.5">
                        {formatVnd(product.price)} / {product.unit}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#E6E4DD] rounded-lg bg-[#FAFAF8]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label={`Giảm số lượng ${product.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#1C1B18] hover:bg-[#ECEAE2] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums text-[#1C1B18]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`Tăng số lượng ${product.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#1C1B18] hover:bg-[#ECEAE2] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Xóa ${product.name}`}
                          className="p-2 text-[#78716C] hover:text-[#9A3412] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Subtotal Summary */}
              <div className="p-4 bg-white border border-[#E6E4DD] rounded-xl flex items-center justify-between">
                <span className="text-sm text-[#57534E]">Giá trị tham khảo tạm tính</span>
                <span className="text-lg font-semibold text-[#1B5E3A] tabular-nums">
                  {formatVnd(estimatedTotal)}
                </span>
              </div>

              {/* Trade Inquiry Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <h3 className="text-sm font-semibold text-[#1C1B18]">
                  Thông tin liên hệ nhận báo giá sỉ / lẻ
                </h3>

                <div>
                  <label htmlFor="inq-name" className="block text-xs font-medium text-[#57534E] mb-1">
                    Họ và tên *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nguyễn Văn An"
                    className="w-full min-h-[42px] px-3.5 py-2 bg-white border border-[#E6E4DD] rounded-lg text-sm focus:outline-none focus:border-[#1B5E3A]"
                  />
                </div>

                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-medium text-[#57534E] mb-1">
                    Số điện thoại *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912 345 678"
                    className="w-full min-h-[42px] px-3.5 py-2 bg-white border border-[#E6E4DD] rounded-lg text-sm focus:outline-none focus:border-[#1B5E3A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="inq-email" className="block text-xs font-medium text-[#57534E] mb-1">
                      Email
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="lienhe@donvi.vn"
                      className="w-full min-h-[42px] px-3.5 py-2 bg-white border border-[#E6E4DD] rounded-lg text-sm focus:outline-none focus:border-[#1B5E3A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-org" className="block text-xs font-medium text-[#57534E] mb-1">
                      Đơn vị / Cửa hàng
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Siêu thị / Đại lý"
                      className="w-full min-h-[42px] px-3.5 py-2 bg-white border border-[#E6E4DD] rounded-lg text-sm focus:outline-none focus:border-[#1B5E3A]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-note" className="block text-xs font-medium text-[#57534E] mb-1">
                    Ghi chú thêm
                  </label>
                  <textarea
                    id="inq-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Số lượng dự kiến, địa điểm giao hàng..."
                    className="w-full px-3.5 py-2 bg-white border border-[#E6E4DD] rounded-lg text-sm focus:outline-none focus:border-[#1B5E3A]"
                  />
                </div>

                {submitError && (
                  <p role="alert" className="text-xs font-medium text-[#9A3412]">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 min-h-[44px] bg-[#1B5E3A] hover:bg-[#154A2E] disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu kết nối OCOP'}
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
