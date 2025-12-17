import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import Navbar from './components/Navbar';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import AdminDashboard from './pages/admin/AdminDashboard';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import AddCar from './pages/admin/AddCar';
import UpdateCar from './pages/admin/UpdateCar';
import BookCar from './pages/customer/BookCar';
import MyBookings from './pages/customer/MyBookings';

import AdminBookings from './pages/admin/AdminBookings';
import Payment from './pages/customer/Payment';
import UserProfile from './pages/customer/UserProfile';
import Home from './pages/Home';
import Footer from './components/Footer';

function App() {
  return (
    <BrowserRouter>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#4f46e5',
            colorBgContainer: '#ffffff',
            borderRadius: 8,
          },
        }}
      >
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/add-car" element={<AddCar />} />
            <Route path="/admin/car/:id" element={<UpdateCar />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />

            {/* Customer Routes */}
            <Route path="/customer/dashboard" element={<CustomerDashboard />} />
            <Route path="/customer/book/:id" element={<BookCar />} />
            <Route path="/customer/bookings" element={<MyBookings />} />
            <Route path="/customer/profile" element={<UserProfile />} />
            <Route path="/payment" element={<Payment />} />
          </Routes>
        </div>
        <Footer />
      </ConfigProvider>
    </BrowserRouter>
  );
}

export default App;
