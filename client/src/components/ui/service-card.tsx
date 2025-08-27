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
    <div className={`bg-white border border-gray-100 hover:border-gray-200 transition-all duration-300 fade-in ${delay} group`}>
      <div className="p-12">
        <div className="mb-8">
          <Icon className={`h-12 w-12 ${color === 'secondary' ? 'text-secondary' : 'text-black'}`} />
        </div>
        <h3 className="text-3xl font-light text-black mb-6 tracking-tight" data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-title`}>
          {title}
        </h3>
        <p className="text-gray-600 mb-8 text-lg leading-relaxed" data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-description`}>
          {description}
        </p>
        <ul className="space-y-4 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start text-base">
              <div className="w-1 h-1 rounded-full bg-secondary mt-3 mr-4 flex-shrink-0" />
              <span className="text-gray-700" data-testid={`text-feature-${index}`}>{feature}</span>
            </li>
          ))}
        </ul>
        <div className="pt-4 border-t border-gray-100">
          <Link href="/services" className="text-black hover:text-secondary font-medium inline-flex items-center gap-2 transition-colors">
            {linkText}
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
