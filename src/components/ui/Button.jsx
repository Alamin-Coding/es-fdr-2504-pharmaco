import React from "react";

const Button = ({
	Tagname = "button",
	children,
	varient = "solid",
	...props
}) => {
	if (varient === "solid") {
		return (
			<Tagname
				{...props}
				className="bg-black py-3 px-4 rounded text-white cursor-pointer inline-flex items-center gap-2"
			>
				{children}
				<span>
					<svg
						width={22}
						height={22}
						viewBox="0 0 22 22"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M13.2275 5.43579L18.7917 11L13.2275 16.5641"
							stroke="white"
							strokeMiterlimit={10}
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						<path
							d="M3.20833 11H18.6358"
							stroke="white"
							strokeMiterlimit={10}
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</span>
			</Tagname>
		);
	}

	if (varient === "outline") {
		return (
			<Tagname
				{...props}
				className="bg-transparent border border-black py-3 px-4 rounded text-black cursor-pointer inline-flex items-center gap-2"
			>
				{children}
				<span>
					<svg
						width={22}
						height={22}
						viewBox="0 0 22 22"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M13.2275 5.43579L18.7917 11L13.2275 16.5641"
							stroke="black"
							strokeMiterlimit={10}
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						<path
							d="M3.20833 11H18.6358"
							stroke="black"
							strokeMiterlimit={10}
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</span>
			</Tagname>
		);
	}
};

export default Button;
