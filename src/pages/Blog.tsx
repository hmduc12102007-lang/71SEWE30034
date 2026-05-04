import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, User, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts } from '@/data/blogs';
import { BlogCard } from '@/components/BlogCard';
import { ROUTE_PATHS } from '@/lib/index';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';

const BLOG_CATEGORIES = [
  { value: 'all', label: 'Tất cả' },
  { value: 'Chăm sóc', label: 'Chăm sóc' },
  { value: 'Tiêm phòng', label: 'Tiêm phòng' },
  { value: 'Dinh dưỡng', label: 'Dinh dưỡng' },
  { value: 'Huấn luyện', label: 'Huấn luyện' },
  { value: 'Phòng bệnh', label: 'Phòng bệnh' },
];

const POSTS_PER_PAGE = 6;

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPost = blogPosts[0];
  const recentPosts = blogPosts.slice(1, 4);
  const categories = Array.from(new Set(blogPosts.map(post => post.category)));

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleLoadMore = () => {
    setCurrentPage(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <motion.section
        className="relative py-24 bg-gradient-to-b from-primary/5 via-background to-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={springPresets.gentle}
      >
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Kiến Thức Chăm Sóc Thú Cưng
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Cập nhật những thông tin hữu ích về sức khỏe, dinh dưỡng và huấn luyện thú cưng
            </p>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Tìm kiếm bài viết..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-12 h-14 text-lg border-2 focus:border-primary"
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-12 border-b">
        <div className="container mx-auto px-4">
          <motion.div
            className="flex flex-wrap gap-3 justify-center"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {BLOG_CATEGORIES.map((category) => (
              <motion.div key={category.value} variants={staggerItem}>
                <Button
                  variant={selectedCategory === category.value ? 'default' : 'outline'}
                  onClick={() => {
                    setSelectedCategory(category.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-full px-6 transition-all duration-200 hover:scale-105"
                >
                  {category.label}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <motion.div
                className="mb-12"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={springPresets.gentle}
              >
                <h2 className="text-3xl font-bold mb-6">Bài Viết Nổi Bật</h2>
                <Link to={`${ROUTE_PATHS.BLOG}/${featuredPost.id}`}>
                  <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                    <div className="relative h-96 overflow-hidden">
                      <img
                        src={featuredPost.image}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                      <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                        {featuredPost.category}
                      </Badge>
                    </div>
                    <CardContent className="p-8">
                      <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                        {featuredPost.title}
                      </h3>
                      <p className="text-muted-foreground text-lg mb-6">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          <span>{featuredPost.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(featuredPost.date).toLocaleDateString('vi-VN')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{featuredPost.readTime}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <h2 className="text-3xl font-bold mb-6">Tất Cả Bài Viết</h2>
                {paginatedPosts.length > 0 ? (
                  <>
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      {paginatedPosts.map((post) => (
                        <motion.div key={post.id} variants={staggerItem}>
                          <BlogCard post={post} />
                        </motion.div>
                      ))}
                    </div>
                    {currentPage < totalPages && (
                      <div className="text-center">
                        <Button
                          onClick={handleLoadMore}
                          size="lg"
                          className="rounded-full px-8"
                        >
                          Xem Thêm Bài Viết
                        </Button>
                      </div>
                    )}
                  </>
                ) : (
                  <Card className="p-12 text-center">
                    <p className="text-muted-foreground text-lg">
                      Không tìm thấy bài viết nào phù hợp với tìm kiếm của bạn.
                    </p>
                  </Card>
                )}
              </motion.div>
            </div>

            <div className="lg:col-span-1">
              <motion.div
                className="sticky top-24 space-y-8"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={springPresets.gentle}
              >
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4">Bài Viết Gần Đây</h3>
                    <div className="space-y-4">
                      {recentPosts.map((post) => (
                        <Link
                          key={post.id}
                          to={`${ROUTE_PATHS.BLOG}/${post.id}`}
                          className="flex gap-4 group"
                        >
                          <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors mb-1">
                              {post.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              <span>{new Date(post.date).toLocaleDateString('vi-VN')}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4">Danh Mục</h3>
                    <div className="space-y-2">
                      {categories.map((category) => {
                        const count = blogPosts.filter(post => post.category === category).length;
                        return (
                          <button
                            key={category}
                            type="button"
                            onClick={() => {
                              setSelectedCategory(category);
                              setCurrentPage(1);
                            }}
                            className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors text-left"
                          >
                            <span className="font-medium">{category}</span>
                            <Badge variant="secondary">{count}</Badge>
                          </button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3">Đăng Ký Nhận Tin</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Nhận những bài viết mới nhất về chăm sóc thú cưng qua email
                    </p>
                    <Input
                      type="email"
                      placeholder="Email của bạn"
                      className="mb-3"
                    />
                    <Button className="w-full">
                      Đăng Ký Ngay
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
