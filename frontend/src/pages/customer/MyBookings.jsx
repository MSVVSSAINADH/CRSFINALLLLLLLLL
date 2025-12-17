import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import '../admin/Dashboard.css';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate(); // Initialize useNavigate

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchBookings = async () => {
            try {
                const response = await api.get(`/customer/car/bookings/${user.id}`);
                // Map the backend dto to the frontend structure if necessary, or just use it.
                // Backend DTO: BookACarDto.
                // Ideally they match. Let's assume they match for now or I'll fix mappings.
                setBookings(response.data);
            } catch (error) {
                console.error("Error fetching bookings:", error);
                // setBookings([]); // Optional
            }
        };

        fetchBookings();
    }, [user, navigate]);

    return (
        <div className="container fade-in" style={{ paddingTop: '2rem' }}>
            <h2>My Bookings</h2>
            <div className="bookings-list" style={{ marginTop: '2rem' }}>
                {bookings.length === 0 ? <p>No bookings found.</p> : bookings.map(booking => (
                    <div key={booking.id} className="card" style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h4 className="text-primary">Booking ID: {booking.id}</h4>
                            <p style={{ fontWeight: 'bold' }}>{booking.carBrand} {booking.carModel}</p>
                            <p>From: {booking.fromDate} To: {booking.toDate}</p>
                            <p>Status: <span style={{
                                color: booking.status === 'Approve' ? 'var(--success-color)' :
                                    booking.status === 'Reject' ? 'var(--danger-color)' : 'orange',
                                fontWeight: 'bold'
                            }}>{booking.status}</span></p>
                        </div>
                        <div>
                            <h3 className="text-secondary">₹{booking.totalPrice}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyBookings;
