import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Clock, CheckCircle2, Star } from 'lucide-react';
import { Service } from '@/lib/index';
import { services } from '@/data/services';
import { ServiceCard } from '@/components/ServiceCard';
import { BookingDialog } from '@/components/BookingDialog';
import { springPresets, staggerContainer, staggerItem } from '@/lib/motion';

const processSteps = [
  {
    number: '01',
    title: 'Chọn dịch vụ',
    description: 'Lựa chọn dịch vụ phù hợp với nhu cầu của thú cưng',
  },
  {
    number: '02',
    title: 'Đặt lịch hẹn',
    description: 'Chọn ngày giờ thuận tiện và điền thông tin thú cưng',
  },
  {
    number: '03',
    title: 'Xác nhận & Sử dụng',
    description: 'Nhận xác nhận và đến sử dụng dịch vụ đúng hẹn',
  },
];

const testimonials = [
  {
    id: '1',
    name: 'Nguyễn Thị Mai',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    comment: 'Dịch vụ spa cho chó cưng của tôi rất tuyệt vời! Nhân viên chuyên nghiệp, thân thiện. Bé nhà tôi rất thích và trông đẹp hơn nhiều.',
    service: 'Spa & Grooming',
  },
  {
    id: '2',
    name: 'Trần Văn Hùng',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rating: 5,
    comment: 'Bác sĩ thú y rất tận tâm, khám kỹ lưỡng và tư vấn chi tiết. Giá cả hợp lý, tôi rất hài lòng với dịch vụ khám chữa bệnh ở đây.',
    service: 'Khám chữa bệnh',
  },
  {
    id: '3',
    name: 'Lê Thị Hương',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
    comment: 'Khách sạn thú cưng sạch sẽ, thoáng mát. Nhân viên chăm sóc rất chu đáo, tôi yên tâm khi đi công tác xa. Cảm ơn đội ngũ rất nhiều!',
    service: 'Khách sạn thú cưng',
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleBookService = (service: Service) => {
    setSelectedService(service);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-b from-primary/5 via-background to-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springPresets.gentle}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-4">
              <span>Trang chủ</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">Dịch vụ</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Dịch vụ chăm sóc thú cưng
            </h1>
            <p className="text-lg text-muted-foreground">
              Chúng tôi cung cấp đa dạng dịch vụ chăm sóc thú cưng chuyên nghiệp, từ spa, khám chữa bệnh đến huấn luyện và tư vấn dinh dưỡng.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service) => (
              <motion.div key={service.id} variants={staggerItem}>
                <ServiceCard service={service} onBook={handleBookService} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springPresets.gentle}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Quy trình đặt lịch
            </h2>
            <p className="text-muted-foreground">
              Chỉ với 3 bước đơn giản, bạn có thể đặt lịch sử dụng dịch vụ chăm sóc thú cưng của chúng tôi
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10 max-w-5xl mx-auto"
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={staggerItem}
                className="relative"
              >
                <div className="bg-card rounded-xl p-8 shadow-sm border border-border h-full">
                  <div className="text-6xl font-bold text-primary/20 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-5 z-10 -translate-y-1/2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background shadow-sm">
                      <ChevronRight className="h-5 w-5 text-primary/40" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springPresets.gentle}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Khách hàng nói gì về chúng tôi
            </h2>
            <p className="text-muted-foreground">
              Hàng nghìn khách hàng đã tin tưởng và hài lòng với dịch vụ của chúng tôi
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={staggerItem}
                className="bg-card rounded-xl p-6 shadow-sm border border-border"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.service}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {testimonial.comment}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springPresets.gentle}
            className="max-w-3xl mx-auto text-center"
          >
            <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Sẵn sàng chăm sóc thú cưng của bạn?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Đặt lịch ngay hôm nay để trải nghiệm dịch vụ chăm sóc thú cưng chuyên nghiệp và tận tâm nhất
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-5 h-5" />
                <span>Mở cửa 8:00 - 20:00 hàng ngày</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <BookingDialog
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        service={selectedService}
      />
    </div>
  );
}
