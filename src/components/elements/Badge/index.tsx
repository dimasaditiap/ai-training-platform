import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "info" | "success" | "warning" | "danger";
  outline?: boolean;
  className?: string;
}

const badgeStyles = {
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
};

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  outline = false,
  className = "",
}) => {
  const variantStyle = badgeStyles[variant][outline ? "outline" : "default"];

  return (
    <div
      className={`badge ${
        outline ? "border" : ""
      } ${variantStyle} ${className}`}
    >
      {children}
    </div>
  );
};

export default Badge;
