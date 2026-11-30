import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "secondary" | "danger" | "outline";
	size?: "sm" | "md" | "lg";
	isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
	children,
	variant = "primary",
	size = "md",
	isLoading = false,
	className = "",
	disabled,
	...props
}) => {
	const baseStyle =
		"rounded-lg font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

	const sizes = {
		sm: "px-2.5 py-1 text-xs",
		md: "px-4 py-2 text-sm",
		lg: "px-6 py-3 text-base",
	};

	const variants = {
		primary:
			"bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900",
		secondary:
			"bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200",
		danger: "bg-rose-600 text-white hover:bg-rose-700",
		outline:
			"border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800",
	};

	return (
		<button
			disabled={disabled || isLoading}
			className={`${baseStyle} ${sizes[size]} ${variants[variant]} ${className}`}
			{...props}
		>
			{isLoading ? "Cargando..." : children}
		</button>
	);
};
