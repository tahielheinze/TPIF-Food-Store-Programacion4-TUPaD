import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "@/shared/layout/MainLayout";
import { ProtectedRoute } from "./ProtectedRoute";

import { LoginPage } from "@/features/auth/pages/LoginPage";
import { RegisterPage } from "@/features/auth/pages/RegisterPage";
import { UnauthorizedPage } from "@/features/auth/pages/UnauthorizedPage";

import { CatalogoPage } from "@/features/productos/pages/CatalogoPage";
import { AdminProductosPage } from "@/features/productos/pages/AdminProductosPage";

import { CarritoPage } from "@/features/pedidos/pages/CarritoPage";
import { CheckoutPage } from "@/features/pedidos/pages/CheckoutPage";
import { MisPedidosPage } from "@/features/pedidos/pages/MisPedidosPage";
import { AdminPedidosPage } from "@/features/pedidos/pages/AdminPedidosPage";
import { AdminResumenPage } from "@/features/pedidos/pages/AdminResumenPage";

import { AdminCategoriasPage } from "@/features/categorias/pages/AdminCategoriasPage";
import { AdminUsuariosPage } from "@/features/usuarios/pages/AdminUsuariosPage";

export const AppRouter: React.FC = () => {
	return (
		<MainLayout>
			<Routes>
				{/* Rutas Publicas */}
				<Route path="/login" element={<LoginPage />} />
				<Route path="/register" element={<RegisterPage />} />
				<Route path="/unauthorized" element={<UnauthorizedPage />} />
				<Route path="/catalogo" element={<CatalogoPage />} />
				<Route path="/carrito" element={<CarritoPage />} />

				{/* Rutas Protegidas para Clientes y Admins */}
				<Route element={<ProtectedRoute />}>
					<Route path="/checkout" element={<CheckoutPage />} />
					<Route path="/mis-pedidos" element={<MisPedidosPage />} />
				</Route>

				{/* Rutas Protegidas Exclusivas de Administracion */}
				<Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
					<Route path="/admin/resumen" element={<AdminResumenPage />} />
					<Route path="/admin/categorias" element={<AdminCategoriasPage />} />
					<Route path="/admin/productos" element={<AdminProductosPage />} />
					<Route path="/admin/pedidos" element={<AdminPedidosPage />} />
					<Route path="/admin/usuarios" element={<AdminUsuariosPage />} />
				</Route>

				{/* Redireccion por defecto */}
				<Route path="*" element={<Navigate to="/catalogo" replace />} />
			</Routes>
		</MainLayout>
	);
};
