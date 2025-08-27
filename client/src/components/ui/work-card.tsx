import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface WorkCardProps {
  imageUrl: string;
  imageAlt: string;
  tags: Array<{ text: string; color: "primary" | "secondary" }>;
  title: string;
  description: string;
  year?: string;
  delay?: string;
  size?: "large" | "small";
}

export default function WorkCard({ 
  imageUrl, 
  imageAlt, 
  tags, 
  title, 
  description, 
  year, 
  delay = "",
  size = "large"
}: WorkCardProps) {
  const imageHeight = size === "large" ? "h-64" : "h-40";
  const padding = size === "large" ? "p-8" : "p-6";

  return (
    <Card className={`work-card bg-card rounded-2xl overflow-hidden shadow-lg border border-border fade-in ${delay}`}>
      <img 
        src={imageUrl}
        alt={imageAlt}
        className={`w-full ${imageHeight} object-cover`}
        data-testid={`img-${title.toLowerCase().replace(/\s+/g, '-')}`}
      />
      <CardContent className={padding}>
        <div className="flex items-center gap-2 mb-4">
          {tags.map((tag, index) => (
            <Badge 
              key={index}
              variant="secondary"
              className={`${tag.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'} px-3 py-1 text-sm font-medium`}
              data-testid={`badge-${tag.text.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {tag.text}
            </Badge>
          ))}
        </div>
        <h3 className={`${size === 'large' ? 'text-2xl' : 'text-lg'} font-bold text-card-foreground mb-4`} data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-title`}>
          {title}
        </h3>
        <p className={`text-muted-foreground mb-6 ${size === 'small' ? 'text-sm' : ''}`} data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-description`}>
          {description}
        </p>
        <div className="flex items-center justify-between">
          <button className="text-primary hover:text-primary/80 font-semibold inline-flex items-center gap-2" data-testid={`button-view-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            View Case Study
            <ArrowRight className="h-4 w-4" />
          </button>
          {year && (
            <span className="text-muted-foreground text-sm" data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-year`}>
              {year}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
