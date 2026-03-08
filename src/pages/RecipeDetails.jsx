import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getRecipeDetails,
  saveFavorite,
  removeFavorite,
  getFavorites
} from "../services/recipeApi";

function RecipeDetails() {

  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {

    const fetchRecipe = async () => {

      const data = await getRecipeDetails(id);
      setRecipe(data);

      const favorites = getFavorites();

      const exists = favorites.find(
        (item) => item.idMeal === data.idMeal
      );

      setIsFavorite(!!exists);

    };

    fetchRecipe();

  }, [id]);

  if (!recipe) {
    return (
      <p className="text-center mt-10 text-xl">
        Loading recipe...
      </p>
    );
  }

  /* ---------- INGREDIENTS ---------- */

  const ingredients = [];

  for (let i = 1; i <= 20; i++) {

    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {

      ingredients.push(`${measure} ${ingredient}`);

    }

  }

  /* ---------- INSTRUCTIONS ---------- */

  const steps = recipe.strInstructions.split(".");

  /* ---------- FAVORITE TOGGLE ---------- */

  const toggleFavorite = () => {

    if (isFavorite) {

      removeFavorite(recipe.idMeal);

    } else {

      saveFavorite(recipe);

    }

    setIsFavorite(!isFavorite);

  };

  return (

    <div className="max-w-5xl mx-auto p-6">

      {/* IMAGE */}

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-full rounded-xl shadow-lg mb-6"
      />

      {/* TITLE */}

      <h1 className="text-4xl font-bold mb-4">
        {recipe.strMeal}
      </h1>

      {/* SAVE BUTTON */}

      <button
        onClick={toggleFavorite}
        className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition mb-6"
      >
        {isFavorite ? "❤️ Remove from Favorites" : "🤍 Save to Favorites"}
      </button>

      {/* CATEGORY */}

      <p className="text-gray-600 mb-6">
        <span className="font-semibold">Category:</span> {recipe.strCategory}
      </p>

      {/* GRID */}

      <div className="grid md:grid-cols-2 gap-10">

        {/* INGREDIENTS */}

        <div>

          <h2 className="text-2xl font-bold mb-4">
            Ingredients
          </h2>

          <ul className="list-disc pl-6 space-y-2">

            {ingredients.map((item, index) => (

              <li key={index} className="text-gray-700">
                {item}
              </li>

            ))}

          </ul>

        </div>

        {/* INSTRUCTIONS */}

        <div>

          <h2 className="text-2xl font-bold mb-4">
            Instructions
          </h2>

          <div className="space-y-4">

            {steps.map((step, index) => {

              if (!step.trim()) return null;

              return (

                <p key={index} className="text-gray-700">

                  <span className="font-bold text-orange-500">
                    Step {index + 1}:
                  </span>{" "}
                  {step.trim()}

                </p>

              );

            })}

          </div>

        </div>

      </div>

    </div>

  );

}

export default RecipeDetails;