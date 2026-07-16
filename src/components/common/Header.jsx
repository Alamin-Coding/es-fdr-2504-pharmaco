import React, { Fragment } from "react";
import { Link, Links } from "react-router";
import Button from "../ui/Button";
import useAuth from "../../hooks/useAuth";

const Header = () => {
	const { user, logout } = useAuth();
	const handleUserLogout = () => {
		logout();
	};
	return (
		<nav>
			<div className="max-lg:collapse bg-[#F7FCF4] lg:mb-48 shadow-sm w-full rounded-md">
				<input id="navbar-1-toggle" className="peer hidden" type="checkbox" />
				<label
					htmlFor="navbar-1-toggle"
					className="fixed inset-0 hidden max-lg:peer-checked:block"
				></label>
				<div className="collapse-title navbar">
					<div className="navbar-start">
						<label
							htmlFor="navbar-1-toggle"
							className="btn btn-ghost lg:hidden"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-5 w-5"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M4 6h16M4 12h8m-8 6h16"
								/>
							</svg>
						</label>
						<button className="btn btn-ghost text-xl">
							<img src="logo.png" alt="logo" />
						</button>
					</div>
					<div className="navbar-center hidden lg:flex">
						<ul className="menu menu-horizontal px-1">
							<li>
								<Link to="/dashboard">Dashboard</Link>
							</li>
						</ul>
					</div>
					<div className="navbar-end space-x-3">
						{!user && (
							<Fragment>
								<Button
									Tagname={Link}
									to="/login"
									traget="_blank"
									varient="outline"
								>
									login
								</Button>
								<Button type="button" title="voi nai signup koro">
									Sign up for free
								</Button>
							</Fragment>
						)}

						{/* ======= After login UI */}
						{user && (
							<div className="dropdown dropdown-end">
								<div
									tabIndex={0}
									role="button"
									className="btn btn-ghost btn-circle avatar"
								>
									<div className="w-10 rounded-full">
										<img
											alt="Tailwind CSS Navbar component"
											src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
										/>
									</div>
								</div>
								<ul
									tabIndex="-1"
									className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
								>
									<li>
										<a className="justify-between">
											Profile
											<span className="badge">New</span>
										</a>
									</li>
									<li>
										<a>Settings</a>
									</li>
									<li>
										<Button Tagname="button" onClick={handleUserLogout}>
											Logout
										</Button>
									</li>
								</ul>
							</div>
						)}
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Header;
