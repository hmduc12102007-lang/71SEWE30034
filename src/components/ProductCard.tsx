import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Product } from '@/lib/index';
import { useCart } from '@/hooks/useCart';
import { springPresets, hoverLift } from '@/lib/motion';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (product.inStock) {
      addToCart(product);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating
            ? 'fill-accent text-accent'
            : 'fill-muted text-muted'
        }`}
      />
    ));
  };

  return (
    <motion.div
      variants={hoverLift}
      initial="rest"
      whileHover="hover"
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden group">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={springPresets.gentle}
          />
          
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant="secondary" className="bg-background/90 backdrop-blur">
              {product.category}
            </Badge>
            {!product.inStock && (
              <Badge variant="destructive" className="bg-destructive/90 backdrop-blur">
                Hết hàng
              </Badge>
            )}
          </div>
        </div>

        <div className="flex-1 flex flex-col p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">
            {product.name}
          </h3>

          <p className="text-sm text-muted-foreground mb-3 line-clamp-2 flex-1">
            {product.description}
          </p>

          <div className="flex items-center gap-1 mb-3">
            {renderStars(product.rating)}
            <span className="text-sm text-muted-foreground ml-1">
              ({product.rating})
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-2xl font-bold text-primary">
              {formatPrice(product.price)}
            </span>

            <Button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              size="sm"
              className="gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              Thêm vào giỏ
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
