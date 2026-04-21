import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, forwardRef } from 'react';

type Variant = 'primary' | 'teal' | 'ghost-dark' | 'ghost-light' | 'outline';
type Size    = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?:  Variant;
  size?:     Size;
  loading?:  boolean;
  fullWidth?: boolean;
}

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };

type ButtonAsAnchor = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-[#0B3D5E] text-white hover:bg-[#0d4d76] active:scale-[.97] dark:bg-[#2ABFA3] dark:text-[#05253D] dark:hover:bg-[#1da890]',
  teal:
    'bg-[#2ABFA3] text-[#05253D] hover:bg-[#1da890] active:scale-[.97] font-semibold',
  'ghost-dark':
    'bg-transparent text-white border border-white/30 hover:bg-white/[0.07] active:scale-[.97]',
  'ghost-light':
    'bg-transparent text-[#0B3D5E] border border-[#0B3D5E]/30 hover:bg-[#E0F4EE] active:scale-[.97] dark:text-[#E0F4EE] dark:border-[#E0F4EE]/30 dark:hover:bg-white/10',
  outline:
    'bg-transparent text-[#0B3D5E] border border-[#0B3D5E] hover:bg-[#E0F4EE] active:scale-[.97] dark:text-[#2ABFA3] dark:border-[#2ABFA3] dark:hover:bg-[#2ABFA3]/10',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-4 py-2 text-[13px] tracking-[0.03em]',
  md: 'px-7 py-[13px] text-[14px] tracking-[0.04em]',
  lg: 'px-8 py-[15px] text-[15px] tracking-[0.04em]',
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-[6px] font-sans font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#2ABFA3] disabled:opacity-50 disabled:pointer-events-none select-none';

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const {
      variant  = 'primary',
      size     = 'md',
      loading  = false,
      fullWidth = false,
      className = '',
      children,
      as,
      ...rest
    } = props;

    const classes = [
      base,
      variantStyles[variant],
      sizeStyles[size],
      fullWidth ? 'w-full' : '',
      className,
    ].join(' ');

    const content = loading ? (
      <>
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        <span>Loading…</span>
      </>
    ) : children;

    if (as === 'a') {
      const { ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...anchorRest}>
          {content}
        </a>
      );
    }

    const { ...btnRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        disabled={(btnRest.disabled) || loading}
        {...btnRest}
      >
        {content}
      </button>
    );
  }
);
