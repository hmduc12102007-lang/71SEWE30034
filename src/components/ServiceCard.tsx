import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Clock } from "lucide-react";
import { Service } from "@/lib/index";

interface ServiceCardProps {
  service: Service;
  onBook: (service: Service) => void;
}

export function ServiceCard({ service, onBook }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <Card className="h-full flex flex-col overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 shadow-lg hover:shadow-xl">
        <CardHeader className="space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <CardTitle className="text-2xl font-bold text-foreground mb-2">
                {service.title}
              </CardTitle>
              <CardDescription className="text-base text-muted-foreground line-clamp-2">
                {service.description}
              </CardDescription>
            </div>
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl overflow-hidden bg-primary/10">
              <img
                src={service.icon}
                alt={service.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="flex items-center gap-4 pt-2">
            <Badge variant="secondary" className="text-sm font-semibold px-3 py-1">
              {service.price.toLocaleString('vi-VN')}đ
            </Badge>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{service.duration}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 space-y-3">
          <h4 className="font-semibold text-sm text-foreground mb-3">Dịch vụ bao gồm:</h4>
          <ul className="space-y-2.5">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center mt-0.5">
                  <Check className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="pt-4">
          <Button
            onClick={() => onBook(service)}
            className="w-full font-semibold text-base py-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
            size="lg"
          >
            Đặt lịch ngay
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
