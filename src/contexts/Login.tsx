import { createContext, useContext, useState } from "react";

export interface UsuarioLogin {
    email: string;
    senha: string;
}

interface LoginProps {
    usuario: UsuarioLogin;
    login: ({ email, senha }: UsuarioLogin) => void;
    logout: () => void;
}

const LoginContext = createContext<LoginProps | undefined>(undefined);

const LoginProvider = ({ children }: { children: React.ReactNode }) => {

    const [usuario, setUsuario] = useState<UsuarioLogin>({ email: "", senha: "" })

    const login = ({ email, senha }:UsuarioLogin) => {
        if(!email || !senha) {
            return "Todos os campos devem ser preenchidos."
        }
    }

    const logout = () => {

    }

    return (
        <LoginContext.Provider value={{
            usuario,
            login,
            logout
        }}>
            {children}
        </LoginContext.Provider>
    )
}

const useLogin = () => {
    const contexto = useContext(LoginContext);
    if (!contexto) {
        throw new Error("Não foi encontrado nenhum contexto de Login");
    }
    return contexto;
}

export { LoginContext, LoginProvider, useLogin }