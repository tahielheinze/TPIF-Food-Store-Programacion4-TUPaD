import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ThemeState {
	darkMode: boolean;
	toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
	persist(
		(set) => ({
			darkMode: false,
			toggleTheme: () =>
				set((state) => {
					const nextState = !state.darkMode;
					if (nextState) {
						document.documentElement.classList.add("dark");
					} else {
						document.documentElement.classList.remove("dark");
					}
					return { darkMode: nextState };
				}),
		}),
		{
			name: "theme-storage",
			onRehydrateStorage: () => (state) => {
				if (state?.darkMode) {
					document.documentElement.classList.add("dark");
				} else {
					document.documentElement.classList.remove("dark");
				}
			},
		},
	),
);
