import { defineStore } from 'pinia';
import { ref } from 'vue';
import { assetApi } from '../api/asset.api';
import type { Asset, CreateAssetDto, UpdateAssetDto } from '../types/asset.types';

export const useAssetStore = defineStore('asset', () => {
  const assets = ref<Asset[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchAll() {
    loading.value = true;
    error.value = null;
    try {
      assets.value = await assetApi.getAll();
    } catch (e: any) {
      error.value = e?.response?.data?.message || 'Failed to fetch assets';
    } finally {
      loading.value = false;
    }
  }

  async function createAsset(dto: CreateAssetDto) {
    const created = await assetApi.create(dto);
    assets.value.unshift(created);
    return created;
  }

  async function updateAsset(id: string, dto: UpdateAssetDto) {
    const updated = await assetApi.update(id, dto);
    const idx = assets.value.findIndex((a) => a.asset_id === id);
    if (idx !== -1) assets.value[idx] = updated;
    return updated;
  }

  async function deleteAsset(id: string) {
    await assetApi.remove(id);
    assets.value = assets.value.filter((a) => a.asset_id !== id);
  }

  return { assets, loading, error, fetchAll, createAsset, updateAsset, deleteAsset };
});
