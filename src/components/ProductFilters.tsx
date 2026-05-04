import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { PRODUCT_CATEGORIES, PRICE_RANGES } from "@/lib/index";

interface ProductFiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedPriceRange: string;
  onPriceRangeChange: (range: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function ProductFilters({
  selectedCategory,
  onCategoryChange,
  selectedPriceRange,
  onPriceRangeChange,
  searchQuery,
  onSearchChange,
}: ProductFiltersProps) {
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);
  const [mobilePriceOpen, setMobilePriceOpen] = useState(false);

  const selectClassName =
    "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";

  return (
    <>
      <div className="hidden space-y-6 lg:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Danh mục</h3>
          <div className="space-y-2">
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => onCategoryChange(category.value)}
                className={`w-full rounded-lg px-4 py-2 text-left transition-all duration-200 ${
                  selectedCategory === category.value
                    ? "bg-primary font-medium text-primary-foreground shadow-md"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Khoảng giá</h3>
          <select
            value={selectedPriceRange}
            onChange={(e) => onPriceRangeChange(e.target.value)}
            className={selectClassName}
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6 lg:hidden">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="space-y-3">
          <div className="rounded-lg border">
            <button
              type="button"
              className="flex w-full items-center justify-between px-4 py-3 text-left text-base font-semibold"
              onClick={() => setMobileCategoryOpen((value) => !value)}
            >
              Danh mục
              <ChevronDown
                className={`h-4 w-4 transition-transform ${mobileCategoryOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobileCategoryOpen && (
              <div className="space-y-2 border-t px-4 py-3">
                {PRODUCT_CATEGORIES.map((category) => (
                  <button
                    key={category.value}
                    type="button"
                    onClick={() => onCategoryChange(category.value)}
                    className={`w-full rounded-lg px-4 py-2 text-left transition-all duration-200 ${
                      selectedCategory === category.value
                        ? "bg-primary font-medium text-primary-foreground shadow-md"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-lg border">
            <button
              type="button"
              className="flex w-full items-center justify-between px-4 py-3 text-left text-base font-semibold"
              onClick={() => setMobilePriceOpen((value) => !value)}
            >
              Khoảng giá
              <ChevronDown
                className={`h-4 w-4 transition-transform ${mobilePriceOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobilePriceOpen && (
              <div className="border-t px-4 py-3">
                <select
                  value={selectedPriceRange}
                  onChange={(e) => onPriceRangeChange(e.target.value)}
                  className={selectClassName}
                >
                  {PRICE_RANGES.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
