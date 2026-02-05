import { useAuth } from "../../context/AuthContext"

const ProtectedRoute = ({children , adminOnly = false}) => {

    const {isAuthenticated , isAdmin , loading} = useAuth();

    if(loading){
        return <LoadingSpinner />
    }

    if(!isAuthenticated){
        return <Navigate to="/login"/>;
    }

    if(adminOnly && !isAdmin){
        return <Navigate to="/"/>;
    }

    return children;
}

export default ProtectedRoute;