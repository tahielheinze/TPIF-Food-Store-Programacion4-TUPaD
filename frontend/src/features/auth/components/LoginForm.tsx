import React, { useState } from "react";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";

interface LoginFormProps {
	onSubmit: (username: string, password: string) => Promise<void>;
	isLoading: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({
	onSubmit,
	isLoading,
}) => {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!username || !password) return;
		await onSubmit(username, password);
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-4">
			<Input
				id="username"
				label="Nombre de Usuario"
				type="text"
				value={username}
				onChange={(e) => setUsername(e.target.value)}
				placeholder="Ingrese su nombre de usuario"
				required
			/>
			<Input
				id="password"
				label="Contrasenia"
				type="password"
				value={password}
				onChange={(e) => setPassword(e.target.value)}
				placeholder="Ingrese su contrasenia"
				required
			/>
			<Button type="submit" className="w-full mt-2" disabled={isLoading}>
				{isLoading ? "Ingresando..." : "Iniciar Sesion"}
			</Button>
		</form>
	);
};
