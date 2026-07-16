import { Outlet } from "react-router"
import AdminRoute from "../components/protected/AdminRoute"


const AdminLayout = () => {
  return (
    <AdminRoute>
        <Outlet/>
    </AdminRoute>
  )
}

export default AdminLayout