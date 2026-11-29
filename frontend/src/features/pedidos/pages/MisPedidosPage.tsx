import React from "react";
import { usePedidos, useCancelarPedido } from "../hooks/usePedidos";
import { BadgeEstado } from "@/shared/ui/BadgeEstado";
import { Button } from "@/shared/ui/Button";

export const MisPedidosPage: React.FC = () => {
	const { data, isLoading } = usePedidos();
	const cancelarMutation = useCancelarPedido();

	const handleCancelar = async (id: number) => {
		if (window.confirm("Esta seguro de cancelar este pedido?")) {
			await cancelarMutation.mutateAsync(id);
		}
	};

	if (isLoading)
		return <p className="text-center py-8">Cargando mis pedidos...</p>;

	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
				Mis Pedidos
			</h2>

			<div className="space-y-4">
				{data?.items.map((pedido) => (
					<div
						key={pedido.id}
						className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
					>
						<div>
							<div className="flex items-center space-x-3 mb-2">
								<span className="font-mono font-bold text-slate-800 dark:text-slate-100">
									Pedido #{pedido.id}
								</span>
								<BadgeEstado estado={pedido.estado} />
							</div>

							<p className="text-xs text-slate-500 dark:text-slate-400">
								Direccion: {pedido.direccion_entrega} | Pago:{" "}
								{pedido.forma_pago}
							</p>
							<p className="text-xs text-slate-400 mt-1">
								Fecha: {new Date(pedido.created_at).toLocaleString()}
							</p>
						</div>

						<div className="flex items-center space-x-4">
							<span className="font-mono font-bold text-lg text-emerald-600">
								${pedido.total.toLocaleString()}
							</span>

							{pedido.estado === "PENDIENTE" && (
								<Button
									variant="danger"
									size="sm"
									onClick={() => handleCancelar(pedido.id)}
								>
									Cancelar
								</Button>
							)}
						</div>
					</div>
				))}
			</div>
		</div>
	);
};
