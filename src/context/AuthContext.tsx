import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    getCurrentUser,
    loginUser,
    registerUser,
    TOKEN_STORAGE_KEY,
    type User,
} from "@/services/api";

interface AuthContextValue {
    user: User | null;
    loading: boolean;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (
        name: string,
        email: string,
        password: string,
    ) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(
    undefined,
);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function restoreLogin() {
            const token = localStorage.getItem(TOKEN_STORAGE_KEY);

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const currentUser = await getCurrentUser();
                setUser(currentUser);
            } catch (error) {
                console.error("Failed to restore login:", error);
                localStorage.removeItem(TOKEN_STORAGE_KEY);
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        restoreLogin();
    }, []);

    async function login(email: string, password: string) {
        const result = await loginUser(email, password);

        localStorage.setItem(TOKEN_STORAGE_KEY, result.token);
        setUser(result.user);
    }

    async function register(
        name: string,
        email: string,
        password: string,
    ) {
        const result = await registerUser(name, email, password);

        localStorage.setItem(TOKEN_STORAGE_KEY, result.token);
        setUser(result.user);
    }

    function logout() {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: Boolean(user),
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}