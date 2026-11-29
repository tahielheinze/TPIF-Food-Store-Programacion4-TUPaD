export interface UserPublic {
	id: number;
	username: string;
	full_name: string;
	email: string;
	role: string;
	disabled: boolean;
	created_at: string;
}

export interface UserCreateInput {
	username: string;
	full_name: string;
	email: string;
	password: string;
}

export interface LoginInput {
	username: string;
	password: string;
}
