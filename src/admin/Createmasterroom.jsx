import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Createmasterroom() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        roomNumber: '',
        roomType: '',
        roomStatus: '',
        roomPrice: '',
        description: '',
    });
    const [errors, setErrors] = useState({});
    // Handle input change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Validate form before submit
    const validateForm = () => {
        let formErrors = {};
        if (!formData.roomNumber.trim()) formErrors.roomNumber = 'Room number is required';
        if (!formData.roomType) formErrors.roomType = 'Room type is required';
        if (!formData.roomStatus) formErrors.roomStatus = 'Room status is required';
        if (!formData.roomPrice || formData.roomPrice <= 0) formErrors.roomPrice = 'Valid room price is required';
        return formErrors;
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validateForm();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            setErrors({});
            console.log('Form Submitted:', formData); // Replace with API call
            alert('Room created successfully!');
            navigate('/admin/dashboard'); // Redirect after submission
        }
    };

    return (
        <>
            <Header />

            <div className="container my-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="mb-0">Create Master Room</h2>
                    <button className="btn btn-outline-secondary" onClick={() => navigate('/admin/dashboard')}>
                        ← Back
                    </button>
                </div>

                <div className="card shadow-sm">
                    <div className="card-body">
                        <form onSubmit={handleSubmit} noValidate>
                            <div className="mb-3">
                                <label htmlFor="roomNumber" className="form-label">Room Number</label>
                                <input
                                    type="text"
                                    className={`form-control ${errors.roomNumber ? 'is-invalid' : ''}`}
                                    id="roomNumber"
                                    name="roomNumber"
                                    value={formData.roomNumber}
                                    onChange={handleChange}
                                    placeholder="Enter room number"
                                    required
                                />
                                {errors.roomNumber && <div className="invalid-feedback">{errors.roomNumber}</div>}
                            </div>

                            <div className="mb-3">
                                <label htmlFor="roomType" className="form-label">Room Type</label>
                                <select
                                    className={`form-select ${errors.roomType ? 'is-invalid' : ''}`}
                                    id="roomType"
                                    name="roomType"
                                    value={formData.roomType}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select room type</option>
                                    <option value="Deluxe">Deluxe</option>
                                    <option value="Standard">Standard</option>
                                    <option value="Suite">Suite</option>
                                </select>
                                {errors.roomType && <div className="invalid-feedback">{errors.roomType}</div>}
                            </div>

                            <div className="mb-3">
                                <label htmlFor="roomStatus" className="form-label">Room Status</label>
                                <select
                                    className={`form-select ${errors.roomStatus ? 'is-invalid' : ''}`}
                                    id="roomStatus"
                                    name="roomStatus"
                                    value={formData.roomStatus}
                                    onChange={handleChange}
                                    required>
                                    <option value="">Select status</option>
                                    <option value="Available">Available</option>
                                    {/* <option value="Occupied">Occupied</option> */}
                                    <option value="Maintenance">Maintenance</option>
                                </select>
                                {errors.roomStatus && <div className="invalid-feedback">{errors.roomStatus}</div>}
                            </div>

                            <div className="mb-3">
                                <label htmlFor="roomPrice" className="form-label">Price (per night)</label>
                                <input
                                    type="number"
                                    className={`form-control ${errors.roomPrice ? 'is-invalid' : ''}`}
                                    id="roomPrice"
                                    name="roomPrice"
                                    value={formData.roomPrice}
                                    onChange={handleChange}
                                    placeholder="Enter price"
                                    required
                                />
                                {errors.roomPrice && <div className="invalid-feedback">{errors.roomPrice}</div>}
                            </div>

                            <div className="mb-3">
                                <label htmlFor="description" className="form-label">Description</label>
                                <textarea
                                    className="form-control"
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    placeholder="Optional room details"
                                ></textarea>
                            </div>

                            <div className="d-grid">
                                <button type="submit" className="btn btn-primary">Create Room</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Createmasterroom;



// import React from 'react';
// import { useNavigate } from 'react-router-dom'; // <-- Add this
// import Header from '../components/Header';
// import Footer from '../components/Footer';

// function Createmasterroom() {
//     const navigate = useNavigate(); // <-- Hook for navigation

//     return (
//         <>
//             <Header />

//             <div className="container my-5">
//                 <div className="d-flex justify-content-between align-items-center mb-4">
//                     <h2 className="mb-0">Create Master Room</h2>
//                     <button className="btn btn-outline-secondary" onClick={() => navigate('/admin/dashboard')}>
//                         ← Back
//                     </button>
//                 </div>

//                 <div className="card shadow-sm">
//                     <div className="card-body">
//                         <form>
//                             <div className="mb-3">
//                                 <label htmlFor="roomNumber" className="form-label">Room Number</label>
//                                 <input
//                                     type="text"
//                                     className="form-control"
//                                     id="roomNumber"
//                                     name="roomNumber"
//                                     placeholder="Enter room number"
//                                     required
//                                 />
//                             </div>

//                             <div className="mb-3">
//                                 <label htmlFor="roomType" className="form-label">Room Type</label>
//                                 <select className="form-select" id="roomType" name="roomType" required>
//                                     <option value="">Select room type</option>
//                                     <option value="Deluxe">Deluxe</option>
//                                     <option value="Standard">Standard</option>
//                                     <option value="Suite">Suite</option>
//                                 </select>
//                             </div>

//                             <div className="mb-3">
//                                 <label htmlFor="roomStatus" className="form-label">Room Status</label>
//                                 <select className="form-select" id="roomStatus" name="roomStatus" required>
//                                     <option value="">Select status</option>
//                                     <option value="Available">Available</option>
//                                     <option value="Occupied">Occupied</option>
//                                     <option value="Maintenance">Maintenance</option>
//                                 </select>
//                             </div>

//                             <div className="mb-3">
//                                 <label htmlFor="roomPrice" className="form-label">Price (per night)</label>
//                                 <input
//                                     type="number"
//                                     className="form-control"
//                                     id="roomPrice"
//                                     name="roomPrice"
//                                     placeholder="Enter price"
//                                     required
//                                 />
//                             </div>

//                             <div className="mb-3">
//                                 <label htmlFor="description" className="form-label">Description</label>
//                                 <textarea
//                                     className="form-control"
//                                     id="description"
//                                     name="description"
//                                     rows="3"
//                                     placeholder="Optional room details"
//                                 ></textarea>
//                             </div>

//                             <div className="d-grid">
//                                 <button type="submit" className="btn btn-primary">Create Room</button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>

//             <Footer />
//         </>
//     );
// }

// export default Createmasterroom;
