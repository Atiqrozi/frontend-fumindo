export type Category = 'Consumable' | 'NonConsumable';

export interface Asset {
  asset_id: string;
  asset_name: string;
  stock_quantity: number;
  category: Category;
  created_at: string;
  updated_at: string;
}

export interface CreateAssetDto {
  assetName: string;
  stockQuantity: number;
  category: Category;
}

export interface UpdateAssetDto {
  assetName?: string;
  stockQuantity?: number;
  category?: Category;
}

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'Consumable', label: 'Consumable' },
  { value: 'NonConsumable', label: 'Non-Consumable' },
];
