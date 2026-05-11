import { useState } from 'react';

const RideForm = () => {
  const [formData, setFormData] = useState({
    name: '', pickup: '', dropoff: '', fare: '', payment: ''});

  const handleSubmit = (e) => {
    e.preventDefault();
   
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3">
      <h4>Book a Ride</h4>
      <input type="text" placeholder="User name" onChange={(e) => setFormData({...formData, name: e.target.value})} />
      <input type="text" placeholder="Pickup" className="mt-2" />
      
      <button className="btn btn-primary mt-3">Create Ride Request</button>
    </form>
  );
};

export default RideForm;