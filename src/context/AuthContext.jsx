import { createContext, useState } from "react";

export const AuthContext = createContext({
    user: null,
    login: ()=> {},
    logout: ()=> {},
});

const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);

	const login = (userData) => {
		setUser(userData);
	};
	const logout = () => {
		setUser(null);
	};
    console.log(user)
	return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>;
};

export default AuthProvider;
