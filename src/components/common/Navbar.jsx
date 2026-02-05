import { useAuth } from "../../context/AuthContext"
import { Link, useNavigate } from 'react-router-dom';
import React from 'react';



const Navbar =  () => {
    const {user , logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    }

    return(
        <nav className="navbar">
            <div className="navbar-brand">
            <Link to="/">Smart Shop</Link>
            </div>
            <div className="navbar-menu">
                {user ? (
                    <div className="navbar-user">
                       <span>Welcome , {user.username}</span>
                       <button onClick={() => handleLogout()}>Logout</button>
                    </div>
                ) : (
                    <div className="navbar-auth">
                        <Link to="/login" className="btn btn-login">login</Link>
                         <Link to="/register" className="btn btn-register">register</Link>

                    </div>
                )}
            </div>
        </nav>
    )
}

export default Navbar;