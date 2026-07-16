import { Outlet } from "react-router";
import ProtectedRoute from "../components/protected/ProtectedRoute";

const PrivateLayout = () => {
  return (
    <ProtectedRoute>
        <Outlet/>
    </ProtectedRoute>
  )
}

export default PrivateLayout