import React, { useState ,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import { postData } from './services/Service';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState('');
    const [ isLogged, setIsLogged ] = useState(false);
    const navigate = useNavigate();
    useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
console.log("Stored User:", storedUser);
    if (storedUser) {
        const redirectPath = storedUser.user_type === 1 ? '/admin/dashboard' : '/user/dashboard';
        navigate(redirectPath);
    }
}, []);
    const validate = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(email)) {
            newErrors.email = "Invalid email format";
        }

        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 3) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');
        setErrors({});
        if (!validate()) return;

        const formData = {
            user_email: email,
            user_pwd: password
        };

        try {
            const response = await postData("login", formData);
            // If response is a stringified JSON, parse it
            const parsed = response.status === 200 ? response:JSON.parse(response.request.response);
            if (response.status === 200) {
                 localStorage.setItem('user', JSON.stringify(response.data));
                 setIsLogged(true);
                 console.log("Login:", response);
                 const redirectPath = response.data.user.user_type === 1 ? '/admin/dashboard' : '/user/dashboard';
                 console.log(" to:", redirectPath);
                navigate(redirectPath);
            } else {
                setApiError(parsed.message || "Login failed");
            }
        } catch (error) {
            console.error("Login error:", error);
            setApiError("Server error. Please try again.");
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow p-4" style={{ width: '100%', maxWidth: '400px' }}>
                <div className="text-center mb-4">
                    <h3>Login</h3>
                    {apiError && <div className="alert alert-danger alert-active">{apiError}</div>}
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email address</label>
                        <input
                            type="email"
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input
                            type="password"
                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                        />
                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                    </div>
                    <div className="d-grid">
                        <button type="submit" className="btn btn-primary">Login</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
export default Login;
