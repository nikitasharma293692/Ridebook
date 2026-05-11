import Header from "../../components/header";

function Overview() {
  return (
    <>
      <div className="d-flex flex-wrap fare-page">
        {/* Sidebar */}
        <div className="col-12 col-md-4 col-lg-3">
          <Header />
        </div>

        {/* Main Content */}
        <div className="col-12 col-md-8 col-lg-9 p-3 p-lg-4">
          <div className="container-fluid overview-page">
            {/* Top Button */}
           

            {/* Heading */}
            <p className="small-title">DISPATCH HUB</p>
            <h4 className="main-title">
              Ride-booking dashboard with live motion
            </h4>
            <p className="sub-title">
              A polished control room for booking rides, managing drivers,
              tracking accepted trips, and understanding fares at a glance.
            </p>

            {/* Cards */}
            <div className="row g-3 my-4">
              <div className="col-md-6 col-lg-3">
                <div className="info-card">
                  <h6>TOTAL BOOKINGS</h6>
                  <h2>5</h2>
                  <p className="fs">Live ride requests are updating automatically</p>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="info-card">
                  <h6>DRIVERS AVAILABLE</h6>
                  <h2>1</h2>
                  <p className="fs">4 drivers in the fleet</p>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="info-card">
                  <h6>REQUESTED NEARBY</h6>
                  <h2>1</h2>
                  <p className="fs">1 rides already accepted</p>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="info-card">
                  <h6>FARE VOLUME</h6>
                  <h2>₹2,212</h2>
                  <p className="fs">Includes current surge pricing</p>
                </div>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="bottom-box row g-4 align-items-center pb-5">
              {/* Left Text */}
              <div className="col-lg-7">
                <p className="small-title">SMART DISPATCH</p>
                <h1 className="bottom-title">
                  Move riders through the city with a dashboard built for speed.
                </h1>

                <p className="sub-title">
                  Users book rides, nearby drivers get the request first, and
                  accepted trips move cleanly into started and completed rides.
                </p>

                <div className="d-flex flex-wrap gap-2 mt-4">
                  <button className="action-btn">
                    Ride Accepted / Rejected
                  </button>
                  <button className="action-btn">
                    Ride Start / Complete
                  </button>
                  <button className="action-btn">
                    Booking History
                  </button>
                </div>
              </div>

              {/* Right Box */}
              <div className="col-lg-5">
                <div className="map-box d-flex justify-content-center align-items-center">
                  <span className="dot dot1">P</span>
                  <span className="ride-box">Ride</span>
                  <span className="dot dot2">D</span>
                </div>
              </div>
            </div>
          </div>
          {/* Live Activity Feed */}
<div className="live-feed mt-4">
  <h2 className="feed-title">Live Activity Feed</h2>

  {[1, 2, 3, 4, 5, 6].map((item) => (
    <div className="feed-item d-flex align-items-start gap-3" key={item}>
      <span className="feed-dot"></span>

      <div>
        <h5 className="feed-text">
          RID-502 is waiting on nearby driver responses
        </h5>
        <p className="feed-time">Live now</p>
      </div>
    </div>
  ))}
</div>
        </div>
      </div>
    </>
  );
}

export default Overview;