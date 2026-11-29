import { create } from "zustand";

export type ToastType = "success" | "error" | "info";

interface NotificationState {
	message: string | null;
	type: ToastType;
	isVisible: boolean;
	showNotification: (message: string, type?: ToastType) => void;
	hideNotification: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
	message: null,
	type: "info",
	isVisible: false,
	showNotification: (message, type = "info") => {
		set({ message, type, isVisible: true });
		setTimeout(() => {
			set({ isVisible: false });
		}, 3000);
	},
	hideNotification: () => set({ isVisible: false }),
}));
