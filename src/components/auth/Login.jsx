import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { useState } from "react";
import { Link , useNavigate} from "react-router-dom";

const Login = () => {

    const [credentials , setCredentials] = useState({
        username: '',
        password: ''
    });

    const [loading , setLoading] = useState(false);
    const navigate = useNavigate();
    const {login} = useAuth();
    const {showToast} = useToast();


    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        setLoading(true);

        const result = await login(credentials);

        if(result.success){
            showToast('Login successful!', 'success');
            navigate('/');
        }else{
            showToast(result.message || 'Login failed', 'error');
        }

        setLoading(false);
    };

      return (
        <div className="auth-container">
        <div className="auth-card">
            <h2>Login to Smart Shop</h2>
            <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                type="text"
                id="username"
                name="username"
                value={credentials.username}
                onChange={handleChange}
                required
                disabled={loading}
                />
            </div>
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                type="password"
                id="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                required
                disabled={loading}
                />
            </div>
            <button 
                type="submit" 
                className="btn btn-primary btn-block"
                disabled={loading}
            >
                {loading ? 'Logging in...' : 'Login'}
            </button>
            </form>
            <p className="auth-link">
            Don't have an account? <Link to="/register">Register here</Link>
            </p>
        </div>
        </div>
    );
}

export default Login;