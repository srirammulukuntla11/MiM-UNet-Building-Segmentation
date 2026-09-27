 // Sidebar component
import { NavLink } from "react-router-dom";

import {
    FaHome,
    FaSatellite,
    FaChartPie,
    FaHistory,
    FaInfoCircle
} from "react-icons/fa";

export default function Sidebar() {

    return (

        <aside className="sidebar">

            <div className="logo">

                🛰️

                <h2>MiM-UNet</h2>

            </div>

            <nav>

                <NavLink to="/">

                    <FaHome />

                    Dashboard

                </NavLink>

                <NavLink to="/predict">

                    <FaSatellite />

                    Predict

                </NavLink>

                <NavLink to="/analytics">

                    <FaChartPie />

                    Analytics

                </NavLink>

                <NavLink to="/history">

                    <FaHistory />

                    History

                </NavLink>

                <NavLink to="/about">

                    <FaInfoCircle />

                    About

                </NavLink>

            </nav>

            <div className="sidebar-footer">

                Version 2.0

            </div>

        </aside>

    );

}