import { Link, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import React from "react";
// import Profile from "./components/Profile";
const Profile = React.lazy(() => import("./components/Profile"))
import Reff from "./components/Reff";
import Refff from "./components/Refff";
import { Suspense } from "react";
// import Dashboard from "./components/Dashboard";
const Dashboard = React.lazy(() => import("./components/Dashboard"))

function App() {
    return (
        <>

            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/profile' element={<Profile />} />
                <Route path='/dashboard' element={<Dashboard />} />
            </Routes>
            <div>
                <Link to="/dashboard">Dashboard</Link> <br />
                <Link to="/profile">Profile</Link><br />
                <Link to="/">Home</Link>

                <Reff />
                <Refff />

            </div>
        </>
    )
}
export default App;