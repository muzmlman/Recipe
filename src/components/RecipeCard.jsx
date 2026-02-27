import './Card.css';
import Button from './Button';

export default function RecipeCard({ recipe, isLiked, onLike, onViewDetails }) {
  return (
    <div className="recipe-card">
      <div className="recipe-card-image">
        <img src={recipe.image} alt={recipe.name} />
        <button
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          onClick={() => onLike(recipe.id)}
          title={isLiked ? 'Unlike' : 'Like'}
        >
          ♥
        </button>
      </div>
      <div className="recipe-card-content">
        <h3 className="recipe-card-title">{recipe.name}</h3>
        <p className="recipe-card-description">
          {recipe.cuisine} • {recipe.difficulty}
        </p>
        <div className="recipe-card-meta">
          <span>{recipe.prepTimeMinutes}min</span>
          <span>{recipe.servings} servings</span>
        </div>
        <Button
          variant="primary"
          onClick={() => onViewDetails(recipe.id)}
          className="view-details-btn"
        >
          View Details
        </Button>
      </div>
    </div>
  );
}
