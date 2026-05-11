import { useState, useEffect } from "react";
import Header from "../../components/header";

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/driver");

        if (!response.ok) {
          throw new Error("Failed to fetch driver data");
        }

        const data = await response.json();

        console.log("API Response:", data);

        setDrivers(
          Array.isArray(data) ? data : data.drivers || data.data || []
        );

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDrivers();
  }, []);

  const toggleDriverStatus = async (id, currentStatus) => {
    const newStatus =
      currentStatus === "Available" ? "Offline" : "Available";

    try {
      const response = await fetch(
        `http://localhost:8000/api/driver/${id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ availability: newStatus }),
        }
      );

      if (response.ok) {
        setDrivers((prevDrivers) =>
          prevDrivers.map((driver) =>
            driver._id === id
              ? { ...driver, availability: newStatus }
              : driver
          )
        );
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  if (loading) return <div className="p-4">Loading drivers...</div>;
  if (error) return <div className="p-4 text-danger">Error: {error}</div>;

  return (
      <div className="d-flex flex-wrap fare-page">
      <div className="col-12 col-md-4 col-lg-3">
        <Header />
      </div>

      {/* Main Content */}
       <div className="col-12 col-md-8 col-lg-9 p-3 p-lg-4">
      <div className="driver-box flex-grow-1 p-3">
        <div className="table-responsive scrollbar-width-none">
          <table className="table driver-table align-middle">
            <thead>
              <tr>
                <th>DRIVER ID</th>
                <th>DRIVER</th>
                <th>CAR</th>
                <th>NUMBER PLATE</th>
                <th>ZONE</th>
                <th>AVAILABILITY</th>
                <th>ADMIN ACTION</th>
              </tr>
            </thead>

            <tbody>
              {Array.isArray(drivers) &&
                drivers.map((item) => (
                  <tr key={item._id}>
                    <td className="pe-3">{item._id}</td>
                    <td className="pe-3">{item.name}</td>
                    <td className="pe-3">{item.car}</td>
                    <td className="pe-3">{item.numberPlate}</td>
                    <td className="pe-3">{item.zone}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          item.availability
                            ? item.availability.toLowerCase()
                            : ""
                        }`}
                      >
                        {item.availability || "N/A"}
                      </span>
                    </td>

                    <td>
                      <button
                        className="action-btn"
                        onClick={() =>
                          toggleDriverStatus(
                            item._id,
                            item.availability
                          )
                        }
                      >
                        {item.availability === "Available"
                          ? "Set Offline"
                          : "Set Available"}
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>

          </table>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Drivers;