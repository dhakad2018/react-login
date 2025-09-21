import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Admindashboard() {
    const navigate = useNavigate();
    return (
        <>
            <Header />

            <div className="container my-5">
                <h2 className="mb-4">Admin Dashboard</h2>

                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="card text-white bg-primary shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">Total Bookings</h5>  {/* Changed */}
                                <p className="card-text display-6">1,204</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card text-white bg-success shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">Rooms Available</h5> {/* Changed */}
                                <p className="card-text display-6">87</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card text-white bg-warning shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">Pending Requests</h5> {/* Changed */}
                                <p className="card-text display-6">32</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Recent Activity Table */}

                <div className="card mt-5 shadow-sm">
                    <div className="card-header d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">Master Rooms</h5>
                     <button
                        className="btn btn-sm btn-success"
                        onClick={() => navigate('/admin/masterroom')} 
                    >
                        + Create Room
                    </button>
                    </div>
                    <div className="card-body">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Room Name</th>
                                    <th>Type</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>1</td>
                                    <td>Room 101</td>
                                    <td>Deluxe</td>
                                    <td><span className="badge bg-success">Available</span></td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Room 102</td>
                                    <td>Standard</td>
                                    <td><span className="badge bg-danger">Occupied</span></td>
                                </tr>
                                <tr>
                                    <td>3</td>
                                    <td>Room 103</td>
                                    <td>Suite</td>
                                    <td><span className="badge bg-warning text-dark">Maintenance</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>

            <Footer />
        </>
    );
}

export default Admindashboard;
