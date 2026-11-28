import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import type { OcopCatalogResponse, OcopProduct } from '../types/ocop';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  categories: string[];
  districts: string[];
  initialProducts: OcopProduct[];
  initialTotal: number;
  initialHasMore: boolean;
  initialLoading?: boolean;
  initialError?: string | null;
  onSelectProduct: (product: OcopProduct) => void;
  onAddInquiry: (product: OcopProduct) => void;
}

const PAGE_SIZE = 8;

export function ProductCatalog({
  categories,
  districts,
  initialProducts,
  initialTotal,
  initialHasMore,
  initialLoading = false,
  initialError = null,
  onSelectProduct,
  onAddInquiry,
}: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Tất cả địa phương');
  const [selectedStars, setSelectedStars] = useState<number>(0);
  const [searchInput, setSearchInput] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');

  const [products, setProducts] = useState<OcopProduct[]>(initialProducts);
  const [page, setPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(initialTotal);
  const [hasMore, setHasMore] = useState<boolean>(initialHasMore);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(initialError);

  const isFirstRender = useRef(true);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialProducts.length > 0 && products.length === 0) {
      setProducts(initialProducts);
      setTotal(initialTotal);
      setHasMore(initialHasMore);
    }
  }, [initialProducts, initialTotal, initialHasMore, products.length]);

  useEffect(() => {
    if (initialError && products.length === 0) {
      setErrorMessage(initialError);
    }
  }, [initialError, products.length]);

  // Debounce search input
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const fetchCatalogPage = useCallback(
    async (targetPage: number, append: boolean) => {
      try {
        if (append) {
          setIsLoadingMore(true);
        } else {
          setIsLoading(true);
        }
        setErrorMessage(null);

        const params = new URLSearchParams({
          page: String(targetPage),
          limit: String(PAGE_SIZE),
        });
        if (selectedCategory !== 'Tất cả') params.set('category', selectedCategory);
        if (selectedDistrict !== 'Tất cả địa phương') params.set('district', selectedDistrict);
        if (selectedStars > 0) params.set('stars', String(selectedStars));
        if (debouncedQuery) params.set('q', debouncedQuery);

        const response = await fetch(`/api/ocop?${params.toString()}`);
        if (!response.ok) {
          throw new Error('Không thể tải danh mục sản phẩm OCOP.');
        }

        const data: OcopCatalogResponse = await response.json();
        setProducts((prev) => (append ? [...prev, ...data.products] : data.products));
        setPage(data.pagination.page);
        setTotal(data.pagination.total);
        setHasMore(data.pagination.hasMore);
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Đã xảy ra lỗi khi tải danh sách sản phẩm.'
        );
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    [selectedCategory, selectedDistrict, selectedStars, debouncedQuery]
  );

  // Refetch page 1 whenever filters change
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    fetchCatalogPage(1, false);
  }, [selectedCategory, selectedDistrict, selectedStars, debouncedQuery, fetchCatalogPage]);

  // Lazy-loading batch trigger using IntersectionObserver
  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore || isLoading || isLoadingMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          fetchCatalogPage(page + 1, true);
        }
      },
      { rootMargin: '280px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, isLoading, isLoadingMore, page, fetchCatalogPage]);

  const handleResetFilters = () => {
    setSelectedCategory('Tất cả');
    setSelectedDistrict('Tất cả địa phương');
    setSelectedStars(0);
    setSearchInput('');
    setDebouncedQuery('');
  };

  const hasActiveFilters =
    selectedCategory !== 'Tất cả' ||
    selectedDistrict !== 'Tất cả địa phương' ||
    selectedStars > 0 ||
    debouncedQuery.length > 0;

  return (
    <section
      id="danh-muc"
      aria-labelledby="catalog-heading"
      className="py-12 lg:py-16 bg-[#FAFAF8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Count */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E6E4DD]">
          <div>
            <p className="text-xs font-medium text-[#57534E]">
              Danh mục sản phẩm chứng nhận
            </p>
            <h2
              id="catalog-heading"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B18]"
            >
              Sản phẩm OCOP Vĩnh Long
            </h2>
          </div>
          <p className="text-sm text-[#57534E] tabular-nums">
            Hiển thị <strong className="font-semibold text-[#1C1B18]">{products.length}</strong> /{' '}
            <span className="font-medium">{total}</span> sản phẩm
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div id="san-pham" className="mt-6 space-y-4">
          {/* Category Segmented Tabs (horizontally scrollable on narrow mobile) */}
          <div
            role="tablist"
            aria-label="Lọc theo nhóm sản phẩm"
            className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 min-h-[40px] text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E3A] ${
                    active
                      ? 'bg-[#1C1B18] text-white'
                      : 'bg-[#F0EFEA] text-[#44403C] hover:bg-[#E6E3DA] hover:text-[#1C1B18]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search, Star Rating & District Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="lg:col-span-5 relative">
              <label htmlFor="ocop-search" className="sr-only">
                Tìm kiếm sản phẩm OCOP
              </label>
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="ocop-search"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Tìm sản phẩm, hợp tác xã, mã OCOP..."
                className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-white border border-[#E6E4DD] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#78716C] focus:outline-none focus:border-[#1B5E3A] focus:ring-1 focus:ring-[#1B5E3A]"
              />
            </div>

            {/* District Select */}
            <div className="lg:col-span-3">
              <label htmlFor="ocop-district" className="sr-only">
                Lọc theo huyện, thị xã, thành phố
              </label>
              <select
                id="ocop-district"
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#E6E4DD] rounded-lg text-sm text-[#1C1B18] focus:outline-none focus:border-[#1B5E3A] focus:ring-1 focus:ring-[#1B5E3A] cursor-pointer"
              >
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* OCOP Star Rating Filter Buttons */}
            <div
              role="group"
              aria-label="Lọc theo hạng sao OCOP"
              className="sm:col-span-2 lg:col-span-4 flex items-center gap-1.5 bg-[#F0EFEA] p-1 rounded-lg overflow-x-auto"
            >
              {[
                { value: 0, label: 'Tất cả sao' },
                { value: 5, label: '5 Sao' },
                { value: 4, label: '4 Sao' },
                { value: 3, label: '3 Sao' },
              ].map((option) => {
                const active = selectedStars === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSelectedStars(option.value)}
                    className={`flex-1 min-h-[36px] px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E3A] ${
                      active
                        ? 'bg-white text-[#1C1B18] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1B18]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Error State */}
        {errorMessage && (
          <div
            role="alert"
            className="mt-8 p-6 bg-white border border-[#E6E4DD] rounded-xl text-center space-y-3"
          >
            <p className="text-sm text-[#9A3412] font-medium">{errorMessage}</p>
            <button
              type="button"
              onClick={() => fetchCatalogPage(1, false)}
              className="px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-[#1B5E3A] hover:bg-[#154A2E] rounded-lg transition-colors cursor-pointer"
            >
              Thử tải lại
            </button>
          </div>
        )}

        {/* Product Grid */}
        {isLoading || (initialLoading && products.length === 0) ? (
          <div
            aria-label="Đang tải danh sách sản phẩm"
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E6E4DD] rounded-xl overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-[#ECEAE2]" />
                <div className="p-4 space-y-3">
                  <div className="h-3 w-1/2 bg-[#ECEAE2] rounded" />
                  <div className="h-5 w-4/5 bg-[#ECEAE2] rounded" />
                  <div className="h-3 w-2/3 bg-[#ECEAE2] rounded" />
                  <div className="pt-3 border-t border-[#F0EFEA] flex justify-between">
                    <div className="h-5 w-20 bg-[#ECEAE2] rounded" />
                    <div className="h-8 w-24 bg-[#ECEAE2] rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="mt-8 py-14 px-6 bg-white border border-[#E6E4DD] rounded-xl text-center space-y-4">
            <p className="font-serif text-xl font-semibold text-[#1C1B18]">
              Không tìm thấy sản phẩm phù hợp
            </p>
            <p className="text-sm text-[#57534E] max-w-md mx-auto">
              Hãy thử thay đổi từ khóa tìm kiếm, hạng sao OCOP hoặc chọn địa phương khác tại Vĩnh Long.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#1C1B18] bg-[#F3F2EE] hover:bg-[#E6E3DA] rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Xóa bộ lọc</span>
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={onSelectProduct}
                  onAddInquiry={onAddInquiry}
                />
              ))}
            </div>

            {/* Lazy Load Sentinel & Fallback Button */}
            {hasMore && (
              <div
                ref={sentinelRef}
                className="mt-10 flex flex-col items-center justify-center gap-3 py-4"
              >
                {isLoadingMore ? (
                  <p className="text-sm text-[#57534E]">Đang tải thêm sản phẩm OCOP...</p>
                ) : (
                  <button
                    type="button"
                    onClick={() => fetchCatalogPage(page + 1, true)}
                    className="px-6 py-2.5 min-h-[44px] text-sm font-semibold text-[#1C1B18] bg-white border border-[#D6D2C7] hover:border-[#1B5E3A] hover:text-[#1B5E3A] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E3A]"
                  >
                    Tải thêm sản phẩm ({total - products.length} còn lại)
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
