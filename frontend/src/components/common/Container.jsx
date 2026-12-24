const SIZE_CLASSES = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  wide: 'max-w-[90rem]',
};

/**
 * Responsive layout container with consistent horizontal padding.
 */
export function Container({ children, size = 'default', className = '', as: Component = 'div' }) {
  const widthClass = SIZE_CLASSES[size] || SIZE_CLASSES.default;

  return (
    <Component className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${widthClass} ${className}`}>
      {children}
    </Component>
  );
}
