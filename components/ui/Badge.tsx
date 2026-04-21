type BadgeVariant = 'in-stock' | 'out-of-stock' | 'best-seller' | 'featured' | 'category';
type Category     = 'smoked' | 'dried' | 'powdered';

interface BadgeProps {
  variant:   BadgeVariant;
  category?: Category;
  className?: string;
  children?:  React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  'in-stock':    'bg-[#E0F4EE] text-[#0F6E56]  dark:bg-[#0F6E56]/20 dark:text-[#2ABFA3]',
  'out-of-stock':'bg-[#FAECE7] text-[#712B13]  dark:bg-[#712B13]/20 dark:text-[#E8764A]',
  'best-seller': 'bg-[#FFF0E8] text-[#8B3A10]  dark:bg-[#8B3A10]/20 dark:text-[#E8764A]',
  'featured':    'bg-[#E0F4EE] text-[#0B3D5E]  dark:bg-[#2ABFA3]/10 dark:text-[#2ABFA3]',
  'category':    '',
};

const categoryStyles: Record<Category, string> = {
  smoked:   'bg-[#3d1a08]/10 text-[#8B3A1A] dark:bg-[#8B3A1A]/20 dark:text-[#d4886a]',
  dried:    'bg-[#4a3010]/10 text-[#7a5500] dark:bg-[#B8850A]/20 dark:text-[#d4a843]',
  powdered: 'bg-[#0d3040]/10 text-[#0B3D5E] dark:bg-[#2ABFA3]/10 dark:text-[#2ABFA3]',
};

const categoryLabels: Record<Category, string> = {
  smoked:   'Smoked',
  dried:    'Dried',
  powdered: 'Powdered',
};

export function Badge({ variant, category, className = '', children }: BadgeProps) {
  const isCat = variant === 'category' && category;

  const colorClass = isCat
    ? categoryStyles[category!]
    : variantStyles[variant];

  const label = isCat
    ? categoryLabels[category!]
    : children;

  return (
    <span
      className={[
        'inline-flex items-center font-sans text-[11px] font-medium',
        'px-[10px] py-[3px] rounded-full',
        colorClass,
        className,
      ].join(' ')}
    >
      {label}
    </span>
  );
}
