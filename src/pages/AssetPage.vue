<template>
  <div class="min-h-screen bg-slate-50/60 font-sans text-slate-900 selection:bg-slate-900 selection:text-white">
    <AppHeader />

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <!-- Top Title & Quick Actions -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold tracking-tight text-slate-900">Asset Inventory</h2>
          <p class="text-xs text-slate-500 mt-0.5">Kelola dan pantau seluruh data aset perusahaan secara terpusat</p>
        </div>
        <button
          @click="openCreate"
          class="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-sm hover:shadow transition-all active:scale-[0.98]"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          <span>Tambah Asset</span>
        </button>
      </div>

      <!-- KPI / Metric Cards Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- Metric 1: Total Asset -->
        <div class="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <div class="text-xs font-medium text-slate-500">Total Aset</div>
            <div class="text-2xl font-bold text-slate-900 mt-1">{{ totalAssets }}</div>
          </div>
          <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
        </div>

        <!-- Metric 2: Total Stock -->
        <div class="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <div class="text-xs font-medium text-slate-500">Total Unit Stok</div>
            <div class="text-2xl font-bold text-slate-900 mt-1">{{ totalStock }}</div>
          </div>
          <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"
                d="M7 7h10M7 12h10m-5 5h5M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
            </svg>
          </div>
        </div>

        <!-- Metric 3: Consumable -->
        <div class="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <div class="text-xs font-medium text-slate-500">Consumable</div>
            <div class="text-2xl font-bold text-amber-600 mt-1">{{ consumableCount }}</div>
          </div>
          <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        </div>

        <!-- Metric 4: Non-Consumable -->
        <div class="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <div class="text-xs font-medium text-slate-500">Non-Consumable</div>
            <div class="text-2xl font-bold text-indigo-600 mt-1">{{ nonConsumableCount }}</div>
          </div>
          <div class="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"
                d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Controls: Filter & Search Bar -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm">
        <!-- Search Input -->
        <div class="relative flex-1 max-w-md">
          <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari nama aset..."
            class="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
          />
        </div>

        <!-- Filter Category Tabs -->
        <div class="flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl">
          <button
            v-for="tab in filterTabs"
            :key="tab.id"
            @click="selectedCategory = tab.id"
            :class="[
              'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
              selectedCategory === tab.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-700',
            ]"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <!-- Error Banner -->
      <div
        v-if="assetStore.error"
        class="flex items-center gap-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-2xl p-4"
      >
        <svg class="w-4 h-4 text-rose-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span class="flex-1">{{ assetStore.error }}</span>
        <button @click="assetStore.fetchAll()" class="font-semibold underline hover:text-rose-900">
          Coba Lagi
        </button>
      </div>

      <!-- Table Component -->
      <AssetTable
        :assets="filteredAssets"
        :loading="assetStore.loading"
        @edit="openEdit"
        @delete="openDeleteConfirm"
      />
    </main>

    <!-- Modals -->
    <AssetModal
      v-model="showModal"
      :asset="selectedAsset"
      @submit="handleModalSubmit"
    />

    <ConfirmDialog
      v-model="showDeleteDialog"
      :asset-name="assetToDelete?.asset_name ?? ''"
      :loading="deleting"
      @confirm="handleDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useToast } from 'vue-toastification';
import { useAssetStore } from '../stores/asset.store';
import type { Asset, Category } from '../types/asset.types';
import AppHeader from '../components/AppHeader.vue';
import AssetTable from '../components/AssetTable.vue';
import AssetModal from '../components/AssetModal.vue';
import ConfirmDialog from '../components/ConfirmDialog.vue';

const toast = useToast();
const assetStore = useAssetStore();

const showModal = ref(false);
const selectedAsset = ref<Asset | null>(null);

const showDeleteDialog = ref(false);
const assetToDelete = ref<Asset | null>(null);
const deleting = ref(false);

const searchQuery = ref('');
const selectedCategory = ref<'all' | Category>('all');

const filterTabs = [
  { id: 'all', label: 'Semua' },
  { id: 'Consumable', label: 'Consumable' },
  { id: 'NonConsumable', label: 'Non-Consumable' },
] as const;

onMounted(() => {
  assetStore.fetchAll();
});

// Analytics Metrics
const totalAssets = computed(() => assetStore.assets.length);
const totalStock = computed(() => assetStore.assets.reduce((sum, a) => sum + (a.stock_quantity || 0), 0));
const consumableCount = computed(() => assetStore.assets.filter((a) => a.category === 'Consumable').length);
const nonConsumableCount = computed(() => assetStore.assets.filter((a) => a.category === 'NonConsumable').length);

// Filtered List
const filteredAssets = computed(() => {
  return assetStore.assets.filter((asset) => {
    const matchesSearch = asset.asset_name.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCategory = selectedCategory.value === 'all' || asset.category === selectedCategory.value;
    return matchesSearch && matchesCategory;
  });
});

function openCreate() {
  selectedAsset.value = null;
  showModal.value = true;
}

function openEdit(asset: Asset) {
  selectedAsset.value = asset;
  showModal.value = true;
}

function openDeleteConfirm(asset: Asset) {
  assetToDelete.value = asset;
  showDeleteDialog.value = true;
}

async function handleModalSubmit(data: {
  assetName: string;
  stockQuantity: number;
  category: Category;
}) {
  try {
    if (selectedAsset.value) {
      await assetStore.updateAsset(selectedAsset.value.asset_id, data);
      toast.success('Asset berhasil diperbarui');
    } else {
      await assetStore.createAsset(data);
      toast.success('Asset berhasil ditambahkan');
    }
    showModal.value = false;
  } catch (err: any) {
    const msg = err?.response?.data?.message || 'Terjadi kesalahan saat menyimpan aset';
    toast.error(msg);
  }
}

async function handleDelete() {
  if (!assetToDelete.value) return;
  deleting.value = true;
  try {
    await assetStore.deleteAsset(assetToDelete.value.asset_id);
    toast.success('Asset berhasil dihapus');
    showDeleteDialog.value = false;
    assetToDelete.value = null;
  } catch (err: any) {
    const msg = err?.response?.data?.message || 'Gagal menghapus aset';
    toast.error(msg);
  } finally {
    deleting.value = false;
  }
}
</script>
