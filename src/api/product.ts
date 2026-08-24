import axios from 'axios';
import { type Product } from '../types/product';

const BASE_URL = import.meta.env.VITE_API_URL;
const API_URL = `${BASE_URL}/products`;

export const getProducts = async (): Promise<Product[]> => {
  const res = await axios.get(API_URL);
  return res.data || [];
};

export const addProduct = async (code: string): Promise<Product> => {
  const res = await axios.post(API_URL, { code });
  return res.data;
};

export const deleteProduct = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
