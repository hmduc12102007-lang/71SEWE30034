import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { ProductFilters } from '@/components/ProductFilters';
import { Button } from '@/components/ui/button';
import { Package } from 'lucide-react';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';

const PRODUCTS_PER_PAGE = 12;

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [displayCount, setDisplayCount] = useState(PRODUCTS_PER_PAGE);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      
      const matchesPrice = (() => {
        if (selectedPriceRange === 'all') return true;
        const [min, max] = selectedPriceRange.split('-').map(Number);
        return product.price >= min && product.price <= max;
      })();
      
      const matchesSearch = searchQuery === '' || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [selectedCategory, selectedPriceRange, searchQuery]);

  const displayedProducts = filteredProducts.slice(0, displayCount);
  const hasMore = displayCount < filteredProducts.length;

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + PRODUCTS_PER_PAGE, filteredProducts.length));
  };

  return (
    <div className="min-h-screen bg-background">
      <motion.section 
        className="relative py-16 bg-gradient-to-b from-primary/5 via-background to-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={springPresets.gentle}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Cửa Hàng Thú Cưng
            </h1>
            <p className="text-lg text-muted-foreground">
              Khám phá bộ sưu tập sản phẩm chất lượng cao cho thú cưng của bạn
            </p>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            <motion.aside 
              className="lg:w-64 flex-shrink-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={springPresets.gentle}
            >
              <div className="lg:sticky lg:top-24">
                <ProductFilters
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  selectedPriceRange={selectedPriceRange}
                  onPriceRangeChange={setSelectedPriceRange}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              </div>
            </motion.aside>

            <div className="flex-1">
              <motion.div 
                className="mb-6 flex items-center justify-between"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={springPresets.snappy}
              >
                <p className="text-muted-foreground">
                  Hiển thị <span className="font-semibold text-foreground">{displayedProducts.length}</span> trong số <span className="font-semibold text-foreground">{filteredProducts.length}</span> sản phẩm
                </p>
              </motion.div>

              {filteredProducts.length === 0 ? (
                <motion.div 
                  className="text-center py-20"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={springPresets.gentle}
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
                    <Package className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2">
                    Không tìm thấy sản phẩm
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
                  </p>
                  <Button 
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedPriceRange('all');
                      setSearchQuery('');
                    }}
                    variant="outline"
                  >
                    Xóa bộ lọc
                  </Button>
                </motion.div>
              ) : (
                <>
                  <motion.div 
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                  >
                    {displayedProducts.map((product) => (
                      <motion.div key={product.id} variants={staggerItem}>
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </motion.div>

                  {hasMore && (
                    <motion.div 
                      className="mt-12 text-center"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={springPresets.gentle}
                    >
                      <Button 
                        onClick={handleLoadMore}
                        size="lg"
                        className="min-w-[200px]"
                      >
                        Xem thêm sản phẩm
                      </Button>
                      <p className="text-sm text-muted-foreground mt-4">
                        Còn {filteredProducts.length - displayCount} sản phẩm
                      </p>
                    </motion.div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}