export interface ItemPedidoCreate {
	producto_id: number;
	cantidad: number;
}

export interface PedidoCreateInput {
	items: ItemPedidoCreate[];
	forma_pago: "EFECTIVO" | "TRANSFERENCIA";
	direccion_entrega: string;
	notas?: string;
}

export interface DetallePedidoRead {
	id: number;
	producto_id: number;
	nombre_producto: string;
	precio_unitario: number;
	cantidad: number;
	subtotal: number;
}

export interface PedidoRead {
	id: number;
	usuario_id: number;
	estado: "PENDIENTE" | "EN_PREPARACION" | "ENTREGADO" | "CANCELADO";
	forma_pago: string;
	direccion_entrega: string;
	notas: string | null;
	total: number;
	created_at: string;
	updated_at: string | null;
	items: DetallePedidoRead[];
}

export interface PedidosPaginados {
	total: number;
	items: PedidoRead[];
}

export interface ResumenPedidos {
	total_pedidos: number;
	pendientes: number;
	en_preparacion: number;
	entregados: number;
	cancelados: number;
	pedidos_hoy: number;
	ingresos_entregados: number;
}
