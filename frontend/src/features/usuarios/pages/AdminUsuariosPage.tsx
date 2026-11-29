import React from "react";
import { useUsuarios } from "../hooks/useUsuarios";
import { useAuthStore } from "@/features/store/authStore";
import { Button } from "@/shared/ui/Button";

export const AdminUsuariosPage: React.FC = () => {
	const { usuarios, isLoading, activarUsuario, desactivarUsuario } =
		useUsuarios();
	const { usuario: adminActual } = useAuthStore();

	if (isLoading)
		return <p className="text-center py-8">Cargando usuarios...</p>;

	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
				Gestion de Usuarios
			</h2>

			<div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
				<table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
					<thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-200 text-xs uppercase font-bold border-b border-slate-200 dark:border-slate-700">
						<tr>
							<th className="px-6 py-4">ID</th>
							<th className="px-6 py-4">Usuario</th>
							<th className="px-6 py-4">Nombre Completo</th>
							<th className="px-6 py-4">Email</th>
							<th className="px-6 py-4">Rol</th>
							<th className="px-6 py-4">Estado</th>
							<th className="px-6 py-4 text-right">Acciones</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-slate-200 dark:divide-slate-700">
						{usuarios.map((u) => (
							<tr
								key={u.id}
								className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
							>
								<td className="px-6 py-4 font-mono text-xs">{u.id}</td>
								<td className="px-6 py-4 font-semibold">{u.username}</td>
								<td className="px-6 py-4">{u.full_name}</td>
								<td className="px-6 py-4">{u.email}</td>
								<td className="px-6 py-4 uppercase font-bold text-xs">
									{u.role}
								</td>
								<td className="px-6 py-4">
									<span
										className={`px-2 py-1 rounded-full text-xs font-bold ${
											u.disabled
												? "bg-rose-100 text-rose-800"
												: "bg-emerald-100 text-emerald-800"
										}`}
									>
										{u.disabled ? "Inactivo" : "Activo"}
									</span>
								</td>
								<td className="px-6 py-4 text-right">
									{u.id !== adminActual?.id && (
										<Button
											variant={u.disabled ? "primary" : "danger"}
											size="sm"
											onClick={() =>
												u.disabled
													? activarUsuario(u.id)
													: desactivarUsuario(u.id)
											}
										>
											{u.disabled ? "Activar" : "Desactivar"}
										</Button>
									)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
};
