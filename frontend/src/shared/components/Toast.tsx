import React from "react";
import {
	useNotificationStore,
	ToastType,
} from "@/shared/store/notificationStore";

export const Toast: React.FC = () => {
	const { message, type, isVisible } = useNotificationStore();

	if (!isVisible || !message) return null;

	const bgColors: Record<ToastType, string> = {
		success: "bg-emerald-600 text-white",
		error: "bg-rose-600 text-white",
		info: "bg-slate-800 text-white",
	};

	return (
		<div
			className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg shadow-xl text-xs font-semibold ${bgColors[type]} transition-all transform duration-300`}
		>
			{message}
		</div>
	);
};
