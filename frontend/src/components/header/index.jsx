import Nav from "react-bootstrap/Nav";
import { NavLink } from "react-router-dom";


function Header() {
  return (
    <>
    <Nav defaultActiveKey="/home" className="flex-column col-12 col-md-4 col-lg-3 ps-4 pt-5 position-fixed top-0 sidebar-bg">
      <div className="cabhub-classes">
        <h4 className="fw-bold">CabHub</h4>
        <p className="">URBAN RIDE CONTROL</p>
      </div>
      <div className="aarav-class ps-4 mt-0 me-5 mb-2 ms-0 bg-white ">
        <p className="pt-1 m-0">SIGNED IN AS</p>
        <h5 className="m-0">Aarav Mehta</h5>
        <p>Admin</p>
      </div>
      <div className="">
      <Nav.Link as={NavLink}  to="/overview" className="menu-item text-muted mt-2 me-5 mb-0 ms-0">Overview</Nav.Link>
      <Nav.Link  as={NavLink} to="/bookings" className="menu-item text-muted mt-2 me-5 mb-0 ms-0">Bookings</Nav.Link>
      <Nav.Link as={NavLink} to="/drivers" className="menu-item text-muted mt-2 me-5 mb-0 ms-0">Drivers</Nav.Link>
      <Nav.Link as={NavLink} to="/ride-desk" className="menu-item text-muted mt-2 me-5 mb-0 ms-0">Ride Desk</Nav.Link>
      <Nav.Link as={NavLink} to="/fare-center"  className="menu-item text-muted mt-2 me-5 mb-0 ms-0">Fare Center</Nav.Link>
      <Nav.Link as={NavLink} to="/history"  className="menu-item text-muted mt-2 me-5 mb-0 ms-0">History</Nav.Link>
      </div>
    </Nav>
   
    </>
  );
}

export default Header;
