import React, { useState, useEffect, useCallback } from "react";
import { Table, Form, Button } from "react-bootstrap";
import Header from "../../components/header";


const RideDesk = () => {
  const [rides, setRides] = useState([]);
  const [newRide, setNewRide] = useState({
    userName: "",
    pickup: "",
    dropoff: "",
    fare: "",
  });

  // Fetch rides
  const fetchRides = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:8000/api/rides');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setRides(data);
    } catch (error) {
      console.error('Error fetching rides:', error);
    }
  }, []);

  useEffect(() => {
    fetchRides();
  }, [fetchRides]);

  // Create ride
  const handleCreateRide = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/rides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRide),
      });

      if (response.ok) {
        fetchRides();
        setNewRide({ userName: '', pickup: '', dropoff: '', fare: '' });
      } else {
        console.error('Failed to create ride');
      }
    } catch (error) {
      console.error('Error creating ride:', error);
    }
  };


  return (
    <div className="d-flex flex-wrap fare-page">
      <div className=" col-12 col-md-4 col-lg-3 ">
        <Header />
      </div>    
      <div className="ride-content col-12 col-md-5">
        <h2 className="small-title">Ride Desk</h2>
        <h3 className="main-title">Book rides and respond to requests</h3>
        <h6 className="sub-title">Users book rides, requests go to nearby drivers, and accepted rides can be started and completed from the same desk.</h6>
        <div className="table-card scrollbar-width-none">
          <Table >
            <thead>
              <tr className="sub-text">
                <th>RIDE ID</th>
                <th>USER</th>
                <th>PICKUP</th>
                <th>DROPOFF</th>
                <th>DRIVER</th>
                <th>NEARBY DRIVER</th>
                <th>FARE</th>
                <th >STATUS</th>
                <th >PAYMENT</th>
              </tr>
            </thead>
            <tbody>
              {rides.map((ride, i) => (
                <tr key={i}>
                  <td>{ride.userName}</td>
                  <td>{ride.pickup}</td>
                  <td>{ride.dropoff}</td>
                  <td>₹{ride.fare}</td>
                  <td>
                    <span className={`badge ${ride.status}`}>
                      {ride.status || "pending"}
                    </span>
                  </td>
                  <td>{ride.payment || "UPI"}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>

      {/* Right Form */}
      <div className="ride-form-section col-12 col-md-6 col-lg-3" >
        <div className="form-card">
          <h2 className="main-title"> Book a Ride</h2>

          <Form>
            <Form.Control
              type="text"
              placeholder="User Name"
              className="mb-3 rounded-4 p-2"
              value={newRide.userName}
              onChange={(e) =>
                setNewRide({ ...newRide, userName: e.target.value })
              }
            />

            <Form.Control
              type="text"
              placeholder="Pickup Location"
              className="mb-3 rounded-4 p-2"
              value={newRide.pickup}
              onChange={(e) =>
                setNewRide({ ...newRide, pickup: e.target.value })
              }
            />

            <Form.Control
              type="text"
              placeholder="Dropoff Location"
              className="mb-3 rounded-4 p-2"
              value={newRide.dropoff}
              onChange={(e) =>
                setNewRide({ ...newRide, dropoff: e.target.value })
              }
            />

            <Form.Control
              type="number"
              placeholder="Fare"
              className="mb-3 rounded-4 p-2"
              value={newRide.fare}
              onChange={(e) =>
                setNewRide({ ...newRide, fare: e.target.value })
              }
            />

            <Button className="w-100 rounded-4" onClick={handleCreateRide}>
              Create Ride Request
            </Button>
          </Form>
        </div>
         <div className="col-lg-12 pt-4 bg-white p-4 my-4">
          <div>
            <p className="small-title">MAP INTEGRATION</p>
            <h5 className="main-title">Live route preview</h5>
            <p className="sub-title">A designed map-style preview area is ready for Google Maps or Mapbox wiring later.</p>
            <div className="map-box d-flex justify-content-center align-items-center">
                  <span className="dot dot1">P</span>
                  <span className="ride-box">Ride</span>
                  <span className="dot dot2">D</span>
                </div>
          </div>
                
              </div>
            </div>
          </div>
      

  );
};

export default RideDesk;