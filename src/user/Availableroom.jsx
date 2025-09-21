import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

const dummyRooms = [
  { id: 1, number: '101', type: 'Deluxe', price: 120, status: 'Available' },
  { id: 2, number: '102', type: 'Standard', price: 90, status: 'Available' },
  { id: 3, number: '103', type: 'Deluxe', price: 120, status: 'Available' },
  { id: 4, number: '104', type: 'Standard', price: 90, status: 'Available' },
  { id: 5, number: '105', type: 'Deluxe', price: 120, status: 'Available' },
  { id: 6, number: '106', type: 'Standard', price: 90, status: 'Available' },
  { id: 7, number: '107', type: 'Deluxe', price: 120, status: 'Available' },
  { id: 8, number: '108', type: 'Standard', price: 90, status: 'Available' },
  { id: 9, number: '109', type: 'Standard', price: 90, status: 'Available' },
  { id: 11, number: '111', type: 'Suite', price: 200, status: 'Occupied' },
];

function Availableroom() {
  const navigate = useNavigate();
  const [rooms] = useState(dummyRooms);

  const availableRooms = rooms.filter(room => room.status === 'Available');

  return (
    <>
      <div className="container my-5">
        <h2 className="mb-4">Book a Room</h2>

        <div className="row">
          {availableRooms.map((room) => (
            <div className="col-md-4" key={room.id}>
              <div className="card mb-4 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Room {room.number} - {room.type}</h5>
                  <p className="card-text">Price: ${room.price}/night</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate(`/user/bookroom/${room.id}`)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </>
  );
}

export default Availableroom;
