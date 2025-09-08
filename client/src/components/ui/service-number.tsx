interface ServiceNumberProps {
  number: string;
  className?: string;
}

export default function ServiceNumber({ number, className = '' }: ServiceNumberProps) {
  return (
    <div className={`service-number ${className}`} data-testid={`service-number-${number}`}>
      {number}
    </div>
  );
}