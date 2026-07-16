import useAuth from "../hooks/useAuth";
// import jwt from "jsonwebtoken"

const LoginPage = () => {
	const { user, login } = useAuth();

	const handleUserLogin = () => {
		fetch("https://dummyjson.com/auth/login", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				username: "emilys",
				password: "emilyspass",
				expiresInMins: 30,
			}),
			credentials: "include",
		})
			.then((res) => res.json())
			.then((loginData) => {
                // const decode = jwt.decode(loginData.accessToken, "adsl;jfeosut")
                console.log(decode)
            });
		login({
			name: "Al-Amin",
			email: "alamin.test@gmail.com",
			role: "admin",
		});
	};
	return (
		<div>
			<h2>Login Page</h2>
			<button onClick={handleUserLogin} className="btn btn-info">
				Login
			</button>
		</div>
	);
};

export default LoginPage;
