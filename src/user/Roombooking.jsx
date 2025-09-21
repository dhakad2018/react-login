import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Roombooking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    checkIn: '',
    checkOut: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.checkIn) errs.checkIn = "Check-in date is required";
    if (!formData.checkOut) errs.checkOut = "Check-out date is required";
    if (formData.checkIn && formData.checkOut && new Date(formData.checkIn) >= new Date(formData.checkOut)) {
      errs.checkOut = "Check-out must be after check-in";
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const valErrors = validate();

    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
    } else {
      alert(`Room ${id} booked successfully!`);
      navigate('/'); // or redirect to bookings page
    }
  };

  return (
    <>
      <Header />

      <div className="container my-5">
        <h2 className="mb-4">Booking for Room {id}</h2>

        <div className="card shadow-sm">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  name="name"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Check-In Date</label>
                <input
                  type="date"
                  name="checkIn"
                  className={`form-control ${errors.checkIn ? 'is-invalid' : ''}`}
                  value={formData.checkIn}
                  onChange={handleChange}
                />
                {errors.checkIn && <div className="invalid-feedback">{errors.checkIn}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Check-Out Date</label>
                <input
                  type="date"
                  name="checkOut"
                  className={`form-control ${errors.checkOut ? 'is-invalid' : ''}`}
                  value={formData.checkOut}
                  onChange={handleChange}
                />
                {errors.checkOut && <div className="invalid-feedback">{errors.checkOut}</div>}
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-success">Confirm Booking</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Roombooking;
