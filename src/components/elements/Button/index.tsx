import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "info" | "success" | "warning" | "danger" | "neutral";
  outline?: boolean;
  className?: string;
  onClick?: () => void;
}

const buttonStyles = {
  primary: {
    default: "bg-[#02542D] text-[#ffffff]",
    outline: "border-[#02542D] text-[#02542D]",
  },
  info: {
    default: "bg-[#0062cc] text-[#ffffff]",
    outline: "border-[#0062cc] text-[#0062cc]",
  },
  success: {
    default: "bg-[#28a745] text-[#ffffff]",
    outline: "border-[#28a745] text-[#28a745]",
  },
  warning: {
    default: "bg-[#ffc107] text-[#ffffff]",
    outline: "border-[#ffc107] text-[#ffc107]",
  },
  danger: {
    default: "bg-[#dc3545] text-[#ffffff]",
    outline: "border-[#dc3545] text-[#dc3545]",
  },
  neutral: {
    default: "btn-neutral",
    outline: "btn-outline btn-neutral",
  },
};

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  outline = false,
  className = "",
  onClick,
}) => {
  const variantStyle = buttonStyles[variant][outline ? "outline" : "default"];

  return (
    <button
      onClick={onClick}
      className={`btn ${outline ? "border" : ""} ${variantStyle} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
