import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// api call to get all recipes
export const fetchRecipes = createAsyncThunk("recipes/fetchRecipes", async () => {
  const response = await axios.get("https://dummyjson.com/recipes");
  return response.data.recipes;
});

const recipeSlice = createSlice({
  name: "recipes",
  initialState: {
    recipes: [],
    loading: false,
    error: "",
  },
  reducers: {
    addRecipe: (state, action) => {
      // new recipe shows at the top
      state.recipes.unshift(action.payload);
    },
    deleteRecipe: (state, action) => {
      state.recipes = state.recipes.filter((item) => item.id !== action.payload);
    },
    updateRecipe: (state, action) => {
      state.recipes = state.recipes.map((item) =>
        item.id === action.payload.id ? { ...item, ...action.payload } : item
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.loading = false;
        state.recipes = action.payload;
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addRecipe, deleteRecipe, updateRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;
