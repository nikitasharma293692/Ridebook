import { Container, Row, Col, Card } from "react-bootstrap";
import LoginForm from "../../components/header/loginForm";

function Dashboardpage() {
  return (
  <div className="main-bg">
  <div className="main-container">

    <div className="row h-100">

      
      <div className="col-lg-7 col-md-12 left-section p-5">
        <p className="welcome-text fw-bold">WELCOME TO CABHUB</p>

        <h1 className="main-heading">
          A cab-booking dashboard <br />
          built for rider flow.
        </h1>

        <p className="sub-text">
          Riders book trips, nearby drivers get notified, accepted rides start instantly,
          and completed trips flow into payment and booking history.
        </p>

        <div className="row mt-4 g-4">

          <div className="col-md-6">
            <div className="custom-card float-soft">
              <p className="small-title fw-bold">LIVE FLOW</p>
              <h5>User books ride</h5>
              <p>Request goes out to nearby available drivers automatically.</p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="custom-card small-box">
              <h6>Admin</h6>
              <p className="mb-n1">admin@cabhub.com</p>
              <p>admin123</p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="custom-card float-soft">
              <p className="small-title fw-bold">DRIVER ACTIONS</p>
              <h5>Accept or reject</h5>
              <p>Accepted rides move into started and completed states.</p>
            </div>
          </div>

          <div className="col-md-6 ">
            <div className="custom-card small-box margin-top">
              <h6>Driver</h6>
              <p className="mb-n1">driver@cabhub.com</p>
              <p>driver123</p>
            </div>

            <div className="custom-card small-box mt-3">
              <h6>User</h6>
              <p className="mb-n1">user@cabhub.com</p>
              <p>user123</p>
            </div>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE (empty for now) */}
      <div className="col-lg-5 d-none d-lg-block padding-class bg">
        <LoginForm/>
      </div>

    </div>
  </div>
</div>
  );
}

export default Dashboardpage;