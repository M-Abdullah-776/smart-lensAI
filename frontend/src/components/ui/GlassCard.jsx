import React from 'react';

export const GlassCard = ({
  children,
  variant = 'default',
  padding = 'p-6',
  className = '',
  as: Component = 'div',
  ...props
}) => {
  const variants = {
    default: 'glass-panel',
    elevated: 'glass-elevated',
    subtle: 'glass-subtle',
    interactive: 'glass-panel glass-panel-hover',
  };

  return (
    <Component
      className={`rounded-2xl ${variants[variant] || variants.default} ${padding} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};
