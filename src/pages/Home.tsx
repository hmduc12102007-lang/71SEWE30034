import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Shield, Clock, Award, ArrowRight, Mail } from 'lucide-react';
import { ROUTE_PATHS, Service } from '@/lib/index';
import { services } from '@/data/services';
import { products } from '@/data/products';
import { blogPosts } from '@/data/blogs';
import { ServiceCard } from '@/components/ServiceCard';
import { ProductCard } from '@/components/ProductCard';
import { BlogCard } from '@/components/BlogCard';
import { BookingDialog } from '@/components/BookingDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const IMAGES = {
  HERO_BG_1: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1920&auto=format&fit=crop',
};

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [email, setEmail] = useState('');

  const handleBookService = (service: Service) => {
    setSelectedService(service);
    setBookingOpen(true);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  const featuredServices = services.slice(0, 3);
  const featuredProducts = products.slice(0, 6);
  const latestBlogs = blogPosts.slice(0, 3);

  const whyChooseUs = [
    {
      icon: Heart,
      title: 'Yêu thương và tận tâm',
      description: 'Chúng tôi đối xử với thú cưng của bạn như chính thú cưng của mình',
    },
    {
      icon: Shield,
      title: 'An toàn tuyệt đối',
      description: 'Quy trình chăm sóc đạt chuẩn quốc tế, đảm bảo an toàn cho thú cưng',
    },
    {
      icon: Clock,
      title: 'Phục vụ 24/7',
      description: 'Luôn sẵn sàng hỗ trợ bạn bất cứ lúc nào thú cưng cần',
    },
    {
      icon: Award,
      title: 'Đội ngũ chuyên nghiệp',
      description: 'Bác sĩ thú y và nhân viên được đào tạo bài bản, giàu kinh nghiệm',
    },
  ];

  return (
    <div className="min-h-screen">
      <motion.section
        className="relative h-[600px] flex items-center justify-center overflow-hidden"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.HERO_BG_1}
            alt="Hero Background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-6 text-foreground"
            variants={fadeInUp}
          >
            Chăm sóc thú cưng chuyên nghiệp
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            variants={fadeInUp}
            transition={{ delay: 0.1 }}
          >
            Dịch vụ chăm sóc toàn diện với đội ngũ bác sĩ thú y giàu kinh nghiệm và trang thiết bị hiện đại
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
          >
            <Button size="lg" asChild className="text-lg">
              <Link to={ROUTE_PATHS.SERVICES} className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                Đặt lịch ngay
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg">
              <Link to={ROUTE_PATHS.SHOP}>Khám phá sản phẩm</Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-24 bg-muted/30"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" variants={staggerItem}>
            <h2 className="text-4xl font-bold mb-4">Dịch vụ nổi bật</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Chúng tôi cung cấp đa dạng dịch vụ chăm sóc thú cưng chuyên nghiệp
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
          >
            {featuredServices.map((service) => (
              <motion.div key={service.id} variants={staggerItem}>
                <ServiceCard service={service} onBook={handleBookService} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="text-center mt-12" variants={staggerItem}>
            <Button size="lg" variant="outline" asChild>
              <Link to={ROUTE_PATHS.SERVICES} className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                Xem tất cả dịch vụ
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" variants={staggerItem}>
            <h2 className="text-4xl font-bold mb-4">Tại sao chọn chúng tôi?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Chúng tôi cam kết mang đến dịch vụ chăm sóc tốt nhất cho thú cưng của bạn
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
          >
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-shadow"
                  variants={staggerItem}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-24 bg-muted/30"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" variants={staggerItem}>
            <h2 className="text-4xl font-bold mb-4">Sản phẩm nổi bật</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Các sản phẩm chất lượng cao cho thú cưng của bạn
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
          >
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={staggerItem}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="text-center mt-12" variants={staggerItem}>
            <Button size="lg" variant="outline" asChild>
              <Link to={ROUTE_PATHS.SHOP} className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                Xem tất cả sản phẩm
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" variants={staggerItem}>
            <h2 className="text-4xl font-bold mb-4">Bài viết mới nhất</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Kiến thức hữu ích về chăm sóc thú cưng
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
          >
            {latestBlogs.map((post) => (
              <motion.div key={post.id} variants={staggerItem}>
                <BlogCard post={post} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="text-center mt-12" variants={staggerItem}>
            <Button size="lg" variant="outline" asChild>
              <Link to={ROUTE_PATHS.BLOG} className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                Xem tất cả bài viết
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-24 bg-primary/5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div variants={fadeInUp}>
              <Mail className="h-16 w-16 mx-auto mb-6 text-primary" />
            </motion.div>
            <motion.h2 className="text-4xl font-bold mb-4" variants={fadeInUp}>
              Đăng ký nhận tin
            </motion.h2>
            <motion.p
              className="text-xl text-muted-foreground mb-8"
              variants={fadeInUp}
              transition={{ delay: 0.1 }}
            >
              Nhận thông tin về các chương trình khuyến mãi, mẹo chăm sóc thú cưng và nhiều hơn nữa
            </motion.p>
            <motion.form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
            >
              <Input
                type="email"
                placeholder="Nhập email của bạn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1"
              />
              <Button type="submit" size="lg">
                Đăng ký
              </Button>
            </motion.form>
          </div>
        </div>
      </motion.section>

      <BookingDialog
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        service={selectedService}
      />
    </div>
  );
}
