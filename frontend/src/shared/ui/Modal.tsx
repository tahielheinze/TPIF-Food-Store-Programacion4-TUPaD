import React from "react";

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	titulo: string;
	children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
	isOpen,
	onClose,
	titulo,
	children,
}) => {
	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
			<div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl w-full max-w-md p-6 border border-slate-200 dark:border-slate-700">
				<div className="flex justify-between items-center mb-4">
					<h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
						{titulo}
					</h3>
					<button
						onClick={onClose}
						className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-xl"
					>
						&times;
					</button>
				</div>
				{children}
			</div>
		</div>
	);
};
