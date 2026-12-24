import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

const VARIANT_STYLES = {
  primary:
    'bg-charcoal text-soft-white border border-charcoal hover:bg-heritage hover:border-heritage shadow-[0_10px_24px_-12px_rgba(15,61,62,0.55)]',
  secondary:
    'bg-soft-white text-charcoal border border-border-strong hover:border-charcoal hover:bg-surface-tinted',
  terracotta:
    'bg-terracotta text-soft-white border border-terracotta hover:bg-charcoal hover:border-charcoal shadow-[0_10px_24px_-12px_rgba(196,91,62,0.5)]',
  subtle:
    'bg-surface-tinted text-charcoal border border-transparent hover:bg-border-warm',
  ghost:
    'bg-transparent text-heritage border border-transparent hover:bg-surface-tinted hover:text-charcoal',
  light:
    'bg-soft-white text-charcoal border border-soft-white hover:bg-sandstone hover:border-sandstone shadow-[0_12px_28px_-12px_rgba(0,0,0,0.35)]',
  'outline-light':
    'bg-charcoal/30 text-soft-white border border-sandstone/70 backdrop-blur-sm hover:bg-soft-white hover:text-charcoal hover:border-soft-white',
};

const SIZE_STYLES = {
  sm: 'min-h-[40px] px-4 py-2 text-xs tracking-wide',
  md: 'min-h-[46px] px-5.5 py-2.5 text-sm',
  lg: 'min-h-[52px] px-7 py-3.5 text-sm sm:text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  className = '',
  icon: Icon,
  iconPosition = 'right',
  disabled = false,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const baseClasses =
    'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-300 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  const classes = `${baseClasses} ${VARIANT_STYLES[variant] || VARIANT_STYLES.primary} ${
    SIZE_STYLES[size] || SIZE_STYLES.md
  } ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-1" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { scale: 1.03, y: -2 },
        whileTap: { scale: 0.97 },
        transition: { type: 'spring', stiffness: 420, damping: 24 },
      };

  if (to) {
    return (
      <motion.div className="inline-flex" {...motionProps}>
        <Link to={to} className={classes} {...props}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...props}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} disabled={disabled} className={classes} {...motionProps} {...props}>
      {content}
    </motion.button>
  );
}
