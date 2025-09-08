interface BrandedBulletProps {
  className?: string;
}

export default function BrandedBullet({ className = "" }: BrandedBulletProps) {
  return (
    <div 
      className={`w-4 h-4 bg-primary rounded-full flex items-center justify-center flex-shrink-0 ${className}`}
      data-testid="branded-bullet"
    >
      <span className="text-white text-xs font-bold leading-none">C</span>
    </div>
  );
}