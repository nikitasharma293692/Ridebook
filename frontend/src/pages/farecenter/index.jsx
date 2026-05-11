import Header from "../../components/header";

function Farecenter() {
  return (
    <>
      <div className="d-flex flex-wrap fare-page">
        {/* Sidebar */}
        <div className="col-12 col-md-4 col-lg-3">
          <Header />
        </div>

        {/* Main Content */}
        <div className="col-12 col-md-8 col-lg-9 p-3 p-lg-4">
          <div className="container-fluid">
            <div className="row g-4">
              {/* Left Card */}
              <div className="col-12 col-xl-7">
                <div className="bg-white rounded-4 shadow-sm p-4 h-100">
                  <p className="text-warning fw-bold small mb-2 letter-space">
                    FARE ENGINE
                  </p>

                  <h4 className=" main-title mb-3">
                    Transparent ride fare calculation
                  </h4>

                  <p className="fs-6 mb-4 sub-text">
                    This screen explains how every booking quote is generated
                    before the user confirms a ride.
                  </p>

                  <div className="row g-3">
                    <div className="col-12 col-sm-6">
                      <div className="border rounded-4 p-2 fare-box">
                        <p className="text-muted mb-1">Base fare</p>
                        <h3>₹80</h3>
                      </div>
                    </div>

                    <div className="col-12 col-sm-6">
                      <div className="border rounded-4 p-2 fare-box">
                        <p className="text-muted mb-1">Per kilometer</p>
                        <h3>₹18</h3>
                      </div>
                    </div>

                    <div className="col-12 col-sm-6">
                      <div className="border rounded-4 p-2 fare-box">
                        <p className="text-muted mb-1">Per minute</p>
                        <h3>₹3</h3>
                      </div>
                    </div>

                    <div className="col-12 col-sm-6">
                      <div className="border rounded-4 p-2 fare-box">
                        <p className="text-muted mb-1">Surge multiplier</p>
                        <h3>1.25x</h3>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="border rounded-4 p-3 formula-box">
                        <p className="mb-0">
                          Fare = Base Fare + (Distance × Per Km) + (ETA × Per
                          Minute), then surge pricing is applied.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Card */}
              <div className="col-12 col-xl-5">
                <div className="bg-white rounded-4 shadow-sm p-4 h-100">
                  <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                    <h5 className="mb-0">Fare snapshot</h5>
                  </div>

                  <div className="d-grid gap-3">
                    <div className="border rounded-4 p-3 d-flex justify-content-between align-items-center">
                      <span>10 km sample fare</span>
                      <strong>₹408</strong>
                    </div>

                    <div className="border rounded-4 p-3 d-flex justify-content-between align-items-center">
                      <span>Average ride fare</span>
                      <strong>₹442</strong>
                    </div>

                    <div className="border rounded-4 p-3 d-flex justify-content-between align-items-center">
                      <span>Highest ride fare</span>
                      <strong>₹962</strong>
                    </div>

                    <div className="border rounded-4 p-3 d-flex justify-content-between align-items-center">
                      <span>Accepted trip value</span>
                      <strong>₹254</strong>
                    </div>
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

export default Farecenter;
