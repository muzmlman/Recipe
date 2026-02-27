import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="home-hero">
        <div className="home-content">
          <h1>Recipe Explorer</h1>
          <p className="home-subtitle">
            Discover, save, and explore delicious recipes from around the world
          </p>
          <div className="home-buttons">
            <Button
              variant="primary"
              onClick={() => navigate('/login')}
              className="home-btn"
            >
              Login
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/register')}
              className="home-btn"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </div>

      <div className="home-features">
        <h2>Why Recipe Explorer?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"></div>
            <h3>Browse Recipes</h3>
            <p>Explore thousands of recipes from various cuisines</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"></div>
            <h3>Save Favorites</h3>
            <p>Like and save your favorite recipes for quick access</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"></div>
            <h3>Detailed Instructions</h3>
            <p>Step-by-step guides with ingredients and cooking times</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"></div>
            <h3>Global Cuisine</h3>
            <p>Discover dishes from different culinary traditions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
