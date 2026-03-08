import { Link } from "react-router-dom";
import { removeFavorite } from "../services/recipeApi";

function RecipeCard({ recipe, showRemove, onRemove }) {

  const handleRemove = (e) => {

    e.preventDefault(); // prevents opening recipe page

    removeFavorite(recipe.idMeal);

    if (onRemove) {
      onRemove(recipe.idMeal);
    }

  };

  return (

    <Link to={`/recipe/${recipe.idMeal}`}>

      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 hover:shadow-xl transition relative">

        {/* REMOVE BUTTON */}

        {showRemove && (
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm hover:bg-red-600"
          >
            Remove
          </button>
        )}

        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-48 object-cover"
        />

        <div className="p-4">

          <h3 className="text-xl font-semibold">
            {recipe.strMeal}
          </h3>

          <p className="text-gray-500">
            {recipe.strCategory}
          </p>

        </div>

      </div>

    </Link>

  );

}

export default RecipeCard;