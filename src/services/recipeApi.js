const BASE_URL =
  "https://www.themealdb.com/api/json/v1/1";

export const searchRecipes = async (
  searchTerm
) => {
  const response = await fetch(
    `${BASE_URL}/search.php?s=${searchTerm}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch recipes"
    );
  }

  const data = await response.json();

  return data.meals;
};