import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleLike } from '../store/slices/recipesSlice';
import { recipeAPI } from '../services/api';
import RecipeCard from '../components/RecipeCard';
import Input from '../components/Input';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector(state => state.user);
  const { likedRecipes } = useSelector(state => state.recipes);
  
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    
    fetchRecipes();
  }, [isLoggedIn, navigate]);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await recipeAPI.getAllRecipes(30, 0);
      setRecipes(data.recipes || []);
      setFilteredRecipes(data.recipes || []);
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Failed to load recipes. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    
    if (!term) {
      setFilteredRecipes(recipes);
    } else {
      const filtered = recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(term) ||
        recipe.cuisine.toLowerCase().includes(term)
      );
      setFilteredRecipes(filtered);
    }
  };

  const handleLike = (recipeId) => {
    dispatch(toggleLike(recipeId));
  };

  const handleViewDetails = (recipeId) => {
    navigate(`/recipe/${recipeId}`);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Discover Recipes</h1>
        <p>Explore delicious recipes from around the world</p>
      </div>

      <div className="dashboard-search">
        <Input
          type="text"
          placeholder="Search recipes by name or cuisine..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">
          <p>Loading recipes...</p>
          <div className="spinner"></div>
        </div>
      ) : filteredRecipes.length === 0 ? (
        <div className="empty-state">
          <p>No recipes found</p>
          {searchTerm && (
            <button onClick={() => { setSearchTerm(''); setFilteredRecipes(recipes); }}>
              Clear search
            </button>
          )}
        </div>
      ) : (
        <div className="recipes-grid">
          {filteredRecipes.map(recipe => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isLiked={likedRecipes.includes(recipe.id)}
              onLike={handleLike}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      )}
    </div>
  );
}
