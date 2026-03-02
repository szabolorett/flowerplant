import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
    return (
        <header className="header">
            <nav>
                <h1 className="main-header">Flower Plant</h1>
                <Link to="/">Home</Link>
                <Link to="/MyPlants">My Plants</Link>
                <Link to="/About">About</Link>
            </nav>
        </header>
    )
}