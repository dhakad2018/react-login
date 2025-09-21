import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Availableroom from './Availableroom';

function Userdashboard() {
    return (
        <>
            <Header />
            <div className="container my-5">
                <h2 className="mb-4">User Dashboard</h2>
                <Availableroom/>
            </div>

            <Footer />
        </>
    );
}

export default Userdashboard;
