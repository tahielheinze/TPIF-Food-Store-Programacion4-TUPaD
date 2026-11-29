import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "@/features/store/cartStore";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";

export const CarritoPage: React.FC = () => {
	const { items, quitar, cambiarCantidad, getTotal, vaciar } = useCartStore();
	const navigate = useNavigate();

	if (items.length === 0) {
		return (
			<Card className="text-center py-12">
				<h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">
					Su carrito esta vacio
				</h3>
				<p className="text-xs text-slate-500 mb-6">
					Navegue por el catalogo para agregar productos.
				</p>
				<Link to="/catalogo">
					<Button variant="primary">Ir al Catalogo</Button>
				</Link>
			</Card>
		);
	}

	return (
		<div className="space-y-6">
			<div className="flex justify-between items-center">
				<h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
					Mi Carrito de Compras
				</h2>
				<Button variant="outline" size="sm" onClick={vaciar}>
					Vaciar Carrito
				</Button>
			</div>

			<div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm space-y-4">
				{items.map((item) => (
					<div
						key={item.producto_id}
						className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4"
					>
						<div className="flex items-center space-x-4">
							<img
								src={item.imagen_url}
								alt={item.nombre}
								className="w-16 h-16 object-cover rounded-lg"
							/>
							<div>
								<h4 className="font-bold text-slate-800 dark:text-slate-100">
									{item.nombre}
								</h4>
								<p className="text-xs font-mono text-emerald-600">
									${item.precio_unitario} c/u
								</p>
							</div>
						</div>

						<div className="flex items-center space-x-4">
							<div className="flex items-center border border-slate-300 dark:border-slate-600 rounded-md">
								<button
									onClick={() =>
										cambiarCantidad(item.producto_id, item.cantidad - 1)
									}
									className="px-2 py-1 text-xs font-bold"
								>
									-
								</button>
								<span className="px-3 text-xs font-bold">{item.cantidad}</span>
								<button
									onClick={() =>
										cambiarCantidad(item.producto_id, item.cantidad + 1)
									}
									className="px-2 py-1 text-xs font-bold"
								>
									+
								</button>
							</div>

							<span className="font-mono font-bold text-slate-800 dark:text-slate-100 w-24 text-right">
								${(item.precio_unitario * item.cantidad).toLocaleString()}
							</span>

							<Button
								variant="danger"
								size="sm"
								onClick={() => quitar(item.producto_id)}
							>
								Quitar
							</Button>
						</div>
					</div>
				))}

				<div className="flex justify-between items-center pt-4">
					<span className="text-lg font-bold text-slate-800 dark:text-slate-100">
						Total Acumulado:
					</span>
					<span className="text-2xl font-mono font-bold text-emerald-600">
						${getTotal().toLocaleString()}
					</span>
				</div>

				<div className="flex justify-end pt-4">
					<Button size="lg" onClick={() => navigate("/checkout")}>
						Proceder al Checkout
					</Button>
				</div>
			</div>
		</div>
	);
};
