import React, { useState, useEffect } from "react";
import { Producto, ProductoInput } from "../types/producto.types";
import { Categoria } from "@/features/categorias";
import { Modal } from "@/shared/ui/Modal";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";

interface ProductoModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (data: ProductoInput) => void;
	producto?: Producto | null;
	categorias: Categoria[];
}

export const ProductoModal: React.FC<ProductoModalProps> = ({
	isOpen,
	onClose,
	onSubmit,
	producto,
	categorias,
}) => {
	const [nombre, setNombre] = useState("");
	const [descripcion, setDescripcion] = useState("");
	const [precio, setPrecio] = useState<number | "">(0);
	const [stock, setStock] = useState<number | "">(0);
	const [categoriaId, setCategoriaId] = useState<number>(1);

	useEffect(() => {
		if (producto) {
			setNombre(producto.nombre);
			setDescripcion(producto.descripcion || "");
			setPrecio(producto.precio);
			setStock(producto.stock);
			setCategoriaId(producto.categoria_id);
		} else {
			setNombre("");
			setDescripcion("");
			setPrecio(0);
			setStock(0);
			setCategoriaId(categorias[0]?.id || 1);
		}
	}, [producto, categorias, isOpen]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit({
			nombre,
			descripcion,
			precio: Number(precio),
			stock: Number(stock),
			categoria_id: Number(categoriaId),
		});
		onClose();
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			titulo={producto ? "Editar Producto" : "Nuevo Producto"}
		>
			<form onSubmit={handleSubmit} className="flex flex-col gap-4">
				<Input
					label="Nombre"
					value={nombre}
					onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
						setNombre(e.target.value)
					}
					required
				/>
				<Input
					label="Descripcion"
					value={descripcion}
					onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
						setDescripcion(e.target.value)
					}
				/>
				<Input
					label="Precio"
					type="number"
					step="0.01"
					value={precio}
					onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
						setPrecio(Number(e.target.value))
					}
					required
				/>
				<Input
					label="Stock"
					type="number"
					value={stock}
					onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
						setStock(Number(e.target.value))
					}
					required
				/>
				<div className="flex flex-col gap-1.5">
					<label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
						Categoria
					</label>
					<select
						value={categoriaId}
						onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
							setCategoriaId(Number(e.target.value))
						}
						className="w-full px-3 py-2 rounded-lg border bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-sm"
					>
						{categorias.map((c) => (
							<option key={c.id} value={c.id}>
								{c.nombre}
							</option>
						))}
					</select>
				</div>
				<div className="flex justify-end gap-2 mt-4">
					<Button variant="outline" type="button" onClick={onClose}>
						Cancelar
					</Button>
					<Button type="submit">Guardar</Button>
				</div>
			</form>
		</Modal>
	);
};
