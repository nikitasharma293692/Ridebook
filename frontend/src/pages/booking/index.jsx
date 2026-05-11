import React, { useState, useEffect } from 'react';
import { Card, Table, Form, Badge } from 'react-bootstrap';
import Header from '../../components/header';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');


  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/rides');
        const data = await response.json();
        setBookings(data);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      }
    };
    fetchBookings();
  }, []);

  
  const getStatusColor = (status) => {
    const s = status?.toLowerCase();
    if (s === 'accepted') return 'warning';
    if (s === 'requested') return 'info';
    if (s === 'rejected') return 'danger';
    if (s === 'completed') return 'success';
    return 'secondary';
  };


  const filteredBookings = bookings.filter(b => 
    b.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.pickup?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="d-flex flex-wrap fare-page">
        <div className="col-12 col-md-4 col-lg-3">
          <Header />
        </div>
         
    <Card className="p-4 shadow-sm border-0 col-12 col-md-9 fare-page">
      <div className="mb-4">
        <h3 className="mb-1">Live bookings with realtime trip state</h3>
        <p className="text-muted">Search and review every ride request, accepted trip, and completed journey.</p>
        
        <Form.Control 
          type="text" 
          placeholder="Search rider, route, driver, status" 
          className="mt-3 w-50"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Table hover className="align-middle">
        <thead>
          <tr className="text-muted small">
            <th>BOOKING ID</th>
            <th>USER</th>
            <th>PICKUP</th>
            <th>DROPOFF</th>
            <th>DRIVER</th>
            <th>LIVE STATUS</th>
            <th>PAYMENT</th>
          </tr>
        </thead>
        <tbody>
          {filteredBookings.map((booking) => (
            <tr key={booking._id}>
              <td className="fw-bold">{booking._id?.slice(-6).toUpperCase()}</td>
              <td>{booking.userName}</td>
              <td>{booking.pickup}</td>
              <td>{booking.dropoff}</td>
              <td>{booking.driver || 'Searching...'}</td>
              <td>
                <Badge bg={getStatusColor(booking.status)} className="px-3 py-2">
                  {booking.status || 'Requested'}
                </Badge>
              </td>
              <td>{booking.payment || 'Pending'}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
    </div>
    
  );
};

export default Bookings;