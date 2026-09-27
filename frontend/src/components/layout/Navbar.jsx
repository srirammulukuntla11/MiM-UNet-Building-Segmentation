 // Navbar component
import {
    FaBell,
    FaUserCircle
} from "react-icons/fa";

export default function Navbar() {

    return (

        <header className="navbar">

            <div>

                <h2>MiM-UNet AI Dashboard</h2>

            </div>

            <div className="navbar-right">

                <button>

                    <FaBell />

                </button>

                <div className="profile">

                    <FaUserCircle />

                    <span>Sriram</span>

                </div>

            </div>

        </header>

    );

}