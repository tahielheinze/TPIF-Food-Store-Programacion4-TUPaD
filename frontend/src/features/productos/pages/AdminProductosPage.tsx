import React, { useState } from "react";
import { useProductos } from "../hooks/useProductos";
import { ProductoModal } from "../components/ProductoModal";
import { Producto, ProductoInput } from "../types/producto.types";
import { useCategorias } from "@/features/categorias/hooks/useCategorias";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";

export const AdminProductosPage: React.FC = () => {
	const {
		data,
		isLoading,
		isError,
		crearProducto,
		actualizarProducto,
		desactivarProducto,
	} = useProductos();
	const { categorias } = useCategorias();

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [productoAEditar, setProductoAEditar] = useState<Producto | null>(null);

	const handleNuevoProducto = () => {
		setProductoAEditar(null);
		setIsModalOpen(true);
	};

	const handleEditarProducto = (producto: Producto) => {
		setProductoAEditar(producto);
		setIsModalOpen(true);
	};

	const handleSubmitModal = async (formData: ProductoInput) => {
		if (productoAEditar) {
			await actualizarProducto({ id: productoAEditar.id, data: formData });
		} else {
			await crearProducto(formData);
		}
		setIsModalOpen(false);
	};

	const handleDesactivar = async (id: number) => {
		if (window.confirm("¿Esta seguro de desactivar este producto?")) {
			await desactivarProducto(id);
		}
	};

	if (isLoading) {
		return (
			<div className="p-6 text-center text-slate-600 dark:text-slate-400">
				Cargando productos...
			</div>
		);
	}

	if (isError) {
		return (
			<div className="p-6 text-center text-rose-600">
				Error al cargar la lista de productos.
			</div>
		);
	}

	// Soporta respuestas tanto en lista directa como en objeto paginado { items: [...] }
	const productos: Producto[] = Array.isArray(data) ? data : data?.items || [];

	return (
		<div className="space-y-6">
			<div className="flex justify-between items-center">
				<div>
					<h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
						Gestion de Productos
					</h1>
					<p className="text-sm text-slate-500 dark:text-slate-400">
						Administra el catalogo, precios y stock disponible.
					</p>
				</div>
				<Button onClick={handleNuevoProducto}>Nuevo Producto</Button>
			</div>

			<Card>
				<div className="overflow-x-auto">
					<table className="w-full text-left text-sm text-slate-700 dark:text-slate-300">
						<thead className="bg-slate-100 dark:bg-slate-700/50 text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
							<tr>
								<th className="p-3">ID</th>
								<th className="p-3">Nombre</th>
								<th className="p-3">Precio</th>
								<th className="p-3">Stock</th>
								<th className="p-3">Estado</th>
								<th className="p-3 text-right">Acciones</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-200 dark:divide-slate-700">
							{productos.length === 0 ? (
								<tr>
									<td colSpan={6} className="p-4 text-center text-slate-500">
										No hay productos registrados.
									</td>
								</tr>
							) : (
								productos.map((producto: Producto) => {
									const precio = producto.precio_base ?? producto.precio ?? 0;
									const activo =
										producto.is_active ??
										producto.activo ??
										producto.disponible ??
										true;

									return (
										<tr
											key={producto.id}
											className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
										>
											<td className="p-3 font-mono">{producto.id}</td>
											<td className="p-3 font-medium text-slate-900 dark:text-slate-100">
												{producto.nombre}
											</td>
											<td className="p-3">${precio.toLocaleString()}</td>
											<td className="p-3">{producto.stock} u.</td>
											<td className="p-3">
												<span
													className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
														activo
															? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
															: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300"
													}`}
												>
													{activo ? "Activo" : "Inactivo"}
												</span>
											</td>
											<td className="p-3 text-right space-x-2">
												<Button
													variant="outline"
													className="px-2.5 py-1 text-xs"
													onClick={() => handleEditarProducto(producto)}
												>
													Editar
												</Button>
												{activo && (
													<Button
														variant="danger"
														className="px-2.5 py-1 text-xs"
														onClick={() => handleDesactivar(producto.id)}
													>
														Desactivar
													</Button>
												)}
											</td>
										</tr>
									);
								})
							)}
						</tbody>
					</table>
				</div>
			</Card>

			<ProductoModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSubmit={handleSubmitModal}
				producto={productoAEditar}
				categorias={categorias}
			/>
		</div>
	);
};
