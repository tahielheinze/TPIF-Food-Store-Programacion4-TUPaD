import axios from "axios";

export const handleApiError = (error: unknown): string => {
	if (axios.isAxiosError(error)) {
		if (error.response?.data?.detail) {
			const detail = error.response.data.detail;
			if (typeof detail === "string") {
				return detail;
			}
			if (Array.isArray(detail)) {
				return detail.map((err) => err.msg).join(", ");
			}
		}
		if (error.message) {
			return error.message;
		}
	}
	return "Ocurrio un error inesperado al procesar la solicitud";
};
