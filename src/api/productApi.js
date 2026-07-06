import { API_URL } from "./baseUrl";

export const getProducts = async () => {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error("Products yuklanmadi");
  }
  return response.json();
}