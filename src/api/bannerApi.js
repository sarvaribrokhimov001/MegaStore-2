import { API_URL } from "./baseUrl";

export const getBanners = async () => {
  const res = await fetch(`${API_URL}/banners`);

  if (!res.ok) {
    throw new Error("Bannerlarni olishda xatolik mavjud !");
  }
  return res.json();
}