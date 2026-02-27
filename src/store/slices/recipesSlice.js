import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  likedRecipes: JSON.parse(localStorage.getItem('likedRecipes')) || [],
};

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    toggleLike: (state, action) => {
      const recipeId = action.payload;
      if (state.likedRecipes.includes(recipeId)) {
        state.likedRecipes = state.likedRecipes.filter(id => id !== recipeId);
      } else {
        state.likedRecipes.push(recipeId);
      }
      localStorage.setItem('likedRecipes', JSON.stringify(state.likedRecipes));
    },
    setLikedRecipes: (state, action) => {
      state.likedRecipes = action.payload;
      localStorage.setItem('likedRecipes', JSON.stringify(action.payload));
    },
  },
});

export const { toggleLike, setLikedRecipes } = recipesSlice.actions;
export default recipesSlice.reducer;
