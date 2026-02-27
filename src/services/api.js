import axios from 'axios';

const API_BASE = 'https://dummyjson.com';

export const recipeAPI = {
  // Get all recipes
  getAllRecipes: async (limit = 30, skip = 0) => {
    try {
      const response = await axios.get(`${API_BASE}/recipes?limit=${limit}&skip=${skip}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching recipes:', error);
      throw error;
    }
  },

  // Get recipe by ID
  getRecipeById: async (id) => {
    try {
      const response = await axios.get(`${API_BASE}/recipes/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching recipe:', error);
      throw error;
    }
  },

  // Search recipes
  searchRecipes: async (query) => {
    try {
      const response = await axios.get(`${API_BASE}/recipes/search?q=${query}`);
      return response.data;
    } catch (error) {
      console.error('Error searching recipes:', error);
      throw error;
    }
  },
};

export const authAPI = {
  // Login
  login: async (email, password) => {
    try {
      // Simulate login with dummyjson auth
      const response = await axios.post(`${API_BASE}/auth/login`, {
        username: email.split('@')[0], // Use email prefix as username
        password: password,
        expiresInMins: 30,
      });
      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },
};
