import axios, { type AxiosResponse } from 'axios';
import type { Asset, CreateAssetDto, UpdateAssetDto } from '../types/asset.types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const assetApi = {
  getAll(): Promise<Asset[]> {
    return api.get('/api/v1/assets').then((r: AxiosResponse<Asset[]>) => r.data);
  },

  getById(id: string): Promise<Asset> {
    return api.get(`/api/v1/assets/${id}`).then((r: AxiosResponse<Asset>) => r.data);
  },

  create(dto: CreateAssetDto): Promise<Asset> {
    return api.post('/api/v1/assets', dto).then((r: AxiosResponse<Asset>) => r.data);
  },

  update(id: string, dto: UpdateAssetDto): Promise<Asset> {
    return api.put(`/api/v1/assets/${id}`, dto).then((r: AxiosResponse<Asset>) => r.data);
  },

  remove(id: string): Promise<void> {
    return api.delete(`/api/v1/assets/${id}`).then((r: AxiosResponse<void>) => r.data);
  },
};
