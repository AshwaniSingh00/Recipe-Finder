import { useEffect, useState } from "react";
import { getFavorites } from "../services/recipeApi";
import RecipeCard from "../components/RecipeCard";

function Favorites() {

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {

    const data = getFavorites();
    setFavorites(data);

  }, []);

  const handleRemove = (id) => {

    setFavorites(
      favorites.filter((item) => item.idMeal !== id)
    );

  };

  return (

    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-8 text-center">
        My Favorite Recipes
      </h1>

      {favorites.length === 0 ? (

        <p className="text-center text-gray-500 text-lg">
          ❤️ No favorite recipes yet
        </p>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {favorites.map((recipe) => (

            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
              showRemove={true}
              onRemove={handleRemove}
            />

          ))}

        </div>

      )}

    </div>

  );

}

export default Favorites;