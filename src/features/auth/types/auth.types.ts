export type LoginApiResponse = {
    accessToken: string;
    tokenType: string;
    expiresAt: string;
    id: number;
    nome: string;
    email: string;
};

export type RegistroApiResponse = {
    id: number;
    nome: string;
    email: string;
    dataCadastro: string;
    ativo: boolean;
};