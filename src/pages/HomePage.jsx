import { Fragment } from "react";
import ProductCard from "../components/ProductCard";

const HomePage = () => {
	const theme = document.querySelector("html");
	theme.setAttribute("data-theme", "dark");

	return (
		<div>
			<h1>HomePage</h1>
		</div>
	);
};

export default HomePage;
