# BÁO CÁO KỸ THUẬT PETCARE KÈM LIÊN KẾT MÃ NGUỒN

## 1. Mục đích tài liệu

Tài liệu này được viết theo hướng “gắn code theo từng phần chức năng”. Mỗi khu vực giao diện hoặc chức năng trong website sẽ được ánh xạ trực tiếp tới:

- file chịu trách nhiệm chính
- component hoặc hook liên quan
- logic chính dùng để tạo ra chức năng đó

Mục tiêu là để khi trình bày với giảng viên, người đọc không chỉ biết hệ thống “có gì”, mà còn biết “phần đó nằm ở đâu trong code và được làm như thế nào”.

## 2. Điều hướng tổng thể của ứng dụng

### 2.1. File khởi chạy
File khởi chạy ứng dụng là:

- `src/main.tsx`

Vai trò:

- import `App.tsx`
- mount React app vào phần tử DOM có id `root`

### 2.2. File điều phối toàn bộ ứng dụng
File trung tâm của frontend là:

- `src/App.tsx`

Phần này làm các việc chính:

- khởi tạo `HashRouter`
- khai báo `Routes`
- gắn `Layout`
- gắn `CartDrawer`
- quản lý trạng thái mở/đóng giỏ hàng bằng `useState`

Nếu giảng viên hỏi “toàn bộ app bắt đầu từ đâu”, câu trả lời là:

1. `src/main.tsx` mount app
2. `src/App.tsx` định nghĩa khung và route

## 3. Phần menu, header và footer

### 3.1. Menu nằm ở đâu
Menu chính của website được xây dựng trong:

- `src/components/Layout.tsx`

Các mốc code quan trọng:

- `export function Layout` là component khung tổng
- mảng `navigationItems` chứa các mục menu
- `NavLink` được dùng để render từng mục
- icon giỏ hàng dùng `ShoppingCart`
- phần footer cũng nằm trong file này

### 3.2. Muốn làm ra menu thì cần code gì

Để làm ra menu như hiện tại, cần các thành phần sau:

1. Khai báo danh sách mục menu
2. Dùng `NavLink` để điều hướng
3. Tạo header desktop và mobile
4. Tạo trạng thái mở menu mobile bằng `useState`

Ví dụ logic chính:

```tsx
const navigationItems = [
  { path: ROUTE_PATHS.HOME, label: 'Trang chủ' },
  { path: ROUTE_PATHS.SERVICES, label: 'Dịch vụ' },
  { path: ROUTE_PATHS.SHOP, label: 'Cửa hàng' },
  { path: ROUTE_PATHS.BLOG, label: 'Bài viết' },
  { path: ROUTE_PATHS.ABOUT, label: 'Về chúng tôi' },
];
```

Sau đó render:

```tsx
{navigationItems.map((item) => (
  <NavLink key={item.path} to={item.path}>
    {item.label}
  </NavLink>
))}
```

### 3.3. Badge giỏ hàng trên menu làm như thế nào
Vẫn trong `src/components/Layout.tsx`, số lượng sản phẩm trong giỏ được lấy từ:

- `useCart((state) => state.getTotalItems())`

Nghĩa là:

- menu không tự lưu số lượng
- menu đọc số lượng từ global store
- khi store thay đổi, badge tự cập nhật

## 4. Trang chủ

### 4.1. Trang chủ nằm ở đâu

- `src/pages/Home.tsx`

### 4.2. Các phần chính của trang chủ
Trong `Home.tsx`, các block chính gồm:

- hero section
- dịch vụ nổi bật
- lý do chọn chúng tôi
- sản phẩm nổi bật
- bài viết mới nhất
- đăng ký nhận tin
- dialog đặt lịch

### 4.3. Muốn làm phần “dịch vụ nổi bật” thì cần code gì
Trang chủ không viết lại dữ liệu dịch vụ từ đầu, mà lấy từ:

- `src/data/services.ts`

Sau đó cắt ra 3 phần tử đầu:

```tsx
const featuredServices = services.slice(0, 3);
```

Rồi render:

```tsx
{featuredServices.map((service) => (
  <ServiceCard service={service} onBook={handleBookService} />
))}
```

Ý nghĩa:

- dữ liệu nằm ở file data
- hiển thị nằm ở `ServiceCard`
- xử lý click đặt lịch nằm ở `handleBookService`

### 4.4. Muốn làm phần “sản phẩm nổi bật” thì cần code gì
Tương tự:

```tsx
const featuredProducts = products.slice(0, 6);
```

Sau đó render:

```tsx
{featuredProducts.map((product) => (
  <ProductCard product={product} />
))}
```

### 4.5. Muốn làm phần “bài viết mới nhất” thì cần code gì

```tsx
const latestBlogs = blogPosts.slice(0, 3);
```

Rồi render:

```tsx
{latestBlogs.map((post) => (
  <BlogCard post={post} />
))}
```

### 4.6. Phần form đăng ký nhận tin làm như thế nào
Trong `Home.tsx`:

- dùng `useState` để giữ biến `email`
- dùng `handleSubscribe` để chặn submit mặc định
- hiện tại mới xóa input, chưa gửi dữ liệu đi server

Điều này có nghĩa:

- giao diện đã có
- nghiệp vụ gửi email chưa hoàn thiện

## 5. Trang dịch vụ

### 5.1. Trang dịch vụ nằm ở đâu

- `src/pages/Services.tsx`

### 5.2. Muốn hiển thị toàn bộ dịch vụ thì cần code gì
Dữ liệu nằm ở:

- `src/data/services.ts`

Trang dịch vụ render như sau:

```tsx
{services.map((service) => (
  <ServiceCard service={service} onBook={handleBookService} />
))}
```

### 5.3. Thẻ dịch vụ được code ở đâu

- `src/components/ServiceCard.tsx`

File này chịu trách nhiệm:

- hiển thị tên dịch vụ
- hiển thị mô tả
- hiển thị giá và thời lượng
- hiển thị danh sách feature
- hiển thị nút “Đặt lịch ngay”

### 5.4. Phần quy trình đặt lịch làm như thế nào
Trong `Services.tsx`, quy trình được hard-code thành mảng `processSteps`.

Ví dụ:

```tsx
const processSteps = [
  { number: '01', title: 'Chọn dịch vụ', description: '...' },
  { number: '02', title: 'Đặt lịch hẹn', description: '...' },
  { number: '03', title: 'Xác nhận & Sử dụng', description: '...' },
];
```

Rồi dùng `.map()` để render từng bước.

### 5.5. Phần đánh giá khách hàng làm như thế nào
Cũng trong `Services.tsx`, testimonial nằm ở mảng `testimonials` rồi render lặp bằng `.map()`.

Khi giảng viên hỏi “đánh giá khách hàng có lấy từ backend không”, câu trả lời hiện tại là:

- chưa
- dữ liệu đang là dữ liệu tĩnh trong component

## 6. Chức năng đặt lịch dịch vụ

### 6.1. Giao diện đặt lịch nằm ở đâu

- `src/components/BookingDialog.tsx`

### 6.2. Những phần code chính để tạo form đặt lịch
Trong `BookingDialog.tsx` có các phần:

- `TIME_SLOTS`: danh sách giờ hẹn
- `PET_TYPES`: loại thú cưng
- `values`: state của form
- `errors`: state lỗi validate
- `validate()`: hàm kiểm tra dữ liệu
- `handleSubmit()`: hàm submit form

### 6.3. Muốn làm select giờ hẹn thì cần code gì

```tsx
const TIME_SLOTS = ['08:00', '08:30', '09:00', ...];
```

Render:

```tsx
{TIME_SLOTS.map((time) => (
  <option key={time} value={time}>
    {time}
  </option>
))}
```

### 6.4. Muốn kiểm tra hợp lệ form thì cần code gì
Trong `validate()`:

- kiểm tra ngày có rỗng không
- kiểm tra giờ có rỗng không
- kiểm tra tên thú cưng
- kiểm tra loại thú cưng
- kiểm tra số điện thoại
- kiểm tra email

Ví dụ:

```tsx
if (!/^[0-9]{10}$/.test(values.customerPhone)) {
  nextErrors.customerPhone = 'Số điện thoại phải có 10 chữ số';
}
```

### 6.5. Lưu booking ở đâu
`BookingDialog` không tự lưu dữ liệu mà gọi:

- `createBooking` từ `useBooking`

Tức là:

- component chịu trách nhiệm nhập liệu
- store chịu trách nhiệm lưu dữ liệu

## 7. Store đặt lịch

### 7.1. Store nằm ở đâu

- `src/hooks/useBooking.ts`

### 7.2. Muốn lưu booking thì cần code gì
Store có hàm:

```tsx
createBooking: (service, date, time, petInfo, customerInfo) => {
  const newBooking = {
    id: ...,
    serviceId: service.id,
    serviceName: service.title,
    date,
    time,
    petInfo,
    customerInfo,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
}
```

Điểm cần nói khi trình bày:

- booking hiện chỉ lưu client-side
- chưa gửi lên server
- chưa có trang admin để xem booking

## 8. Trang cửa hàng

### 8.1. Trang cửa hàng nằm ở đâu

- `src/pages/Shop.tsx`

### 8.2. Muốn làm bộ lọc sản phẩm thì cần code gì
Trang `Shop.tsx` giữ state:

- `selectedCategory`
- `selectedPriceRange`
- `searchQuery`
- `displayCount`

Rồi dùng `useMemo` để lọc:

```tsx
const filteredProducts = useMemo(() => {
  return products.filter((product) => {
    ...
  });
}, [selectedCategory, selectedPriceRange, searchQuery]);
```

Ý nghĩa:

- dữ liệu gốc không bị sửa
- chỉ tạo danh sách mới theo điều kiện lọc

### 8.3. Giao diện bộ lọc nằm ở đâu

- `src/components/ProductFilters.tsx`

File này làm:

- ô tìm kiếm
- danh mục
- khoảng giá
- giao diện riêng cho desktop
- giao diện riêng cho mobile

### 8.4. Muốn render sản phẩm thì cần code gì
Trong `Shop.tsx`:

```tsx
{displayedProducts.map((product) => (
  <ProductCard product={product} />
))}
```

Ở đây:

- `filteredProducts` là danh sách sau lọc
- `displayedProducts` là danh sách hiển thị theo phân trang “xem thêm”

### 8.5. Nút “xem thêm sản phẩm” làm như thế nào

```tsx
const handleLoadMore = () => {
  setDisplayCount(prev => Math.min(prev + PRODUCTS_PER_PAGE, filteredProducts.length));
};
```

Khi bấm:

- tăng số lượng phần tử hiển thị
- không gọi API
- không đổi trang thực sự

## 9. Thẻ sản phẩm

### 9.1. Product card nằm ở đâu

- `src/components/ProductCard.tsx`

### 9.2. Muốn hiển thị sao đánh giá thì cần code gì
Trong file có hàm:

```tsx
const renderStars = (rating: number) => {
  return Array.from({ length: 5 }, (_, index) => (
    <Star ... />
  ));
};
```

### 9.3. Muốn thêm sản phẩm vào giỏ thì cần code gì

```tsx
const { addToCart } = useCart();

const handleAddToCart = () => {
  if (product.inStock) {
    addToCart(product);
  }
};
```

Ý nghĩa:

- `ProductCard` chỉ phát lệnh thêm
- logic cộng dồn số lượng nằm trong store

## 10. Store giỏ hàng

### 10.1. Store nằm ở đâu

- `src/hooks/useCart.ts`

### 10.2. Muốn làm chức năng thêm vào giỏ thì cần code gì

```tsx
addToCart: (product: Product) => {
  set((state) => {
    const existingItem = state.items.find(
      (item) => item.product.id === product.id
    );
    ...
  });
}
```

Store này có đầy đủ:

- `addToCart`
- `removeFromCart`
- `updateQuantity`
- `clearCart`
- `getTotalItems`
- `getTotalPrice`

### 10.3. Vì sao giỏ hàng vẫn còn khi reload trang
Vì store dùng:

- `persist`

Tức là dữ liệu được lưu trong local storage với key:

- `pet-care-cart`

## 11. Giỏ hàng dạng drawer

### 11.1. Drawer nằm ở đâu

- `src/components/CartDrawer.tsx`

### 11.2. Muốn làm giao diện giỏ hàng thì cần code gì
File này gồm:

- overlay nền đen
- khung drawer trượt từ phải sang
- danh sách item trong giỏ
- nút tăng giảm số lượng
- nút xóa
- phần tổng tiền

### 11.3. Tăng giảm số lượng làm như thế nào

```tsx
onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
```

### 11.4. Xóa sản phẩm làm như thế nào

```tsx
onClick={() => removeFromCart(item.product.id)}
```

### 11.5. Tổng tiền tính ở đâu
`CartDrawer` chỉ gọi:

- `getTotalPrice()`

Phần tính thật nằm trong `useCart.ts`.

### 11.6. Thanh toán hiện làm đến đâu
Hiện tại nút thanh toán đang chỉ là:

```tsx
window.alert('Chức năng thanh toán đang được phát triển')
```

Tức là:

- UI đã có
- nghiệp vụ thanh toán chưa triển khai

## 12. Trang blog

### 12.1. Trang blog nằm ở đâu

- `src/pages/Blog.tsx`

### 12.2. Muốn làm bộ lọc bài viết thì cần code gì
Trong `Blog.tsx` có:

- `BLOG_CATEGORIES`
- `selectedCategory`
- `searchQuery`
- `filteredPosts`

Logic lọc:

```tsx
const filteredPosts = useMemo(() => {
  return blogPosts.filter((post) => {
    const matchesCategory = ...
    const matchesSearch = ...
    return matchesCategory && matchesSearch;
  });
}, [selectedCategory, searchQuery]);
```

### 12.3. Bài viết nổi bật và bài gần đây làm thế nào

```tsx
const featuredPost = blogPosts[0];
const recentPosts = blogPosts.slice(1, 4);
```

Ý nghĩa:

- bài đầu tiên được chọn làm nổi bật
- 3 bài tiếp theo thành danh sách gần đây

### 12.4. Danh mục bài viết đếm số lượng như thế nào

```tsx
const categories = Array.from(new Set(blogPosts.map(post => post.category)));
```

Rồi khi render:

```tsx
const count = blogPosts.filter(post => post.category === category).length;
```

## 13. Thẻ blog

### 13.1. Blog card nằm ở đâu

- `src/components/BlogCard.tsx`

### 13.2. Muốn click vào card để sang trang chi tiết thì cần code gì

```tsx
const detailPath = ROUTE_PATHS.BLOG_DETAIL.replace(':id', post.id);
```

Rồi bọc card trong:

```tsx
<Link to={detailPath}>...</Link>
```

## 14. Trang chi tiết bài viết

### 14.1. Trang chi tiết nằm ở đâu

- `src/pages/BlogDetail.tsx`

### 14.2. Cách lấy đúng bài viết theo id

```tsx
const { id } = useParams<{ id: string }>();
const post = blogPosts.find((p) => p.id === id);
```

### 14.3. Bài viết liên quan làm như thế nào

```tsx
const relatedPosts = blogPosts
  .filter((p) => p.id !== post.id && p.category === post.category)
  .slice(0, 3);
```

### 14.4. Nút chia sẻ link làm như thế nào
Trong `handleShare()`:

- mở Facebook share URL
- mở Twitter share URL
- copy link bằng `navigator.clipboard.writeText()`

### 14.5. Nội dung HTML hiển thị bằng gì

```tsx
dangerouslySetInnerHTML={{ __html: post.content }}
```

Đây là điểm cần nói rõ với giảng viên:

- tiện cho dữ liệu HTML blog
- nhưng nếu dữ liệu từ nguồn ngoài thì phải sanitize

## 15. Trang giới thiệu

### 15.1. Trang nằm ở đâu

- `src/pages/About.tsx`

### 15.2. Muốn làm các khối “giá trị cốt lõi”, “đội ngũ”, “thống kê” thì cần code gì
Trong `About.tsx`, các phần này đều được làm theo cùng một mẫu:

1. tạo mảng dữ liệu
2. dùng `.map()` render từng item

Ví dụ:

- `stats`
- `values`
- `team`

Đây là cách viết tốt vì:

- dễ mở rộng
- dễ đổi dữ liệu
- không lặp JSX quá nhiều

## 16. Animation và giao diện

### 16.1. Animation dùng chung nằm ở đâu

- `src/lib/motion.ts`

### 16.2. Muốn làm hiệu ứng hover card, fade in, stagger thì cần code gì
File này đã chuẩn bị sẵn:

- `springPresets`
- `fadeInUp`
- `staggerContainer`
- `staggerItem`
- `hoverLift`

Điều đó có nghĩa:

- khi làm một section mới, chỉ cần import preset
- không cần viết lại animation từ đầu

## 17. Dữ liệu nằm ở đâu nếu muốn sửa nội dung

Nếu muốn sửa nội dung hiển thị mà không động vào layout, cần vào các file:

- `src/data/products.ts`: sửa sản phẩm
- `src/data/services.ts`: sửa dịch vụ
- `src/data/blogs.ts`: sửa bài viết

Ví dụ:

- muốn đổi tên sản phẩm thì sửa trong `products.ts`
- muốn đổi mô tả dịch vụ thì sửa trong `services.ts`
- muốn thêm bài blog thì thêm object mới trong `blogs.ts`

## 18. Phần nào còn thiếu hoặc đang mô phỏng

### 18.1. Thanh toán
Đang là `alert`, chưa có payment thật.

### 18.2. Đặt lịch
Đã có UI và local storage, nhưng chưa có backend.

### 18.3. Đăng ký email
Mới có form, chưa gửi dữ liệu đi đâu.

### 18.4. Dữ liệu
Toàn bộ dữ liệu hiện là hard-code.

## 19. Cách trình bày với giảng viên

Khi giảng viên hỏi “phần này em làm ở đâu”, bạn có thể trả lời theo mẫu:

1. Giao diện nằm ở component nào
2. Dữ liệu lấy từ file nào
3. Logic xử lý nằm ở hook/store nào

Ví dụ:

- menu: `Layout.tsx`
- đặt lịch: `BookingDialog.tsx` + `useBooking.ts`
- giỏ hàng: `ProductCard.tsx` + `CartDrawer.tsx` + `useCart.ts`
- blog: `Blog.tsx` + `BlogCard.tsx` + `BlogDetail.tsx`

## 20. Kết luận

Phiên bản tài liệu này giúp nối trực tiếp giữa giao diện và mã nguồn. Đây là dạng tài liệu rất phù hợp khi:

- bảo vệ đồ án
- giải trình code với giảng viên
- ôn tập trước khi thuyết trình
- bàn giao project cho người khác

Nếu cần nâng cấp tiếp, có thể bổ sung thêm:

- ảnh chụp từng phần giao diện
- sơ đồ component tree
- sơ đồ luồng dữ liệu
- trích đoạn code ngắn cho từng phần

