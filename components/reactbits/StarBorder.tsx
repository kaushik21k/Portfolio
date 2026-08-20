'use client';

import React from 'react';
import './StarBorder.css';

interface StarBorderProps extends Omit<React.AllHTMLAttributes<HTMLElement>, 'as'> {
  as?: React.ElementType;
  color?: string;
  speed?: string;
  thickness?: number;
  children?: React.ReactNode;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  innerClassName?: string;
}

const StarBorder: React.FC<StarBorderProps> = ({
  as = 'button',
  className = '',
  color = 'var(--blue)',
  speed = '6s',
  thickness = 1,
  children,
  innerClassName = '',
  ...rest
}) => {
  const Component = as as any;
  return (
    <Component
      className={`star-border-container ${className}`}
      style={{
        padding: `${thickness}px 0`,
        ...rest.style
      }}
      {...rest}
    >
      <div
        className="border-gradient-bottom"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed
        }}
      ></div>
      <div
        className="border-gradient-top"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed
        }}
      ></div>
      <div className={`inner-content ${innerClassName}`}>{children}</div>
    </Component>
  );
};

export default StarBorder;
