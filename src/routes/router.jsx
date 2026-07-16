import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import RootLayout from "../layouts/RootLayout";
import AboutPage from "../pages/AboutPage";
import LoginPage from "../pages/LoginPage";
import PrivateLayout from "../layouts/PrivateLayout";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../dashboard/Dashboard";
import AdminDashboard from "../dashboard/AdminDashboard";
import Profile from "../dashboard/Profile";
export const router = createBrowserRouter([
	{
		path: "/",
		element: <RootLayout />,
		children: [
			{
				index: true,
				element: <HomePage />,
			},
			{
				path: "about",
				element: <AboutPage />,
			},
			{
				path: "login",
				element: <LoginPage />,
			},
		],
	},
	// PrivateLayout Root
	{
		path: "/dashboard",
		element: <PrivateLayout />,
		children: [
			{
				index: true,
				element: <Dashboard />,
			},
			{
				path: "profile",
				element: <Profile />,
			},
		],
	},
	// AdminLayout Root
	{
		path: "/admin",
		element: <AdminLayout />,
		children: [
			{
				index: true,
				element: <AdminDashboard />,
			},
		],
	},
]);
