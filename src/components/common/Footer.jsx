import React from "react";
import { ChevronLeft, ChevronRight } from "../../icons";



const Footer = () => {
	return (
		<div className="p-20">
			<p>
				Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti
				repudiandae aliquam eveniet fugiat error necessitatibus sint enim eum
				veritatis similique autem nam a ipsum, culpa quae numquam, aperiam
				perspiciatis minima?
			</p>

			<span className="group bg-slate-300 size-15 rounded-full cursor-pointer flex items-center justify-center">
				<ChevronRight className="group-hover:stroke-red-500" />
			</span>
			<span className="group bg-slate-300 size-15 rounded-full cursor-pointer flex items-center justify-center">
				<ChevronLeft className="group-hover:stroke-green-500" />
			</span>
		</div>
	);
};

export default Footer;
