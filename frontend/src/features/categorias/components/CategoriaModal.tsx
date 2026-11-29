import React, { useState, useEffect } from "react";
import { Categoria, CategoriaInput } from "../types/categoria.types";
import { Modal } from "@/shared/ui/Modal";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";

interface CategoriaModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (data: CategoriaInput) => void;
	categoria?: Categoria | null;
}

export const CategoriaModal: React.FC<CategoriaModalProps> = ({
	isOpen,
	onClose,
	onSubmit,
	categoria,
}) => {
	const [nombre, setNombre] = useState("");
	const [descripcion, setDescripcion] = useState("");

	useEffect(() => {
		if (categoria) {
			setNombre(categoria.nombre);
			setDescripcion(categoria.descripcion || "");
		} else {
			setNombre("");
			setDescripcion("");
		}
	}, [categoria, isOpen]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit({ nombre, descripcion });
		onClose();
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			titulo={categoria ? "Editar Categoria" : "Nueva Categoria"}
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
