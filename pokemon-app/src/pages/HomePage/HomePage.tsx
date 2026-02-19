import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
    return (
        <div className="home-page">
            <section className="hero">
                <h1 className="hero-title">Welcome to Pokémon App</h1>
                <p className="hero-subtitle">
                    Explore the world of Pokémon! Browse through all Pokémon,
                    view their details, and learn more about your favorite characters.
                </p>
                <Link to="/pokemon" className="cta-button">
                    Start Exploring
                </Link>
            </section>
            
            <section className="features">
                <h2 className="features-title">Features</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <h3>Browse Pokémon</h3>
                        <p>View all Pokémon with pagination and loading states</p>
                    </div>
                    <div className="feature-card">
                        <h3>Detailed Info</h3>
                        <p>See detailed information about each Pokémon including stats and abilities</p>
                    </div>
                    <div className="feature-card">
                        <h3>Error Handling</h3>
                        <p>Proper error messages for failed API requests</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;