  import { useEffect, useMemo, useState } from 'react';
  import { format } from 'date-fns';
  import { vi } from 'date-fns/locale';
  import { X } from 'lucide-react';
  import type { Service } from '@/lib/index';
  import { useBooking } from '@/hooks/useBooking';
  import { Button } from '@/components/ui/button';
  import { Input } from '@/components/ui/input';
  import { toast } from 'sonner';

  const TIME_SLOTS = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  ];

  const PET_TYPES = [
    { value: 'dog', label: 'Chó' },
    { value: 'cat', label: 'Mèo' },
    { value: 'other', label: 'Khác' },
  ];

  interface BookingDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    service: Service | null;
  }

  interface FormValues {
    date: string;
    time: string;
    petName: string;
    petType: string;
    petAge: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
  }

  type FormErrors = Partial<Record<keyof FormValues, string>>;

  const initialFormValues: FormValues = {
    date: '',
    time: '',
    petName: '',
    petType: '',
    petAge: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
  };

  export function BookingDialog({ open, onOpenChange, service }: BookingDialogProps) {
    const { createBooking } = useBooking();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [values, setValues] = useState<FormValues>(initialFormValues);
    const [errors, setErrors] = useState<FormErrors>({});

    useEffect(() => {
      if (!open) return;

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          onOpenChange(false);
        }
      };

      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }, [open, onOpenChange]);

    useEffect(() => {
      if (!open) {
        setValues(initialFormValues);
        setErrors({});
        setIsSubmitting(false);
      }
    }, [open]);

    const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

    const updateField = (field: keyof FormValues, value: string) => {
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };

    const validate = () => {
      const nextErrors: FormErrors = {};

      if (!values.date) nextErrors.date = 'Vui lòng chọn ngày';
      if (!values.time) nextErrors.time = 'Vui lòng chọn giờ';
      if (values.petName.trim().length < 2) nextErrors.petName = 'Tên thú cưng phải có ít nhất 2 ký tự';
      if (!values.petType) nextErrors.petType = 'Vui lòng chọn loại thú cưng';
      if (!values.petAge.trim()) nextErrors.petAge = 'Vui lòng nhập tuổi thú cưng';
      if (values.customerName.trim().length < 2) nextErrors.customerName = 'Tên khách hàng phải có ít nhất 2 ký tự';
      if (!/^[0-9]{10}$/.test(values.customerPhone)) nextErrors.customerPhone = 'Số điện thoại phải có 10 chữ số';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.customerEmail)) nextErrors.customerEmail = 'Email không hợp lệ';

      setErrors(nextErrors);
      return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!service || !validate()) return;

      setIsSubmitting(true);

      try {
        createBooking(
          service,
          values.date,
          values.time,
          {
            name: values.petName,
            type: values.petType,
            age: values.petAge,
          },
          {
            name: values.customerName,
            phone: values.customerPhone,
            email: values.customerEmail,
          }
        );

        toast.success('Đặt lịch thành công!', {
          description: `Bạn đã đặt lịch ${service.title} vào ${format(new Date(values.date), 'dd/MM/yyyy', { locale: vi })} lúc ${values.time}`,
        });

        onOpenChange(false);
      } catch {
        toast.error('Đặt lịch thất bại', {
          description: 'Vui lòng thử lại sau',
        });
      } finally {
        setIsSubmitting(false);
      }
    };

    if (!open || !service) return null;

    const selectClassName =
      'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2';

    const renderError = (field: keyof FormValues) =>
      errors[field] ? <p className="text-sm font-medium text-destructive">{errors[field]}</p> : null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <button
          type="button"
          className="absolute inset-0 bg-black/60"
          aria-label="Close booking dialog"
          onClick={() => onOpenChange(false)}
        />

        <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border bg-background p-6 shadow-2xl">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">Đặt lịch dịch vụ</h2>
              <p className="text-base text-muted-foreground">
                {service.title} - {service.price.toLocaleString('vi-VN')}đ / {service.duration}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              aria-label="Close booking dialog"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="booking-date" className="text-sm font-medium">
                    Ngày đặt lịch
                  </label>
                  <Input
                    id="booking-date"
                    type="date"
                    min={minDate}
                    value={values.date}
                    onChange={(e) => updateField('date', e.target.value)}
                  />
                  {renderError('date')}
                </div>

                <div className="space-y-2">
                  <label htmlFor="booking-time" className="text-sm font-medium">
                    Giờ đặt lịch
                  </label>
                  <select
                    id="booking-time"
                    value={values.time}
                    onChange={(e) => updateField('time', e.target.value)}
                    className={selectClassName}
                  >
                    <option value="">Chọn giờ</option>
                    {TIME_SLOTS.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                  {renderError('time')}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Thông tin thú cưng</h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <label htmlFor="pet-name" className="text-sm font-medium">
                      Tên thú cưng
                    </label>
                    <Input
                      id="pet-name"
                      placeholder="Nhập tên"
                      value={values.petName}
                      onChange={(e) => updateField('petName', e.target.value)}
                    />
                    {renderError('petName')}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="pet-type" className="text-sm font-medium">
                      Loại thú cưng
                    </label>
                    <select
                      id="pet-type"
                      value={values.petType}
                      onChange={(e) => updateField('petType', e.target.value)}
                      className={selectClassName}
                    >
                      <option value="">Chọn loại</option>
                      {PET_TYPES.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    {renderError('petType')}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="pet-age" className="text-sm font-medium">
                      Tuổi
                    </label>
                    <Input
                      id="pet-age"
                      placeholder="Nhập tuổi"
                      value={values.petAge}
                      onChange={(e) => updateField('petAge', e.target.value)}
                    />
                    {renderError('petAge')}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Thông tin khách hàng</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="customer-name" className="text-sm font-medium">
                      Họ và tên
                    </label>
                    <Input
                      id="customer-name"
                      placeholder="Nhập họ và tên"
                      value={values.customerName}
                      onChange={(e) => updateField('customerName', e.target.value)}
                    />
                    {renderError('customerName')}
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="customer-phone" className="text-sm font-medium">
                        Số điện thoại
                      </label>
                      <Input
                        id="customer-phone"
                        placeholder="0123456789"
                        value={values.customerPhone}
                        onChange={(e) => updateField('customerPhone', e.target.value)}
                      />
                      {renderError('customerPhone')}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="customer-email" className="text-sm font-medium">
                        Email
                      </label>
                      <Input
                        id="customer-email"
                        type="email"
                        placeholder="email@example.com"
                        value={values.customerEmail}
                        onChange={(e) => updateField('customerEmail', e.target.value)}
                      />
                      {renderError('customerEmail')}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
                Hủy
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Đang xử lý...' : 'Xác nhận đặt lịch'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    );
  }
