import {
  useState,
} from "react";

import SearchBar from "../components/SearchBar";

import RecipeList from "../components/RecipeList";

import {
  searchRecipes,
} from "../services/recipeApi";

function Home() {
  const [
    searchTerm,
    setSearchTerm,
  ] = useState("");

  const [
    recipes,
    setRecipes,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");

  const handleSearch =
    async () => {
      if (
        !searchTerm.trim()
      )
        return;

      try {
        setLoading(true);

        setError("");

        const data =
          await searchRecipes(
            searchTerm
          );

        setRecipes(
          data || []
        );
      } catch (
        error
      ) {
        setError(
          "Failed to load recipes"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="container">
      <h1>
        Recipe Finder
      </h1>

      <SearchBar
        searchTerm={
          searchTerm
        }
        setSearchTerm={
          setSearchTerm
        }
        onSearch={
          handleSearch
        }
      />

      {loading && (
        <h2>
          Loading...
        </h2>
      )}

      {error && (
        <h2>
          {error}
        </h2>
      )}

      {!loading &&
        recipes.length >
          0 && (
          <RecipeList
            recipes={
              recipes
            }
          />
        )}

      {!loading &&
        recipes.length ===
          0 && (
          <p>
            Search for
            recipes...
          </p>
        )}
    </div>
  );
}

export default Home;