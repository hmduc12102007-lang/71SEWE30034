import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User } from 'lucide-react';
import { BlogPost, ROUTE_PATHS } from '@/lib/index';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const detailPath = ROUTE_PATHS.BLOG_DETAIL.replace(':id', post.id);
  const formattedDate = new Date(post.date).toLocaleDateString('vi-VN');

  return (
    <Link to={detailPath} className="block group">
      <Card className="h-full overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative aspect-video overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
              {post.category}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          <p className="text-muted-foreground line-clamp-3 mb-4">
            {post.excerpt}
          </p>
        </CardContent>
        <CardFooter className="grid grid-cols-1 gap-3 px-6 pb-6 pt-0 text-sm text-muted-foreground sm:grid-cols-[minmax(0,1.5fr)_auto_auto] sm:items-center">
          <div className="flex min-w-0 items-center gap-1.5">
            <User className="w-4 h-4" />
            <span className="truncate" title={post.author}>{post.author}</span>
          </div>
          <div className="flex min-w-0 items-center gap-1.5 whitespace-nowrap">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex min-w-0 items-center gap-1.5 whitespace-nowrap">
            <Clock className="w-4 h-4" />
            <span>{post.readTime}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
