import React from "react";
import { cn } from "../lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "custom";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  startIcon,
  endIcon,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}) => {
  const baseStyles =
    "rounded-full font-semibold transition-all duration-300 transform inline-flex items-center justify-center gap-2 shadow-xl";

  const variantStyles = {
    primary:
      "bg-black text-white border-2 hover:bg-white hover:text-black hover:border-black",
    secondary: "text-white hover:bg-white hover:text-black border border-white",
    outline:
      "bg-white border-1 border-black text-black hover:bg-black hover:text-white",
    custom: "bg-[#76a1bc] hover:bg-[#5a8da8] text-white",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-4 sm:px-4 py-2 text-base",
    lg: "px-4 py-2 text-lg",
  };

  const widthStyle = fullWidth
    ? "w-full sm:w-auto max-w-xs sm:max-w-none mx-auto sm:mx-0"
    : "";

  const disabledStyles = disabled
    ? "opacity-50 cursor-not-allowed hover:scale-100"
    : "hover:scale-105";

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        widthStyle,
        "hover:scale-105",
        disabledStyles,
        className
      )}
    >
      {startIcon && <span>{startIcon}</span>}
      <span>{children}</span>
      {endIcon && <span>{endIcon}</span>}
    </button>
  );
};

export default Button;
