import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleLike } from '../store/slices/recipesSlice';
import { recipeAPI } from '../services/api';
import Button from '../components/Button';
import './RecipeDetail.css';

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { likedRecipes } = useSelector(state => state.recipes);
  
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const isLiked = likedRecipes.includes(parseInt(id));

  useEffect(() => {
    fetchRecipeDetails();
  }, [id]);

  const fetchRecipeDetails = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await recipeAPI.getRecipeById(id);
      setRecipe(data);
    } catch (err) {
      console.error('Error fetching recipe:', err);
      setError('Failed to load recipe details. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = () => {
    dispatch(toggleLike(parseInt(id)));
  };

  if (loading) {
    return (
      <div className="recipe-detail-loading">
        <p>Loading recipe details...</p>
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="recipe-detail-error">
        <h2>Recipe not found</h2>
        <p>{error || 'Unable to load this recipe'}</p>
        <Button variant="primary" onClick={() => navigate('/dashboard')}>
          Back to Recipes
        </Button>
      </div>
    );
  }

  return (
    <div className="recipe-detail">
      <Button 
        variant="secondary" 
        onClick={() => navigate('/dashboard')}
        className="back-button"
      >
        ← Back to Recipes
      </Button>

      <div className="recipe-detail-header">
        <div className="recipe-detail-image">
          <img src={recipe.image} alt={recipe.name} />
          <button
            className={`detail-like-btn ${isLiked ? 'liked' : ''}`}
            onClick={handleLike}
            title={isLiked ? 'Unlike' : 'Like'}
          >
            ♥  
          </button>
        </div>

        <div className="recipe-detail-info">
          <h1>{recipe.name}</h1>
          <div className="recipe-meta">
            <span className="badge">{recipe.cuisine}</span>
            <span className="badge">{recipe.difficulty}</span>
          </div>

          <div className="recipe-stats">
            <div className="stat">
              <span className="stat-label">Prep Time</span>
              <span className="stat-value">{recipe.prepTimeMinutes} min</span>
            </div>
            <div className="stat">
              <span className="stat-label">Cook Time</span>
              <span className="stat-value">{recipe.cookTimeMinutes} min</span>
            </div>
            <div className="stat">
              <span className="stat-label">Servings</span>
              <span className="stat-value">{recipe.servings}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Calories</span>
              <span className="stat-value">{recipe.caloriesPerServing}</span>
            </div>
          </div>

          <div className="recipe-rating">
            <span className="rating-label">Likes</span>
            <span className="rating-value">{likedRecipes.includes(parseInt(id)) ? 'Liked' : 'Not liked'}</span>
          </div>
        </div>
      </div>

      <div className="recipe-sections">
        <div className="recipe-section">
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {recipe.ingredients && recipe.ingredients.map((ingredient, idx) => (
              <li key={idx} className="ingredient-item">
                <span className="ingredient-checkbox"></span>
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        <div className="recipe-section">
          <h2>Instructions</h2>
          <ol className="instructions-list">
            {recipe.instructions && recipe.instructions.map((instruction, idx) => (
              <li key={idx} className="instruction-item">
                {instruction}
              </li>
            ))}
          </ol>
        </div>

        {recipe.tags && recipe.tags.length > 0 && (
          <div className="recipe-section">
            <h2>Tags</h2>
            <div className="tags-list">
              {recipe.tags.map((tag, idx) => (
                <span key={idx} className="tag">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="recipe-section action-buttons">
        <Button
          variant={isLiked ? 'primary' : 'outline'}
          onClick={handleLike}
          className="like-button"
        >
          {isLiked ? 'Liked' : 'Like this Recipe'}
        </Button>
        <Button
          variant="secondary"
          onClick={() => navigate('/dashboard')}
          className="back-button-footer"
        >
          Browse More Recipes
        </Button>
      </div>
    </div>
  );
}
