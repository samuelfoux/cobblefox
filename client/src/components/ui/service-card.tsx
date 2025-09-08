import { ArrowRight, LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  linkText: string;
  delay?: string;
  color?: "primary" | "secondary";
}

export default function ServiceCard({ 
  icon: Icon, 
  title, 
  description, 
  features, 
  linkText, 
  delay = "", 
  color = "primary" 
}: ServiceCardProps) {
  const colorClasses = {
    primary: "text-primary bg-primary/10",
    secondary: "text-secondary bg-secondary/10"
  };

  const dotClasses = {
    primary: "bg-primary",
    secondary: "bg-secondary"
  };

  return (
    <Card className={`bg-card shadow-lg border border-border hover:shadow-xl transition-shadow fade-in ${delay}`}>
      <CardContent className="p-8">
        <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${colorClasses[color]}`}>
          <Icon className="h-8 w-8" />
        </div>
        <h3 className="text-2xl font-bold text-card-foreground mb-4" data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-title`}>
          {title}
        </h3>
        <p className="text-muted-foreground mb-6" data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-description`}>
          {description}
        </p>
        <ul className="space-y-2 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm">
              <img 
                src="@assets/image_1757362454165.png" 
                alt="" 
                className="w-4 h-4 mr-3 flex-shrink-0"
              />
              <span data-testid={`text-feature-${index}`}>{feature}</span>
            </li>
          ))}
        </ul>
        <Link href="/services" className="text-primary hover:text-primary/80 font-semibold inline-flex items-center gap-2">
          {linkText}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
