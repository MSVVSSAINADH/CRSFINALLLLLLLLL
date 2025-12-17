import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            const storedUser = JSON.parse(localStorage.getItem('user'));
            if (storedUser && storedUser.id) {
                // Optimistically set from storage first to avoid flicker
                setUser(storedUser);

                try {
                    // Fetch latest data (avatar, name updates)
                    // Endpoint might differ for admin vs customer? 
                    // CustomerController has /profile/{id}. AdminController doesn't have /profile endpoint explicit for self?
                    // Let's assume admins don't update avatars often or use same endpoint if role allow.
                    // Actually CustomerController.getCustomerProfile returns UserDto.
                    // If role is ADMIN, maybe we skip or needs endpoint.
                    // Let's check role.

                    if (storedUser.role !== 'ADMIN') {
                        const response = await api.get(`/customer/profile/${storedUser.id}`);
                        const freshUser = { ...response.data, token: storedUser.token }; // keep token if we had one
                        setUser(freshUser);
                        // Update storage to keep it fresh for next reload
                        localStorage.setItem('user', JSON.stringify(freshUser));
                    }
                } catch (error) {
                    console.error("Failed to refresh user data", error);
                    // Keep using storedUser if fetch fails
                }
            } else {
                setUser(null);
            }
        };

        fetchUser();
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser(null);
        navigate('/login');
    }

    const handleLogoClick = (e) => {
        e.preventDefault();
        if (user) {
            // Redirect to appropriate dashboard based on role
            if (user.role === 'ADMIN') {
                navigate('/admin/dashboard');
            } else {
                navigate('/customer/dashboard');
            }
        } else {
            navigate('/');
        }
    }

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <a href="/" onClick={handleLogoClick} className="navbar-logo">
                    CarRental<span className="text-primary">X</span>
                </a>
                <div className="navbar-links">
                    {user ? (
                        <>
                            {user.role === 'ADMIN' ? (
                                <>
                                    <Link to="/admin/dashboard" className="nav-link">Dashboard</Link>
                                    <Link to="/admin/bookings" className="nav-link">Bookings</Link>
                                    <Link to="/admin/add-car" className="nav-link">Add Car</Link>
                                </>
                            ) : (
                                <>
                                    <Link to="/customer/dashboard" className="nav-link">Dashboard</Link>
                                    <Link to="/customer/bookings" className="nav-link">My Bookings</Link>
                                </>
                            )}

                            <div className="profile-menu-container" style={{ position: 'relative' }}>
                                <div
                                    className="navbar-avatar-btn"
                                    onClick={() => setUser(prev => ({ ...prev, showDropdown: !prev.showDropdown }))}
                                    style={{ cursor: 'pointer', marginLeft: '1rem', display: 'flex', alignItems: 'center' }}
                                >
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        overflow: 'hidden',
                                        border: '2px solid var(--primary-color)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: '#f1f5f9',
                                        color: 'var(--text-color)',
                                        fontWeight: 'bold'
                                    }}>
                                        {user.profileImage || user.avatarUrl ? (
                                            <img src={user.profileImage || user.avatarUrl} alt="User" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            user.name ? user.name.charAt(0).toUpperCase() : 'U'
                                        )}
                                    </div>
                                </div>

                                {user.showDropdown && (
                                    <div className="profile-dropdown" style={{
                                        position: 'absolute',
                                        top: '120%',
                                        right: 0,
                                        background: 'white',
                                        borderRadius: '12px',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                        width: '200px',
                                        padding: '0.5rem',
                                        border: '1px solid #f1f5f9',
                                        zIndex: 1000
                                    }}>
                                        <div style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #f1f5f9', marginBottom: '0.5rem' }}>
                                            <p style={{ margin: 0, fontWeight: 'bold', fontSize: '0.9rem' }}>{user.name}</p>
                                            <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}>{user.role}</p>
                                        </div>

                                        {user.role !== 'ADMIN' && (
                                            <Link
                                                to="/customer/profile"
                                                className="dropdown-item"
                                                style={{ display: 'block', padding: '0.6rem 1rem', color: 'var(--text-color)', borderRadius: '8px', marginBottom: '4px' }}
                                                onClick={() => setUser(prev => ({ ...prev, showDropdown: false }))}
                                            >
                                                👤 Profile
                                            </Link>
                                        )}

                                        <button
                                            onClick={handleLogout}
                                            className="dropdown-item"
                                            style={{
                                                width: '100%',
                                                textAlign: 'left',
                                                background: 'transparent',
                                                border: 'none',
                                                padding: '0.6rem 1rem',
                                                color: '#ef4444',
                                                fontWeight: '500',
                                                borderRadius: '8px',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            🚪 Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-primary" style={{ padding: '8px 20px', marginLeft: '1rem' }}>Login</Link>
                            <Link to="/signup" className="nav-link">Signup</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
