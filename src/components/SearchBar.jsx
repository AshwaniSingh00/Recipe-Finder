import { FaSearch } from "react-icons/fa";
import { useState } from "react";

function SearchBar({ value, onChange, onSearch }) {

  const [suggestions, setSuggestions] = useState([]);

  const handleChange = async (e) => {

  const text = e.target.value;

  onChange(e);

  if (!text.trim()) {
    setSuggestions([]);
    return;
  }

  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${text}`
  );

  const data = await response.json();

  if (data.meals) {
    setSuggestions(data.meals.slice(0,5));
  } else {
    setSuggestions([]);
  }

};

  const handleSelect = (meal) => {

  const selectedMeal = meal.strMeal;

  onChange({ target: { value: selectedMeal } });

  setSuggestions([]);

  onSearch(selectedMeal); 

};
  return (

    <div className="flex flex-col items-center mt-8 relative">

      <div className="flex items-center bg-white shadow-lg rounded-full px-2 py-2 w-[420px]">

        <input
          type="text"
          placeholder="Search recipes..."
          value={value}
          onChange={handleChange}
          className="flex-1 px-4 py-2 outline-none text-gray-700 bg-transparent"
        />

        <button
          onClick={onSearch}
          className="bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 hover:scale-110 transition"
        >
          <FaSearch />
        </button>

      </div>

      {value.trim() !== "" && suggestions.length > 0 && (

  <div className="absolute top-full mt-1 w-[420px] bg-white shadow-xl rounded-xl overflow-hidden z-10">

    {suggestions.map((meal) => (

      <div
        key={meal.idMeal}
        onClick={() => handleSelect(meal)}
        className="px-4 py-3 hover:bg-gray-100 cursor-pointer flex items-center gap-3 border-b last:border-none"
      >

        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-8 h-8 rounded-full"
        />

        <span className="text-gray-800 font-medium">
          {meal.strMeal}
        </span>

      </div>

    ))}

  </div>

)}

    </div>

  );
}

export default SearchBar;