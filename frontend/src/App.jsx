import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/header";
import Home from "./pages/home";
import FareCenter from "./pages/farecenter";
import Overview from "./pages/overview";

// import AdminDashboard from "./pages/home/AdminDashboard";
// import DriverDashboard from "./Pages/home/DriverDashboard";
// import UserDashboard from "./Pages/home/UserDashboard";

import LoginForm from "./components/header/loginForm";
import History from "./pages/history";
import Dashboardpage from "./pages/dashboard";
import RideDesk from "./pages/RideDesk";
import Driver from "./pages/driver";
import Bookings from "./pages/booking";
import SidebarContainer from "./components/signout/signout";
import Drivers from "./pages/driver";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboardpage />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/" element={<SidebarContainer />} />
        <Route
          path="/home"
          element={
            <>
            
              <Header /> <Home />
            </>
          }
        />
        <Route path="/ride-desk" element={<RideDesk />} />
        <Route
          path="/fare-center"
          element={
            <>
              
              <Header /> <FareCenter />
            </>
          }
        />
        <Route
          path="/overview"
          element={
            <>
              
              <Header /> <Overview />
            </>
          }
        />
        <Route
          path="/history"
          element={
            <>
              
              <Header /> <History />
            </>
          }
        />
        <Route
          path="/bookings"
          element={
            <>
              
              <Header /> <Bookings />
            </>
          }
        />
        <Route
          path="/drivers"
          element={
            <>

              <Header /> <Drivers />
            </>
          }
        />
        {/* <Route
          path="/admin-dashboard"
          element={
            <>
              {" "}
              <Header /> <AdminDashboard />{" "}
            </>
          }
        />{" "} */}
        {/* <Route
          path="/driver-dashboard"
          element={
            <>
              {" "}
              <Header /> <DriverDashboard />{" "}
            </>
          }
        />
        <Route
          path="/user-dashboard"
          element={
            <>
              {" "}
              <Header /> <UserDashboard />{" "}
            </>
          }
        /> */}
      </Routes>
    </BrowserRouter>
  );
}
export default App;
