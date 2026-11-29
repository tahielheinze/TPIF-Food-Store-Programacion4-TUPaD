import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "secondary" | "danger" | "outline";
	isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
	children,
	variant = "primary",
	isLoading = false,
	className = "",
	disabled,
	...props
}) => {
	const baseStyle =
		"px-4 py-2 rounded-lg font-medium text-sm transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

	const variants = {
		primary:
			"bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100",
		secondary:
			"bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600",
		danger:
			"bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-600 dark:hover:bg-rose-700",
		outline:
			"border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800",
	};

	return (
		<button
			disabled={disabled || isLoading}
			className={`${baseStyle} ${variants[variant]} ${className}`}
			{...props}
		>
			{isLoading ? "Cargando..." : children}
		</button>
	);
};
