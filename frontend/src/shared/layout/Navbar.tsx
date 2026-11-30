import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useThemeStore } from "@/shared/store/themeStore";
import { useAuthStore } from "@/features/store/authStore";
import { useCartStore } from "@/features/store/cartStore";


export const Navbar: React.FC = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { darkMode, toggleTheme } = useThemeStore();
	const { usuario, logout } = useAuthStore();
	const vaciarCarrito = useCartStore((state) => state.vaciar);

	const handleLogout = async () => {
		await logout();
		vaciarCarrito();
		navigate("/login");
	};

	const isAdmin = usuario?.role === "admin";
	const isActive = (path: string) => location.pathname === path;

	const linkClass = (path: string) =>
		`px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
			isActive(path)
				? "bg-slate-800 text-white"
				: "text-slate-300 hover:bg-slate-800 hover:text-white"
		}`;

	return (
		<nav className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 px-6 py-4 shadow-md">
			<div className="max-w-7xl mx-auto flex items-center justify-between">
				<div className="flex items-center space-x-8">
					<Link
						to="/catalogo"
						className="text-lg font-black tracking-wider text-emerald-600 uppercase"
					>
						FOOD STORE
					</Link>
					<div className="flex space-x-2">
						<Link to="/catalogo" className={linkClass("/catalogo")}>
							Catalogo
						</Link>
						<Link to="/carrito" className={linkClass("/carrito")}>
							Carrito
						</Link>
						{usuario && (
							<Link to="/mis-pedidos" className={linkClass("/mis-pedidos")}>
								Mis Pedidos
							</Link>
						)}
						{isAdmin && (
							<>
								<Link
									to="/admin/resumen"
									className={linkClass("/admin/resumen")}
								>
									Resumen
								</Link>
								<Link
									to="/admin/categorias"
									className={linkClass("/admin/categorias")}
								>
									Categorias
								</Link>
								<Link
									to="/admin/productos"
									className={linkClass("/admin/productos")}
								>
									Productos
								</Link>
								<Link
									to="/admin/pedidos"
									className={linkClass("/admin/pedidos")}
								>
									Pedidos Admin
								</Link>
								<Link
									to="/admin/usuarios"
									className={linkClass("/admin/usuarios")}
								>
									Usuarios
								</Link>
							</>
						)}
					</div>
				</div>

				<div className="flex items-center space-x-4">
					<button
						onClick={toggleTheme}
						className="px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors text-xs font-semibold"
					>
						{darkMode ? "Modo Claro" : "Modo Oscuro"}
					</button>

					{usuario ? (
						<>
							<div className="text-right">
								<p className="text-xs font-bold text-slate-200">
									{usuario.full_name}
								</p>
								<p className="text-[10px] text-slate-400 uppercase font-semibold">
									{usuario.role}
								</p>
							</div>

							<button
								onClick={handleLogout}
								className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-lg transition-colors shadow-sm"
							>
								SALIR
							</button>
						</>
					) : (
						<div className="flex items-center space-x-2">
							<Link
								to="/login"
								className="text-xs font-bold px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors uppercase"
							>
								Iniciar Sesion
							</Link>
							<Link
								to="/register"
								className="text-xs font-bold px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors uppercase"
							>
								Registrarse
							</Link>
						</div>
					)}
				</div>
			</div>
		</nav>
	);
};
