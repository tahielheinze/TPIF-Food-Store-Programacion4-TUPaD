import React from "react";

interface CardProps {
	children: React.ReactNode;
	className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = "" }) => {
	return (
		<div
			className={`bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm ${className}`}
		>
			{children}
		</div>
	);
};
