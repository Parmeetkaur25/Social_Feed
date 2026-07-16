import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar"

import "../styles/layout.css"

function Layout() {
    return (
        <>
        <Navbar />

        <div className="layout-container">
            <Outlet />
        </div>
        </>
    )
}

export default Layout