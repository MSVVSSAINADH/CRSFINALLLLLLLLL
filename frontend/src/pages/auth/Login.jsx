import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Auth.css';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await api.post('/auth/login', {
                email: formData.email,
                password: formData.password
            });
            
            const user = response.data;
            localStorage.setItem('user', JSON.stringify(user));
            
            if (user.role === 'ADMIN') {
                navigate('/admin/dashboard');
            } else {
                navigate('/');
            }
        } catch (err) {
            console.error("Login failed:", err);
            if (err.response && err.response.data) {
                 // The backend sends a string message on failure, or verify response structure
                 setError(typeof err.response.data === 'string' ? err.response.data : 'Invalid email or password');
            } else {
                setError('Login failed. Please check your connection.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container fade-in">
            <div className="auth-card card">
                <div className="text-center">
                    <h2 className="text-primary" style={{ marginBottom: '0.5rem' }}>Welcome Back</h2>
                    <p className="text-muted" style={{ marginBottom: '2rem' }}>Login to your account</p>
                </div>
                {error && <div className="error-message">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            className="form-input"
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-input"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                    <div className="text-center mt-2">
                        <span className="text-muted">Don't have an account? </span>
                        <span onClick={() => navigate('/signup')} style={{ cursor: 'pointer', color: 'var(--primary-color)' }}>Sign Up</span>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
