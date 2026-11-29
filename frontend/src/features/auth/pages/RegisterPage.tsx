import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthActions } from "../hooks/useAuthActions";
import { Card } from "@/shared/ui/Card";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";

export const RegisterPage: React.FC = () => {
	const { register, isRegistering } = useAuthActions();
	const navigate = useNavigate();

	const [username, setUsername] = useState("");
	const [fullName, setFullName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		try {
			await register({
				username,
				full_name: fullName,
				email,
				password,
			});
			navigate("/login");
		} catch {
			// Manejado por notificaciones
		}
	};

	return (
		<div className="max-w-md mx-auto my-12">
			<Card>
				<div className="text-center mb-6">
					<h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
						Crear Cuenta
					</h2>
					<p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
						Complete el formulario para registrarse en el sistema
					</p>
				</div>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input
						id="reg-username"
						label="Nombre de Usuario"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						required
					/>
					<Input
						id="reg-fullname"
						label="Nombre Completo"
						value={fullName}
						onChange={(e) => setFullName(e.target.value)}
						required
					/>
					<Input
						id="reg-email"
						label="Correo Electronico"
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
					/>
					<Input
						id="reg-password"
						label="Contrasenia (minimo 8 caracteres)"
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						minLength={8}
						required
					/>
					<Button
						type="submit"
						className="w-full mt-2"
						disabled={isRegistering}
					>
						{isRegistering ? "Registrando..." : "Registrarse"}
					</Button>
				</form>
				<div className="text-center mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
					<p className="text-xs text-slate-600 dark:text-slate-400">
						Ya posee cuenta?{" "}
						<Link
							to="/login"
							className="font-semibold text-emerald-600 hover:underline"
						>
							Iniciar Sesion
						</Link>
					</p>
				</div>
			</Card>
		</div>
	);
};
