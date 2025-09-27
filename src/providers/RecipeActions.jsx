export const fetchRecipes = async () => {
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=`
  );
  const data = await response.json();
  return data.meals;
};


// fetch api for search
export const searchRecipes = async(query) => {
  const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
  const data = await response.json();
  return data.meals || [];
}


export const fetchRecipe = async (id) => {
  const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
  const data = await response.json();
  return data.meals ? data.meals[0] : null;
};
