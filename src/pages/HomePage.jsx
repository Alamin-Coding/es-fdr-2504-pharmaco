import { Fragment, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import Partners from "../sections/Partners";
import Expert from "../sections/Expert";

const HomePage = () => {
	useEffect(() => {
		const theme = document.querySelector("html");
		theme.setAttribute("data-theme", "nord");
	}, []);

	return (
		<div>
			<h1>HomePage</h1>

			<Partners />
			<Expert />
		</div>
	);
};

export default HomePage;
