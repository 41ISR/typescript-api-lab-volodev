import { Outlet, Link } from 'react-router-dom';
import './Layout.css';

const Layout = () => {
    return (
        <div className="layout">
            <header className="header">
                <nav className="nav">
                    <Link to="/" className="logo">
                        <h1>Pokémon App</h1>
                    </Link>
                    <ul className="nav-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/pokemon">Pokémon List</Link></li>
                    </ul>
                </nav>
            </header>
            <main className="main-content">
                <Outlet />
            </main>
            <footer className="footer">
                <p>&copy; 2024 Pokémon App. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;