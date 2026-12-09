import { createContext, useContext, useState } from "react";

// 1. Criar o Contexto
const AuthContext = createContext();

// 2. Criar um Provider
export const AuthProvider = ({ children }) => {

    // Dados do usuario, função de login, função de logout
    const salvo = localStorage.getItem('user'); // O localstorage é o lugar onde salva os dados de login no seu computador
    const [user, setUser] = useState(salvo ? JSON.parse(salvo) : null);

    const login = (dados) => {
        const usuario = { nome: dados.nome, cargo: dados.cargo };
        localStorage.setItem('token', dados.token)
        localStorage.setItem('user', JSON.stringify(usuario))

        setUser(usuario)
    }

    const logout = () => {
        localStorage.clear();
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout}}>
            {children}
        </AuthContext.Provider>
    );

}

export const useAuth = () => useContext(AuthContext)