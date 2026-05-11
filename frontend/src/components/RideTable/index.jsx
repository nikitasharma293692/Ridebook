const RideTable = ({ rides }) => {
 
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Nearby Drivers</th>
          <th>Fare</th>
          <th>Status</th>
          <th>Payment</th>
        </tr>
      </thead>
      <tbody>
     
        {rides?.map((ride) => (
          <tr key={ride._id}>
            <td>{ride.userName}</td>
            <td>₹{ride.fare}</td>
            <td><span className={`badge ${ride.status}`}>{ride.status}</span></td>
            <td>{ride.payment}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default RideTable;