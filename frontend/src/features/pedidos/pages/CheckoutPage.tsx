import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "@/features/store/cartStore";
import { useCrearPedido } from "../hooks/usePedidos";
import { Card } from "@/shared/ui/Card";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";

export const CheckoutPage: React.FC = () => {
	const { items, getTotal, vaciar } = useCartStore();
	const crearMutation = useCrearPedido();
	const navigate = useNavigate();

	const [direccion, setDireccion] = useState("");
	const [formaPago, setFormaPago] = useState<"EFECTIVO" | "TRANSFERENCIA">(
		"EFECTIVO",
	);
	const [notas, setNotas] = useState("");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (items.length === 0) return;

		try {
			await crearMutation.mutateAsync({
				items: items.map((i) => ({
					producto_id: i.producto_id,
					cantidad: i.cantidad,
				})),
				forma_pago: formaPago,
				direccion_entrega: direccion,
				notas,
			});
			vaciar();
			navigate("/mis-pedidos");
		} catch {
			// Manejado por notificaciones
		}
	};

	return (
		<div className="max-w-xl mx-auto space-y-6">
			<Card>
				<h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
					Confirmacion de Pedido
				</h2>

				<form onSubmit={handleSubmit} className="space-y-4">
					<Input
						label="Direccion de Entrega (5 a 200 caracteres)"
						value={direccion}
						onChange={(e) => setDireccion(e.target.value)}
						minLength={5}
						maxLength={200}
						required
					/>

					<div>
						<label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
							Forma de Pago
						</label>
						<select
							value={formaPago}
							onChange={(e) =>
								setFormaPago(e.target.value as "EFECTIVO" | "TRANSFERENCIA")
							}
							className="w-full bg-white dark:bg-slate-700 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
						>
							<option value="EFECTIVO">Efectivo</option>
							<option value="TRANSFERENCIA">Transferencia Bancaria</option>
						</select>
					</div>

					<Input
						label="Notas adicionales (opcional)"
						value={notas}
						onChange={(e) => setNotas(e.target.value)}
					/>

					<div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-6 flex items-center justify-between">
						<span className="font-bold">Total a Pagar:</span>
						<span className="font-mono text-xl font-bold text-emerald-600">
							${getTotal().toLocaleString()}
						</span>
					</div>

					<Button
						type="submit"
						className="w-full mt-4"
						disabled={crearMutation.isPending}
					>
						{crearMutation.isPending ? "Procesando..." : "Confirmar Pedido"}
					</Button>
				</form>
			</Card>
		</div>
	);
};
