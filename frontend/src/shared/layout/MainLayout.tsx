import React from "react";
import { Navbar } from "./Navbar";
import { Toast } from "@/shared/components/Toast";

interface MainLayoutProps {
	children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
	return (
		<div className="min-h-screen bg-[#f7f7f2] dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors flex flex-col justify-between">
			<div>
				<Navbar />
				<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					{children}
				</main>
			</div>
			<footer className="bg-slate-900 text-slate-400 text-center py-6 mt-12 border-t border-slate-800 text-sm">
				<p>Programacion IV - Trabajo Practico Integrador Food Store</p>
			</footer>
			<Toast />
		</div>
	);
};
