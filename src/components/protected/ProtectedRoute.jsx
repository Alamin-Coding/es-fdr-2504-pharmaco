import { Navigate } from "react-router";
import useAuth from "../../hooks/useAuth"

const ProtectedRoute = ({children}) => {
    const {user} = useAuth();

    if (!user) {
        return <Navigate to="/login" replace/>
    }
     if (user.role !== "admin") {
        return <Navigate to="/unauthrized" replace/>
    }

  return children
}

export default ProtectedRoute