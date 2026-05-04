import { motion } from 'framer-motion';
import { Heart, Shield, Users, Award, Phone, Mail, MapPin } from 'lucide-react';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const stats = [
  { value: '5000+', label: 'Khách hàng tin tưởng' },
  { value: '15+', label: 'Dịch vụ chuyên nghiệp' },
  { value: '8', label: 'Năm kinh nghiệm' },
  { value: '98%', label: 'Khách hàng hài lòng' },
];

const values = [
  {
    icon: Heart,
    title: 'Yêu thương',
    description: 'Chúng tôi đối xử với mỗi thú cưng như thành viên gia đình, mang đến sự chăm sóc tận tâm và chu đáo nhất.',
  },
  {
    icon: Shield,
    title: 'Chuyên nghiệp',
    description: 'Đội ngũ bác sĩ thú y và chuyên gia được đào tạo bài bản, trang thiết bị hiện đại đạt chuẩn quốc tế.',
  },
  {
    icon: Users,
    title: 'Tận tâm',
    description: 'Luôn lắng nghe và thấu hiểu nhu cầu của khách hàng, đồng hành cùng bạn trong hành trình chăm sóc thú cưng.',
  },
  {
    icon: Award,
    title: 'Uy tín',
    description: 'Cam kết chất lượng dịch vụ, minh bạch trong mọi hoạt động, xây dựng niềm tin bền vững với khách hàng.',
  },
];

const team = [
  {
    name: 'BS. Nguyễn Văn An',
    role: 'Bác sĩ thú y trưởng',
    bio: 'Hơn 10 năm kinh nghiệm trong lĩnh vực chăm sóc và điều trị thú cưng. Chuyên gia về nội khoa và phẫu thuật.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&auto=format&fit=crop',
  },
  {
    name: 'BS. Trần Thị Bình',
    role: 'Chuyên gia dinh dưỡng',
    bio: 'Chuyên sâu về dinh dưỡng và chế độ ăn cho thú cưng. Tư vấn chế độ ăn phù hợp cho từng giai đoạn phát triển.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&auto=format&fit=crop',
  },
  {
    name: 'Lê Minh Châu',
    role: 'Chuyên viên Grooming',
    bio: 'Chuyên gia tạo kiểu và chăm sóc lông cho thú cưng. Đã tham gia nhiều cuộc thi grooming quốc tế.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&auto=format&fit=crop',
  },
  {
    name: 'Phạm Hoàng Dũng',
    role: 'Huấn luyện viên',
    bio: 'Chuyên gia huấn luyện và tư vấn hành vi thú cưng. Giúp thú cưng của bạn trở nên ngoan ngoãn và thân thiện.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&auto=format&fit=crop',
  },
];

export default function About() {
  return (
    <div className="min-h-screen">
      <motion.section
        className="relative h-[60vh] flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={springPresets.smooth}
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=1920&auto=format&fit=crop"
            alt="Về chúng tôi"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-6"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={springPresets.gentle}
          >
            Về Chúng Tôi
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ ...springPresets.gentle, delay: 0.1 }}
          >
            Đồng hành cùng bạn trong hành trình chăm sóc thú cưng yêu quý
          </motion.p>
        </div>
      </motion.section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid md:grid-cols-2 gap-12 items-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={staggerItem}>
              <h2 className="text-4xl font-bold mb-6">Câu Chuyện Của Chúng Tôi</h2>
              <div className="space-y-6 text-muted-foreground">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Lịch Sử Hình Thành</h3>
                  <p>
                    Được thành lập vào năm 2016, chúng tôi bắt đầu từ một phòng khám nhỏ với niềm đam mê chăm sóc thú cưng. 
                    Qua 8 năm phát triển, chúng tôi đã trở thành một trong những trung tâm chăm sóc thú cưng uy tín nhất tại Việt Nam.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Sứ Mệnh</h3>
                  <p>
                    Mang đến dịch vụ chăm sóc thú cưng chất lượng cao, chuyên nghiệp và tận tâm. 
                    Chúng tôi cam kết đồng hành cùng bạn trong việc bảo vệ sức khỏe và hạnh phúc của những người bạn bốn chân.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Tầm Nhìn</h3>
                  <p>
                    Trở thành địa chỉ tin cậy hàng đầu cho mọi nhu cầu chăm sóc thú cưng tại Việt Nam. 
                    Chúng tôi không ngừng nâng cao chất lượng dịch vụ và mở rộng mạng lưới để phục vụ nhiều khách hàng hơn.
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={staggerItem} className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=1920&auto=format&fit=crop"
                  alt="Phòng khám"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={springPresets.gentle}
          >
            <h2 className="text-4xl font-bold mb-4">Giá Trị Cốt Lõi</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Những giá trị định hướng mọi hoạt động của chúng tôi
            </p>
          </motion.div>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div key={index} variants={staggerItem}>
                  <Card className="h-full hover:shadow-lg transition-shadow duration-200">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={springPresets.gentle}
          >
            <h2 className="text-4xl font-bold mb-4">Đội Ngũ Chuyên Gia</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Những người đồng hành cùng bạn chăm sóc thú cưng
            </p>
          </motion.div>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {team.map((member, index) => (
              <motion.div key={index} variants={staggerItem}>
                <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow duration-200">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={springPresets.gentle}
          >
            <h2 className="text-4xl font-bold mb-6">Liên Hệ Với Chúng Tôi</h2>
            <p className="text-muted-foreground text-lg mb-12">
              Hãy để chúng tôi đồng hành cùng bạn chăm sóc thú cưng yêu quý
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Điện thoại</h3>
                <p className="text-muted-foreground">1900 xxxx</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-muted-foreground">contact@petcare.vn</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Địa chỉ</h3>
                <p className="text-muted-foreground">123 Đường ABC, Quận 1, TP.HCM</p>
              </div>
            </div>
            <Button size="lg" className="text-lg px-8">
              Đặt Lịch Ngay
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
