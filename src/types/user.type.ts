export interface User {
    id: string;
    name: string;
    email: string;

    phoneNumber?: string | null;
    address?: string | null;

    isActive: boolean;

    roles: string;      // Por defecto es 'USER'
    createdAt: string;
    updatedAt: string;  // Para mostrar la fecha de edición   
}