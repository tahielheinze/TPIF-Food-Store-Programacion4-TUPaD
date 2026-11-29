import React from "react";
import { Producto } from "../types/producto.types";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { useCartStore } from "@/features/store/cartStore";
import { useNotificationStore } from "@/shared/store/notificationStore";

interface ProductoCardProps {
	producto: Producto;
}

export const ProductoCard: React.FC<ProductoCardProps> = ({ producto }) => {
	const agregar = useCartStore((state) => state.agregar);
	const showNotification = useNotificationStore(
		(state) => state.showNotification,
	);

	const precio = producto?.precio_base ?? 0;
	const stock = producto?.stock ?? 0;

	const handleAgregar = () => {
		agregar({
			producto_id: producto.id,
			nombre: producto.nombre,
			precio_unitario: precio,
			imagen_url: producto.imagen_url || "",
		});
		showNotification(`${producto.nombre} anadido al carrito`, "success");
	};

	return (
		<Card className="flex flex-col justify-between h-full">
			<div>
				{producto.imagen_url && (
					<img
						src={producto.imagen_url}
						alt={producto.nombre}
						className="w-full h-40 object-cover rounded-lg mb-3"
					/>
				)}
				<h4 className="font-bold text-slate-900 dark:text-slate-100 text-base mb-1">
					{producto.nombre}
				</h4>
				{producto.descripcion && (
					<p className="text-slate-500 dark:text-slate-400 text-xs mb-3 line-clamp-2">
						{producto.descripcion}
					</p>
				)}
			</div>
			<div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
				<span className="font-extrabold text-slate-900 dark:text-slate-100 text-lg">
					${precio.toLocaleString()}
				</span>
				<Button
					onClick={handleAgregar}
					disabled={stock <= 0}
					variant={stock > 0 ? "primary" : "secondary"}
				>
					{stock > 0 ? "Agregar" : "Sin Stock"}
				</Button>
			</div>
		</Card>
	);
};
