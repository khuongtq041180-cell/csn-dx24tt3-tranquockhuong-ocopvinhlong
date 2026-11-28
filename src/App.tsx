import { lazy, Suspense, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { ProductCatalog } from './components/ProductCatalog';
import type { InquiryItem, OcopCatalogResponse, OcopProduct, SiteInfo } from './types/ocop';

const ProductDetailModal = lazy(() => import('./components/ProductDetailModal'));
const InquiryDrawer = lazy(() => import('./components/InquiryDrawer'));

const FALLBACK_SITE_INFO: SiteInfo = {
  brandName: 'OCOP Vĩnh Long',
  tagline: 'Tinh Hoa Đất Chín Rồng',
  heroTitle: 'Đặc sản chuẩn mực từ vùng đất phù sa Vĩnh Long',
  heroSubtitle:
    'Khám phá bộ sưu tập sản phẩm đạt chứng nhận OCOP 3 sao đến 5 sao từ 8 địa phương trong tỉnh — kết tinh giữa nông nghiệp sạch và tinh hoa làng nghề trăm năm.',
  province: 'Tỉnh Vĩnh Long',
  contact: {
    office: 'Trung tâm Xúc tiến Thương mại & Đầu tư Tỉnh Vĩnh Long',
    address: 'Số 88 Võ Văn Kiệt, Phường 9, Thành phố Vĩnh Long, Tỉnh Vĩnh Long',
    phone: '0270 3822 456',
    email: 'xttm@vinhlong.gov.vn',
    workingHours: 'Thứ 2 – Thứ 6 (07:30 – 17:00)',
  },
};

export default function App() {
  const [catalogData, setCatalogData] = useState<OcopCatalogResponse | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [initialError, setInitialError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<OcopProduct | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>([]);

  useEffect(() => {
    let active = true;

    async function loadInitialCatalog() {
      try {
        setInitialLoading(true);
        setInitialError(null);
        const res = await fetch('/api/ocop?page=1&limit=8');
        if (!res.ok) {
          throw new Error('Không thể tải danh mục sản phẩm OCOP.');
        }
        const data: OcopCatalogResponse = await res.json();
        if (active) {
          setCatalogData(data);
        }
      } catch (err) {
        console.error('Failed to initialize OCOP catalog:', err);
        if (active) {
          setInitialError(
            err instanceof Error ? err.message : 'Không thể tải danh mục sản phẩm OCOP.'
          );
        }
      } finally {
        if (active) {
          setInitialLoading(false);
        }
      }
    }

    loadInitialCatalog();
    return () => {
      active = false;
    };
  }, []);

  const handleAddInquiry = (product: OcopProduct) => {
    setInquiryItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsInquiryOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setInquiryItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setInquiryItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const siteInfo = catalogData?.siteInfo ?? FALLBACK_SITE_INFO;
  const categories = catalogData?.categories ?? [
    'Tất cả',
    'Trái cây đặc sản',
    'Thực phẩm chế biến',
    'Đồ uống & Thảo dược',
    'Thủ công mỹ nghệ',
  ];
  const districts = catalogData?.districts ?? ['Tất cả địa phương'];
  const stats = catalogData?.stats ?? {
    totalProducts: 22,
    totalDistricts: 8,
    fiveStarCount: 2,
    fourStarCount: 15,
    threeStarCount: 5,
  };

  const totalInquiryQty = inquiryItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#1C1B18]">
      <Header
        brandName={siteInfo.brandName}
        inquiryCount={totalInquiryQty}
        onOpenInquiry={() => setIsInquiryOpen(true)}
      />

      <main className="flex-1">
        <HeroSection siteInfo={siteInfo} stats={stats} />

        <ProductCatalog
          categories={categories}
          districts={districts}
          initialProducts={catalogData?.products ?? []}
          initialTotal={catalogData?.pagination.total ?? 22}
          initialHasMore={catalogData?.pagination.hasMore ?? true}
          initialLoading={initialLoading}
          initialError={initialError}
          onSelectProduct={setSelectedProduct}
          onAddInquiry={handleAddInquiry}
        />

        <HeritageSection />
      </main>

      <Footer siteInfo={siteInfo} />

      <Suspense fallback={null}>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddInquiry={handleAddInquiry}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {isInquiryOpen && (
          <InquiryDrawer
            isOpen={isInquiryOpen}
            items={inquiryItems}
            onClose={() => setIsInquiryOpen(false)}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearItems={() => setInquiryItems([])}
          />
        )}
      </Suspense>
    </div>
  );
}
