import { useState } from "react";
import SearchBar from "../components/SearchBar";
import RecipeGrid from "../components/RecipeGrid";
import { searchRecipes } from "../services/recipeApi";

function Home() {

  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (value = query) => {

    if (!value.trim()) return;

    setLoading(true);

    const results = await searchRecipes(value);

    setRecipes(results);

    setLoading(false);

  };

  return (

    <div>

      {/* HERO */}

      <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white min-h-[50vh] flex flex-col justify-center items-center text-center">

        <h2 className="text-5xl font-bold mb-4">
          Discover Delicious Recipes
        </h2>

        <p className="text-lg mb-8">
          Search thousands of recipes from around the world
        </p>

        <SearchBar
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
          onSearch={handleSearch}
        />

        {/* CATEGORY BUTTONS */}

        <div className="mt-8 flex gap-4 flex-wrap justify-center">

          <button
            onClick={() => handleSearch("pizza")}
            className="bg-white text-gray-800 px-5 py-2 rounded-full shadow-md hover:scale-105 hover:bg-orange-100 transition"
          >
            🍕 Italian
          </button>

          <button
            onClick={() => handleSearch("noodles")}
            className="bg-white text-gray-800 px-5 py-2 rounded-full shadow-md hover:scale-105 hover:bg-orange-100 transition"
          >
            🍜 Asian
          </button>

          <button
            onClick={() => handleSearch("burger")}
            className="bg-white text-gray-800 px-5 py-2 rounded-full shadow-md hover:scale-105 hover:bg-orange-100 transition"
          >
            🍔 Fast Food
          </button>

          <button
            onClick={() => handleSearch("salad")}
            className="bg-white text-gray-800 px-5 py-2 rounded-full shadow-md hover:scale-105 hover:bg-orange-100 transition"
          >
            🥗 Healthy
          </button>

          <button
            onClick={() => handleSearch("cake")}
            className="bg-white text-gray-800 px-5 py-2 rounded-full shadow-md hover:scale-105 hover:bg-orange-100 transition"
          >
            🍰 Dessert
          </button>

        </div>

      </div>
    
      {/* RESULTS */}

      <div className="bg-gray-100 py-16">

       <h2 className="text-3xl font-bold text-center mb-10">
  {recipes.length === 0 ? "Search Recipes" : "Popular Recipes"}
</h2>

        {loading ? (
          <p className="text-center text-xl">Loading recipes...</p>
        ) : (
          <RecipeGrid
  recipes={recipes}
  emptyMessage={{
    title: "🔍 Start searching for recipes",
    subtitle: "Your delicious results will appear here"
  }}
/>
        )}

      </div>

    </div>

  );
}

export default Home;