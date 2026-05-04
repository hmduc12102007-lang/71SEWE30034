import { BlogPost } from '@/lib/index';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Hướng dẫn tiêm phòng vaccine cho chó mèo đầy đủ nhất',
    excerpt: 'Lịch tiêm phòng vaccine chuẩn cho thú cưng từ 6 tuần tuổi đến trưởng thành. Tìm hiểu các loại vaccine cần thiết và thời điểm tiêm phòng phù hợp.',
    content: `<h2>Tại sao cần tiêm phòng vaccine cho thú cưng?</h2>
<p>Tiêm phòng vaccine là biện pháp phòng ngừa quan trọng nhất giúp bảo vệ thú cưng khỏi các bệnh truyền nhiễm nguy hiểm. Vaccine kích thích hệ miễn dịch sản sinh kháng thể, giúp cơ thể chống lại virus và vi khuẩn.</p>

<h2>Lịch tiêm phòng cho chó con</h2>
<ul>
<li><strong>6-8 tuần tuổi:</strong> Vaccine 5 bệnh (Parvo, Distemper, Hepatitis, Parainfluenza, Adenovirus)</li>
<li><strong>10-12 tuần tuổi:</strong> Nhắc lại vaccine 5 bệnh + Vaccine dại</li>
<li><strong>14-16 tuần tuổi:</strong> Nhắc lại vaccine 5 bệnh + Vaccine dại lần 2</li>
<li><strong>Hàng năm:</strong> Nhắc lại vaccine 5 bệnh và vaccine dại</li>
</ul>

<h2>Lịch tiêm phòng cho mèo con</h2>
<ul>
<li><strong>6-8 tuần tuổi:</strong> Vaccine 3 bệnh (Panleukopenia, Calicivirus, Rhinotracheitis)</li>
<li><strong>10-12 tuần tuổi:</strong> Nhắc lại vaccine 3 bệnh + Vaccine dại</li>
<li><strong>14-16 tuần tuổi:</strong> Nhắc lại vaccine 3 bệnh + Vaccine dại lần 2</li>
<li><strong>Hàng năm:</strong> Nhắc lại vaccine 3 bệnh và vaccine dại</li>
</ul>

<h2>Lưu ý quan trọng</h2>
<p>Chỉ tiêm phòng khi thú cưng khỏe mạnh, không bị ốm hoặc suy dinh dưỡng. Tẩy giun trước khi tiêm phòng 1-2 tuần. Theo dõi sát sao sau tiêm 24-48 giờ để phát hiện phản ứng phụ.</p>`,
    author: 'BS. Nguyễn Văn An',
    date: '2026-04-05',
    category: 'Tiêm phòng',
    image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=600&fit=crop',
    readTime: '8 phút đọc',
  },
  {
    id: '2',
    title: 'Chăm sóc thú cưng sau khi tiêm phòng vaccine',
    excerpt: 'Những điều cần lưu ý và cách chăm sóc thú cưng sau tiêm phòng để đảm bảo an toàn và hiệu quả vaccine tốt nhất.',
    content: `<h2>Phản ứng bình thường sau tiêm phòng</h2>
<p>Sau khi tiêm phòng, thú cưng có thể xuất hiện một số phản ứng nhẹ như: sưng nhẹ tại vị trí tiêm, mệt mỏi, ăn uống kém trong 24-48 giờ. Đây là phản ứng bình thường khi cơ thể đang tạo kháng thể.</p>

<h2>Cách chăm sóc sau tiêm phòng</h2>
<ul>
<li><strong>Nghỉ ngơi:</strong> Để thú cưng nghỉ ngơi thoải mái, tránh vận động mạnh trong 2-3 ngày</li>
<li><strong>Dinh dưỡng:</strong> Cho ăn thức ăn dễ tiêu, bổ sung vitamin C tăng cường miễn dịch</li>
<li><strong>Vệ sinh:</strong> Tránh tắm trong 3-5 ngày sau tiêm, giữ vệ sinh khô ráo</li>
<li><strong>Theo dõi:</strong> Kiểm tra nhiệt độ cơ thể, quan sát tình trạng ăn uống và đại tiểu</li>
</ul>

<h2>Dấu hiệu cần đến bác sĩ ngay</h2>
<p>Nếu thú cưng có các triệu chứng: sốt cao trên 39.5°C, nôn mửa liên tục, tiêu chảy, khó thở, sưng mặt hoặc phát ban nghiêm trọng - cần đưa đến phòng khám ngay lập tức.</p>

<h2>Lịch tái khám</h2>
<p>Đặt lịch tái khám theo hẹn của bác sĩ để tiêm mũi nhắc lại. Mang theo sổ tiêm phòng để theo dõi lịch sử vaccine đầy đủ.</p>`,
    author: 'BS. Trần Thị Bình',
    date: '2026-04-03',
    category: 'Chăm sóc',
    image: 'https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=800&h=600&fit=crop',
    readTime: '6 phút đọc',
  },
  {
    id: '3',
    title: 'Dinh dưỡng cân bằng cho chó mèo khỏe mạnh',
    excerpt: 'Hướng dẫn xây dựng chế độ dinh dưỡng khoa học cho thú cưng theo từng độ tuổi và tình trạng sức khỏe.',
    content: `<h2>Nguyên tắc dinh dưỡng cơ bản</h2>
<p>Thú cưng cần chế độ ăn cân bằng gồm: protein (25-30%), chất béo (10-15%), carbohydrate (30-40%), vitamin và khoáng chất. Tỷ lệ này thay đổi theo độ tuổi và hoạt động.</p>

<h2>Dinh dưỡng theo độ tuổi</h2>
<h3>Chó mèo con (2-12 tháng)</h3>
<ul>
<li>Protein cao 30-35% hỗ trợ phát triển cơ bắp</li>
<li>DHA, EPA cho não bộ và thị lực</li>
<li>Canxi, phospho cho xương chắc khỏe</li>
<li>Cho ăn 3-4 bữa/ngày</li>
</ul>

<h3>Chó mèo trưởng thành (1-7 tuổi)</h3>
<ul>
<li>Protein 25-30% duy trì cơ bắp</li>
<li>Chất xơ hỗ trợ tiêu hóa</li>
<li>Omega 3-6 cho lông da đẹp</li>
<li>Cho ăn 2 bữa/ngày</li>
</ul>

<h3>Chó mèo cao tuổi (7+ tuổi)</h3>
<ul>
<li>Protein dễ tiêu 22-25%</li>
<li>Glucosamine cho khớp</li>
<li>Chất chống oxi hóa</li>
<li>Kiểm soát calo tránh béo phì</li>
</ul>

<h2>Thực phẩm nên tránh</h2>
<p>Chocolate, nho, hành tây, tỏi, xương gà, thức ăn nhiều muối, đường, gia vị. Những thực phẩm này có thể gây ngộ độc nghiêm trọng.</p>`,
    author: 'BS. Lê Minh Châu',
    date: '2026-03-28',
    category: 'Dinh dưỡng',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=600&fit=crop',
    readTime: '10 phút đọc',
  },
  {
    id: '4',
    title: 'Phòng ngừa bệnh ký sinh trùng cho thú cưng',
    excerpt: 'Hướng dẫn tẩy giun, phòng ve rận và các biện pháp phòng ngừa ký sinh trùng hiệu quả cho chó mèo.',
    content: `<h2>Các loại ký sinh trùng phổ biến</h2>
<p>Thú cưng có thể bị nhiễm ký sinh trùng đường ruột (giun đũa, giun móc, giun dây), ký sinh trùng ngoài da (ve, rận, ghẻ) và ký sinh trùng máu (giun tim). Mỗi loại cần biện pháp phòng ngừa riêng.</p>

<h2>Lịch tẩy giun định kỳ</h2>
<ul>
<li><strong>Chó mèo con:</strong> Tẩy giun lần đầu lúc 2 tuần tuổi, sau đó mỗi 2 tuần cho đến 3 tháng tuổi</li>
<li><strong>3-6 tháng tuổi:</strong> Tẩy giun mỗi tháng</li>
<li><strong>Trên 6 tháng:</strong> Tẩy giun mỗi 3 tháng</li>
<li><strong>Thú cưng ra ngoài thường xuyên:</strong> Tẩy giun mỗi 1-2 tháng</li>
</ul>

<h2>Phòng ve rận</h2>
<p>Sử dụng thuốc nhỏ gáy hoặc viên uống phòng ve rận hàng tháng. Vệ sinh môi trường sống, giặt đồ dùng thường xuyên. Kiểm tra lông da sau mỗi lần đi chơi ngoài trời.</p>

<h2>Dấu hiệu nhiễm ký sinh trùng</h2>
<ul>
<li>Tiêu chảy, phân có máu hoặc nhầy</li>
<li>Bụng phình to, sụt cân</li>
<li>Ngứa ngáy, rụng lông bất thường</li>
<li>Nôn mửa, ăn kém</li>
<li>Ho, khó thở (giun tim)</li>
</ul>

<h2>Phòng ngừa giun tim</h2>
<p>Cho uống thuốc phòng giun tim hàng tháng, đặc biệt quan trọng ở vùng có nhiều muỗi. Xét nghiệm máu định kỳ để phát hiện sớm.</p>`,
    author: 'BS. Phạm Văn Đức',
    date: '2026-03-25',
    category: 'Phòng bệnh',
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=800&h=600&fit=crop',
    readTime: '7 phút đọc',
  },
  {
    id: '5',
    title: 'Huấn luyện chó cơ bản cho người mới bắt đầu',
    excerpt: 'Các bài tập huấn luyện cơ bản giúp chó nghe lời, biết vâng lời và có hành vi tốt trong gia đình.',
    content: `<h2>Nguyên tắc huấn luyện hiệu quả</h2>
<p>Huấn luyện dựa trên phương pháp khen thưởng tích cực. Kiên nhẫn, nhất quán và lặp lại đều đặn. Mỗi buổi tập 10-15 phút, 2-3 lần/ngày. Không la mắng hay trừng phạt thể xác.</p>

<h2>Bài tập cơ bản</h2>
<h3>1. Ngồi (Sit)</h3>
<p>Cầm thức ăn phía trên đầu chó, di chuyển về phía sau. Khi chó ngồi xuống, nói "Ngồi" và cho thưởng. Lặp lại 5-10 lần mỗi buổi.</p>

<h3>2. Nằm (Down)</h3>
<p>Từ tư thế ngồi, đưa thức ăn xuống sàn giữa hai chân trước. Khi chó nằm xuống, nói "Nằm" và thưởng. Tăng dần thời gian giữ tư thế.</p>

<h3>3. Ở lại (Stay)</h3>
<p>Cho chó ngồi, giơ tay ra hiệu "Ở lại", lùi 1 bước. Nếu chó không di chuyển, quay lại và thưởng. Tăng dần khoảng cách và thời gian.</p>

<h3>4. Đến đây (Come)</h3>
<p>Gọi tên chó + "Đến đây" với giọng vui vẻ. Khi chó đến, thưởng ngay. Luyện tập trong nhà trước, sau đó ra ngoài.</p>

<h2>Xử lý hành vi không mong muốn</h2>
<ul>
<li><strong>Cắn phá đồ:</strong> Cung cấp đồ chơi nhai, tập trung năng lượng vào hoạt động</li>
<li><strong>Sủa quá nhiều:</strong> Dạy lệnh "Im lặng", chuyển hướng chú ý</li>
<li><strong>Nhảy lên người:</strong> Quay lưng, chỉ chú ý khi 4 chân chạm đất</li>
</ul>

<h2>Xã hội hóa</h2>
<p>Cho chó tiếp xúc với nhiều người, động vật và môi trường khác nhau từ nhỏ. Điều này giúp chó tự tin, thân thiện và ít sợ hãi.</p>`,
    author: 'Huấn luyện viên Hoàng Minh',
    date: '2026-03-20',
    category: 'Huấn luyện',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop',
    readTime: '12 phút đọc',
  },
  {
    id: '6',
    title: 'Chăm sóc răng miệng cho chó mèo đúng cách',
    excerpt: 'Hướng dẫn vệ sinh răng miệng, phòng ngừa cao răng và bệnh nha chu cho thú cưng của bạn.',
    content: `<h2>Tầm quan trọng của vệ sinh răng miệng</h2>
<p>80% chó mèo trên 3 tuổi mắc bệnh nha chu. Cao răng tích tụ gây viêm lợi, nhiễm trùng, thậm chí ảnh hưởng tim, gan, thận. Vệ sinh răng miệng định kỳ giúp phòng ngừa hiệu quả.</p>

<h2>Cách đánh răng cho thú cưng</h2>
<h3>Chuẩn bị</h3>
<ul>
<li>Bàn chải răng chuyên dụng cho thú cưng</li>
<li>Kem đánh răng cho chó mèo (không dùng kem người)</li>
<li>Khăn gạc hoặc bàn chải ngón tay</li>
</ul>

<h3>Quy trình</h3>
<ol>
<li>Cho thú cưng làm quen với việc chạm vào miệng trong vài ngày</li>
<li>Cho nếm kem đánh răng để quen mùi vị</li>
<li>Nhẹ nhàng nâng môi, chải răng theo chuyển động tròn</li>
<li>Tập trung vào mặt ngoài răng, gần lợi</li>
<li>Đánh răng 2-3 lần/tuần, lý tưởng là hàng ngày</li>
</ol>

<h2>Phương pháp bổ trợ</h2>
<ul>
<li><strong>Xương gặm:</strong> Xương da bò, đồ chơi nhai giúp làm sạch răng tự nhiên</li>
<li><strong>Thức ăn khô:</strong> Hạt khô giúp cọ sạch cao răng khi nhai</li>
<li><strong>Nước súc miệng:</strong> Thêm vào nước uống hàng ngày</li>
<li><strong>Gel vệ sinh:</strong> Bôi trực tiếp lên răng và lợi</li>
</ul>

<h2>Dấu hiệu cần đến bác sĩ</h2>
<ul>
<li>Hơi thở hôi nặng</li>
<li>Lợi đỏ, sưng, chảy máu</li>
<li>Răng lung lay hoặc gãy</li>
<li>Khó ăn, chảy nước dãi nhiều</li>
<li>Sưng mặt, mũi chảy mủ</li>
</ul>

<h2>Lấy cao răng định kỳ</h2>
<p>Nên lấy cao răng chuyên nghiệp 6-12 tháng/lần tùy tình trạng. Thú cưng sẽ được gây mê nhẹ, lấy cao răng bằng siêu âm và đánh bóng răng.</p>`,
    author: 'BS. Nguyễn Thị Hoa',
    date: '2026-03-15',
    category: 'Chăm sóc',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&h=600&fit=crop',
    readTime: '9 phút đọc',
  },
  {
    id: '7',
    title: 'Cách nhận biết và xử lý khi thú cưng bị stress',
    excerpt: 'Tìm hiểu các dấu hiệu stress ở chó mèo và cách giúp thú cưng vượt qua căng thẳng, lo âu.',
    content: `<h2>Nguyên nhân gây stress</h2>
<p>Thú cưng có thể bị stress do: thay đổi môi trường sống, thiếu vận động, ồn ào, xa chủ, gặp người/động vật lạ, đau ốm, hoặc thiếu kích thích tinh thần.</p>

<h2>Dấu hiệu stress ở chó</h2>
<ul>
<li>Sủa, tru, rên rỉ liên tục</li>
<li>Phá hoại đồ đạc</li>
<li>Đi vệ sinh bừa bãi trong nhà</li>
<li>Liếm chân, cắn lông quá mức</li>
<li>Thở gấp, chảy nước dãi</li>
<li>Ăn kém, giảm cân</li>
<li>Tránh né, ẩn nấp</li>
</ul>

<h2>Dấu hiệu stress ở mèo</h2>
<ul>
<li>Ẩn nấp, tránh tiếp xúc</li>
<li>Đánh dấu lãnh thổ bằng nước tiểu</li>
<li>Gãi, liếm lông quá mức gây rụng lông</li>
<li>Thay đổi thói quen ăn uống</li>
<li>Hung hăng hoặc sợ hãi bất thường</li>
<li>Kêu meo meo liên tục</li>
</ul>

<h2>Cách giảm stress</h2>
<h3>Tạo môi trường an toàn</h3>
<ul>
<li>Cung cấp nơi ẩn náu riêng tư</li>
<li>Giữ môi trường yên tĩnh, ổn định</li>
<li>Duy trì thói quen hàng ngày</li>
</ul>

<h3>Tăng cường hoạt động</h3>
<ul>
<li>Dắt đi dạo đều đặn</li>
<li>Chơi đùa, tương tác nhiều hơn</li>
<li>Cung cấp đồ chơi kích thích trí tuệ</li>
</ul>

<h3>Liệu pháp hỗ trợ</h3>
<ul>
<li>Tinh dầu lavender, chamomile (dùng an toàn cho thú cưng)</li>
<li>Nhạc thư giãn cho thú cưng</li>
<li>Pheromone tổng hợp (Adaptil cho chó, Feliway cho mèo)</li>
<li>Massage nhẹ nhàng</li>
</ul>

<h2>Khi nào cần bác sĩ</h2>
<p>Nếu stress kéo dài trên 2 tuần, ảnh hưởng nghiêm trọng đến sức khỏe, hoặc có hành vi tự gây thương tích - cần tư vấn bác sĩ thú y hoặc chuyên gia hành vi.</p>`,
    author: 'Chuyên gia hành vi Trần Lan',
    date: '2026-03-10',
    category: 'Chăm sóc',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=600&fit=crop',
    readTime: '8 phút đọc',
  },
  {
    id: '8',
    title: 'Chăm sóc thú cưng cao tuổi - Những điều cần biết',
    excerpt: 'Hướng dẫn chăm sóc chó mèo cao tuổi, phát hiện sớm bệnh lý và nâng cao chất lượng cuộc sống cho thú cưng già.',
    content: `<h2>Khi nào thú cưng được coi là cao tuổi?</h2>
<p>Chó nhỏ (dưới 10kg): từ 10-11 tuổi. Chó trung bình: từ 8-9 tuổi. Chó lớn: từ 6-7 tuổi. Mèo: từ 11-12 tuổi. Thú cưng cao tuổi cần chăm sóc đặc biệt và kiểm tra sức khỏe thường xuyên hơn.</p>

<h2>Thay đổi thường gặp</h2>
<h3>Thể chất</h3>
<ul>
<li>Giảm khả năng vận động, đau khớp</li>
<li>Thị lực, thính lực suy giảm</li>
<li>Răng yếu, khó nhai</li>
<li>Lông bạc, da khô</li>
<li>Tăng/giảm cân bất thường</li>
</ul>

<h3>Hành vi</h3>
<ul>
<li>Ngủ nhiều hơn</li>
<li>Ít vui chơi, năng động</li>
<li>Lú lẫn, mất phương hướng</li>
<li>Thay đổi tính cách</li>
</ul>

<h2>Chế độ dinh dưỡng</h2>
<ul>
<li>Thức ăn dễ tiêu, protein chất lượng cao</li>
<li>Giảm calo nếu ít vận động</li>
<li>Bổ sung glucosamine, chondroitin cho khớp</li>
<li>Omega-3 cho não bộ và tim mạch</li>
<li>Chất chống oxi hóa (vitamin E, C)</li>
<li>Chia nhỏ bữa ăn, thức ăn mềm nếu răng yếu</li>
</ul>

<h2>Chăm sóc đặc biệt</h2>
<h3>Vận động</h3>
<p>Duy trì hoạt động nhẹ nhàng, đi dạo ngắn. Tránh vận động quá sức. Massage nhẹ giúp lưu thông máu.</p>

<h3>Môi trường</h3>
<ul>
<li>Nệm êm ái, ấm áp</li>
<li>Bát ăn, khay vệ sinh dễ tiếp cận</li>
<li>Tránh cầu thang, bề mặt trơn trượt</li>
<li>Ánh sáng đầy đủ nếu mắt kém</li>
</ul>

<h3>Vệ sinh</h3>
<p>Tắm rửa nhẹ nhàng, giữ ấm sau tắm. Chải lông thường xuyên. Cắt móng định kỳ. Vệ sinh răng miệng cẩn thận.</p>

<h2>Kiểm tra sức khỏe</h2>
<p>Khám định kỳ 6 tháng/lần. Xét nghiệm máu, nước tiểu hàng năm. Theo dõi cân nặng, ăn uống, đại tiểu. Phát hiện sớm các bệnh: thận, tim, tiểu đường, ung thư.</p>

<h2>Dấu hiệu cần gặp bác sĩ ngay</h2>
<ul>
<li>Khó thở, ho dai dẳng</li>
<li>Uống nước, đi tiểu nhiều bất thường</li>
<li>Nôn mửa, tiêu chảy kéo dài</li>
<li>Sụt cân nhanh</li>
<li>Khó đứng, đi lại</li>
<li>U cục bất thường</li>
</ul>`,
    author: 'BS. Võ Thị Mai',
    date: '2026-03-05',
    category: 'Chăm sóc',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=600&fit=crop',
    readTime: '11 phút đọc',
  },
];
