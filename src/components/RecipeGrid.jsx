import RecipeCard from "./RecipeCard";

function RecipeGrid({ recipes, emptyMessage }) {

  if (!recipes || recipes.length === 0) {

    return (
      <div className="text-center py-16 text-gray-500">

        <p className="text-2xl mb-2">
          {emptyMessage?.title}
        </p>

        <p className="text-lg">
          {emptyMessage?.subtitle}
        </p>

      </div>
    );

  }

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-12 pb-20">

      {recipes.map((recipe) => (
        <RecipeCard key={recipe.idMeal} recipe={recipe} />
      ))}

    </div>

  );
}

export default RecipeGrid;