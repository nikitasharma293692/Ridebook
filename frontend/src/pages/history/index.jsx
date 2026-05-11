import Header from "../../components/header";

function History() {
  return (
    <>
      <div className="d-flex flex-wrap fare-page">
        <div className="col-12 col-md-4 col-lg-3">
          <Header />
        </div>

        <div className="col-12 col-md-8 col-lg-9 p-3 p-lg-4 history-bg">
          <div className="container-fluid">
            {/* Top Heading */}
            <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
              <div>
                <p className="history-label mb-1">HISTORY</p>
                <h2 className="history-title mb-2">
                  Booking history and trip performance
                </h2>
                <p className="history-subtitle mb-0">
                  Follow ride trends, trip outcomes, and fleet performance
                  across the booking lifecycle.
                </p>
              </div>

            </div>

            <div className="row g-4">
              {/* Left Card */}
              <div className="col-12 col-xl-7">
                <div className="history-card p-3 p-lg-4 h-100">
                  <h4 className="section-title mb-4">Weekly booking volume</h4>

                  <div className="chart-wrap d-flex justify-content-between  mb-4">
                    {[
                      { day: "Mon", height: "55%" },
                      { day: "Tue", height: "70%" },
                      { day: "Wed", height: "62%" },
                      { day: "Thu", height: "80%" },
                      { day: "Fri", height: "74%" },
                      { day: "Sat", height: "58%" },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="chart-item d-flex flex-column align-items-center"
                      >
                        <div className="bar-bg">
                          <div
                            className="bar-fill"
                            style={{ height: item.height }}
                          ></div>
                        </div>
                        <span className="day-text mt-2">{item.day}</span>
                      </div>
                    ))}
                  </div>

                  {/* Ride Items */}
                  <div className="ride-box1 d-flex justify-content-between flex-wrap gap-2">
                    <div>
                      <h6 className="ride-id mb-1">RID-503</h6>
                      <p className="ride-route mb-0">
                        Whitefield Forum to Manyata Tech Park
                      </p>
                    </div>
                    <div className="text-end">
                      <p className="ride-status mb-1">Rejected</p>
                      <p className="ride-status mb-0">Cancelled</p>
                    </div>
                  </div>

                  <div className="ride-box1 d-flex justify-content-between flex-wrap gap-2 mt-3">
                    <div>
                      <h6 className="ride-id mb-1">RID-504</h6>
                      <p className="ride-route mb-0">
                        Jayanagar 4th Block to Banashankari
                      </p>
                    </div>
                    <div className="text-end">
                      <p className="ride-status mb-1">Completed</p>
                      <p className="ride-status mb-0">Paid</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Card */}
              <div className="col-12 col-xl-5">
                <div className="history-card p-3 p-lg-4 h-100">
                  <h4 className="section-title mb-4">History KPIs</h4>

                  <div className="kpi-box d-flex justify-content-between">
                    <span>Completed rides</span>
                    <strong>1</strong>
                  </div>

                  <div className="kpi-box d-flex justify-content-between">
                    <span>Driver utilization</span>
                    <strong>13%</strong>
                  </div>

                  <div className="kpi-box d-flex justify-content-between">
                    <span>Rejected rides</span>
                    <strong>1</strong>
                  </div>

                  <div className="kpi-box d-flex justify-content-between">
                    <span>Payments completed</span>
                    <strong>1</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default History;