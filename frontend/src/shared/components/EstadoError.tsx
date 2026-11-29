import React from "react";
import { Button } from "@/shared/ui/Button";

interface EstadoErrorProps {
	mensaje?: string;
	onReintentar?: () => void;
}

export const EstadoError: React.FC<EstadoErrorProps> = ({
	mensaje = "Ocurrio un error al cargar la informacion.",
	onReintentar,
}) => {
	return (
		<div className="flex flex-col items-center justify-center p-6 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/50 rounded-xl my-4 text-center">
			<p className="text-sm font-medium text-rose-700 dark:text-rose-300 mb-3">
				{mensaje}
			</p>
			{onReintentar && (
				<Button variant="danger" onClick={onReintentar}>
					Reintentar
				</Button>
			)}
		</div>
	);
};
