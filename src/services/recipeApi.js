export const searchRecipes = async (query) => {

  try {

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );

    const data = await response.json();

    return data.meals || [];

  } catch (error) {

    console.error("Search error:", error);
    return [];

  }

};


export const getRecipeDetails = async (id) => {

  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );

  const data = await response.json();

  return data.meals[0];

};


export const getFavorites = () => {

  const data = localStorage.getItem("favorites");

  return data ? JSON.parse(data) : [];

};


export const saveFavorite = (recipe) => {

  const favorites = getFavorites();

  const exists = favorites.find(
    (item) => item.idMeal === recipe.idMeal
  );

  if (!exists) {

    favorites.push(recipe);

    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );

  }

};


export const removeFavorite = (id) => {

  const favorites = getFavorites().filter(
    (item) => item.idMeal !== id
  );

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );

};