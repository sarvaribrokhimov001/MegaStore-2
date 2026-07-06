import { API_URL } from "./baseUrl";

export const getCategories = async () => {
  const response = await fetch(`${API_URL}/categories`);

  if (!response.ok) {
    throw new Error("Categories yuklanmadi");
  }
  return response.json();
}