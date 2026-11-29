import React from "react";
import { useResumenPedidos } from "../hooks/usePedidos";
import { Card } from "@/shared/ui/Card";

export const AdminResumenPage: React.FC = () => {
	const { data: resumen, isLoading } = useResumenPedidos();

	if (isLoading) return <p className="text-center py-8">Cargando resumen...</p>;

	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
				Resumen del Negocio
			</h2>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
				<Card>
					<span className="text-xs font-semibold text-slate-500 uppercase">
						Pedidos Pendientes
					</span>
					<p className="text-3xl font-bold text-amber-600 mt-2">
						{resumen?.pendientes || 0}
					</p>
				</Card>

				<Card>
					<span className="text-xs font-semibold text-slate-500 uppercase">
						En Preparacion
					</span>
					<p className="text-3xl font-bold text-blue-600 mt-2">
						{resumen?.en_preparacion || 0}
					</p>
				</Card>

				<Card>
					<span className="text-xs font-semibold text-slate-500 uppercase">
						Entregados
					</span>
					<p className="text-3xl font-bold text-emerald-600 mt-2">
						{resumen?.entregados || 0}
					</p>
				</Card>

				<Card>
					<span className="text-xs font-semibold text-slate-500 uppercase">
						Cancelados
					</span>
					<p className="text-3xl font-bold text-rose-600 mt-2">
						{resumen?.cancelados || 0}
					</p>
				</Card>

				<Card>
					<span className="text-xs font-semibold text-slate-500 uppercase">
						Pedidos de Hoy
					</span>
					<p className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-2">
						{resumen?.pedidos_hoy || 0}
					</p>
				</Card>

				<Card>
					<span className="text-xs font-semibold text-slate-500 uppercase">
						Ingresos Entregados
					</span>
					<p className="text-3xl font-mono font-bold text-emerald-600 mt-2">
						${(resumen?.ingresos_entregados || 0).toLocaleString()}
					</p>
				</Card>
			</div>
		</div>
	);
};
