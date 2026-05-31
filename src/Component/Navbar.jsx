import { Link } from 'react-router-dom';

export const Navbar = () => {
    return (
        <nav className = "navbar">
            <div className = "nav-logo">Civi-X</div>
            <div className = "nav-links">
                <Link to="/">Public Feed</Link>
                <Link to="/submit" style={{ color: '#00d2d3' }}>Write Insight</Link>
                <Link to="/auth" className="nav-btn">Secure Login</Link>
            </div>
        </nav>
    );
};