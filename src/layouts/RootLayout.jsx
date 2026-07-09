import { Outlet } from "react-router";
import Header from "../components/common/Header";

const RootLayout = () => {
	return (
		<>
			<Header />
			<Outlet />
			<footer>Footer</footer>
		</>
	);
};

export default RootLayout;
