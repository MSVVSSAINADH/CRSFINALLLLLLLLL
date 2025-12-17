import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Dashboard.css';

const AdminDashboard = () => {
    const [cars, setCars] = useState([]);
    const [bookings, setBookings] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const carResponse = await api.get('/admin/cars');
            setCars(carResponse.data);

            const bookingResponse = await api.get('/admin/car/bookings');
            const sortedBookings = bookingResponse.data.sort((a, b) => b.id - a.id);
            setBookings(sortedBookings);
        } catch (error) {
            console.error("Error fetching admin data:", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this car?')) {
            try {
                await api.delete(`/admin/car/${id}`);
                fetchData();
            } catch (error) {
                console.error("Delete failed:", error);
            }
        }
    };

    const handleBookingStatus = async (bookingId, newStatus) => {
        try {
            // Mapping status strings to match backend expectations exactly
            // Backend checks for "Approve" (singular) or anything else as Rejected
            // Frontend sends "Approved" (past tense) in buttons below.
            // Let's adjust to match backend expectation: "Approve" (from button helper presumably)
            // Wait, buttons send 'Approved'/'Rejected'. Controller checks `Objects.equals(status, "Approve")` in line 89.
            // So if I send "Approved", it goes to else -> REJECTED!
            // I must send "Approve". 

            const apiStatus = newStatus === 'Approved' ? 'Approve' : 'Reject';
            await api.get(`/admin/car/booking/${bookingId}/${apiStatus}`);
            fetchData();
        } catch (error) {
            console.error("Status update failed:", error);
        }
    };

    const toggleAvailability = async (id) => {
        const carToUpdate = cars.find(c => c.id === id);
        if (!carToUpdate) return;

        // Use 'available' field matching DTO
        const newStatus = carToUpdate.available !== false; // if currently true (or undefined), make false... wait logic?
        // if available is true, we want new state to be false (unavailable).
        // if carToUpdate.available is true (or null->true), we send false.
        // carToUpdate.available (dto field)

        try {
            await api.put(`/admin/car/${id}`, {
                ...carToUpdate,
                available: !carToUpdate.available // toggle
            });
            fetchData();
        } catch (error) {
            console.error("Toggle availability failed:", error);
        }
    };

    return (
        <div className="container fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div className="dashboard-header">
                <h2>Admin Dashboard</h2>
                <button className="btn btn-primary" onClick={() => navigate('/admin/add-car')}>+ Add New Car</button>
            </div>

            {/* Cars Section */}
            <section style={{ marginBottom: '4rem' }}>
                <h3 className="section-title" style={{ marginBottom: '1.5rem' }}>Fleet Management</h3>
                <div className="cars-grid">
                    {cars.map(car => (
                        <div key={car.id} className="car-card card" style={{ opacity: car.isAvailable === false ? 0.7 : 1, filter: car.isAvailable === false ? 'grayscale(0.5)' : 'none' }}>
                            <div className="car-image" style={{ backgroundImage: `url(${car.imageUrl})` }}>
                                {car.isAvailable === false && (
                                    <div style={{ position: 'absolute', top: 10, right: 10, background: '#ef4444', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                        Unavailable
                                    </div>
                                )}
                            </div>
                            <div className="car-details">
                                <h3>{car.brand} {car.model}</h3>
                                <div className="car-info">
                                    <span>{car.year}</span>
                                    <span>{car.transmission}</span>
                                    <span>{car.fuelType}</span>
                                </div>
                                <p className="car-price">₹{car.pricePerDay}/day</p>
                                <div className="car-actions" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                                    <button
                                        onClick={() => toggleAvailability(car.id)}
                                        className="btn"
                                        style={{
                                            gridColumn: '1 / -1',
                                            backgroundColor: car.isAvailable === false ? '#10b981' : '#f59e0b',
                                            color: 'white',
                                            marginBottom: '0.5rem'
                                        }}
                                    >
                                        {car.isAvailable === false ? 'Make Available' : 'Make Unavailable'}
                                    </button>
                                    <button className="btn btn-primary" onClick={() => navigate(`/admin/car/${car.id}`)}>Edit</button>
                                    <button className="btn btn-danger" onClick={() => handleDelete(car.id)}>Delete</button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {cars.length === 0 && <p className="text-muted">No cars available. Add one to get started.</p>}
                </div>
            </section>

            {/* Bookings Section */}
            <section>
                <h3 className="section-title" style={{ marginBottom: '1.5rem' }}>Recent Bookings</h3>
                <div className="card" style={{ overflowX: 'auto' }}>
                    <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem' }}>Order ID</th>
                                <th style={{ padding: '1rem' }}>Car</th>
                                <th style={{ padding: '1rem' }}>Customer</th>
                                <th style={{ padding: '1rem' }}>Dates</th>
                                <th style={{ padding: '1rem' }}>Total</th>
                                <th style={{ padding: '1rem' }}>Status</th>
                                <th style={{ padding: '1rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(booking => (
                                <tr key={booking.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '1rem' }}>#{booking.id.toString().slice(-6)}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <img src={booking.carImage} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                                            <span>{booking.carBrand} {booking.carModel}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>User #{booking.userId.toString().slice(-4)}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ fontSize: '0.9rem' }}>
                                            {booking.fromDate} <br /> to <br /> {booking.toDate}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>₹{booking.totalPrice}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            fontSize: '0.85rem',
                                            backgroundColor: booking.status === 'Approved' ? 'rgba(76, 175, 80, 0.1)' :
                                                booking.status === 'Rejected' ? 'rgba(244, 67, 54, 0.1)' : 'rgba(255, 152, 0, 0.1)',
                                            color: booking.status === 'Approved' ? '#4CAF50' :
                                                booking.status === 'Rejected' ? '#F44336' : '#FF9800'
                                        }}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        {booking.status === 'Pending' && (
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <button
                                                    className="btn"
                                                    style={{ padding: '4px 8px', fontSize: '0.8rem', backgroundColor: '#4CAF50', color: 'white' }}
                                                    onClick={() => handleBookingStatus(booking.id, 'Approved')}
                                                >
                                                    ✓
                                                </button>
                                                <button
                                                    className="btn"
                                                    style={{ padding: '4px 8px', fontSize: '0.8rem', backgroundColor: '#F44336', color: 'white' }}
                                                    onClick={() => handleBookingStatus(booking.id, 'Rejected')}
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        )}
                                        {booking.status !== 'Pending' && <span className="text-muted">-</span>}
                                    </td>
                                </tr>
                            ))}
                            {bookings.length === 0 && (
                                <tr>
                                    <td colSpan="7" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                        No bookings found yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default AdminDashboard;
