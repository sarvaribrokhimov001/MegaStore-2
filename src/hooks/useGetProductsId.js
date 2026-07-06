import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { API_URL } from "../api/baseUrl";

export const  useGetProductsId = (id) => {
    return useQuery({
        queryKey: ['productsId', id],
        queryFn: async() => {
            const res = await axios.get(`${API_URL}/products/${id}`);
            return res.data
        }
    });
}