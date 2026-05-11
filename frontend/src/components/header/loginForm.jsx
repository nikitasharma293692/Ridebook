import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess, loginFailure, loginStart } from '../../App/authSlice.js';

const LoginForm = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginStart());

    try {
      const response = await fetch('http://localhost:8000/api/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
  dispatch(loginSuccess({ user: data.user, token: data.token }));
  
  
  if (data.user.role === 'admin') {
    navigate('/overview');
  } else if (data.user.role === 'driver') {
    navigate('/overview');
  } else {
    navigate('/overview');
  }
  
} else {
  dispatch(loginFailure(data.message));
}
    } catch (err) {
     
      console.error("Connection error:", err);
      dispatch(loginFailure("Connection failed. Check your backend server."));
    }
  };

  return (
    <div className="custom-card p-4">
      <h3 className="fw-bold mb-3">Sign in to explore</h3>
      <p>Use one of the demo roles to explore the ride-booking workflow.</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Email</label>
          <input 
            name="email"
            type="email" 
            className="form-control" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})} 
            required 
          />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input 
            name="password"
            type="password" 
            className="form-control" 
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})} 
            required 
          />
        </div>
        <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
          {isLoading ? 'Processing...' : 'Access Dashboard'}
        </button>
        {error && <p className="text-danger mt-2">{error}</p>}
      </form>
    </div>
  );
};

export default LoginForm;