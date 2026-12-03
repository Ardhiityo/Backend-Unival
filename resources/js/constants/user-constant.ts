import { Role } from "@/types/general";

export const HEADER_TABLE_USERS = ['No', 'Name', 'Email', 'Role', ''];

export const INITIAL_CREATE_USER = {
    name: '',
    email: '',
    role: Role.user,
    password: '',
};

export const ROLE_LIST = [
    {
        label: 'Admin',
        value: 'admin',
    },
    {
        label: 'User',
        value: 'user',
    },
];