<template>
  <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden transition-all">
    <!-- Desktop Table View (md & larger) -->
    <div class="hidden md:block overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            <th class="py-3.5 px-5 w-12 text-center">#</th>
            <th class="py-3.5 px-5">Asset ID</th>
            <th class="py-3.5 px-5">Asset Name</th>
            <th class="py-3.5 px-5">Stock Quantity</th>
            <th class="py-3.5 px-5">Category</th>
            <th class="py-3.5 px-5">Created At</th>
            <th class="py-3.5 px-5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 text-sm text-slate-700 font-normal">
          <!-- Loading State Desktop -->
          <tr v-if="loading">
            <td colspan="7" class="py-16 text-center">
              <div class="inline-flex flex-col items-center gap-3">
                <div class="w-8 h-8 rounded-full border-2 border-slate-900 border-t-transparent animate-spin"></div>
                <span class="text-xs font-medium text-slate-500">Memuat data aset...</span>
              </div>
            </td>
          </tr>

          <!-- Empty State Desktop -->
          <tr v-else-if="assets.length === 0">
            <td colspan="7" class="py-16 text-center">
              <div class="inline-flex flex-col items-center gap-2 max-w-sm mx-auto">
                <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-1">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <h3 class="text-sm font-semibold text-slate-900">Belum Ada Aset</h3>
                <p class="text-xs text-slate-500">Data aset tidak ditemukan atau belum ditambahkan.</p>
              </div>
            </td>
          </tr>

          <!-- Rows Desktop -->
          <tr
            v-for="(asset, index) in assets"
            :key="asset.asset_id"
            class="hover:bg-slate-50/80 transition-colors group"
          >
            <td class="py-4 px-5 text-center text-xs font-medium text-slate-400">
              {{ index + 1 }}
            </td>
            <td class="py-4 px-5 font-mono text-xs text-slate-500">
              <span class="px-2 py-1 rounded bg-slate-100 border border-slate-200/60 font-medium">
                {{ asset.asset_id.slice(0, 8) }}
              </span>
            </td>
            <td class="py-4 px-5 font-semibold text-slate-900">
              {{ asset.asset_name }}
            </td>
            <td class="py-4 px-5">
              <div class="flex items-center gap-2">
                <span class="font-bold text-slate-800 text-sm">
                  {{ asset.stock_quantity }}
                </span>
                <span
                  v-if="asset.stock_quantity === 0"
                  class="px-1.5 py-0.5 text-[10px] font-semibold bg-rose-50 text-rose-600 rounded border border-rose-200/60"
                >
                  Out of Stock
                </span>
                <span
                  v-else-if="asset.stock_quantity <= 5"
                  class="px-1.5 py-0.5 text-[10px] font-semibold bg-amber-50 text-amber-600 rounded border border-amber-200/60"
                >
                  Low Stock
                </span>
              </div>
            </td>
            <td class="py-4 px-5">
              <AppBadge :category="asset.category" />
            </td>
            <td class="py-4 px-5 text-xs text-slate-500">
              {{ formatDate(asset.created_at) }}
            </td>
            <td class="py-4 px-5 text-right">
              <div class="inline-flex items-center justify-end gap-2">
                <button
                  @click="$emit('edit', asset)"
                  class="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50/90 hover:bg-indigo-100 border border-indigo-200/80 rounded-lg transition-all active:scale-95 shadow-2xs"
                  title="Edit Asset"
                >
                  <svg class="w-3.5 h-3.5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <span>Edit</span>
                </button>
                <button
                  @click="$emit('delete', asset)"
                  class="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50/90 hover:bg-rose-100 border border-rose-200/80 rounded-lg transition-all active:scale-95 shadow-2xs"
                  title="Hapus Asset"
                >
                  <svg class="w-3.5 h-3.5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span>Hapus</span>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mobile Card View (smaller than md) -->
    <div class="block md:hidden p-4 space-y-3">
      <!-- Loading State Mobile -->
      <div v-if="loading" class="py-12 text-center">
        <div class="inline-flex flex-col items-center gap-3">
          <div class="w-8 h-8 rounded-full border-2 border-slate-900 border-t-transparent animate-spin"></div>
          <span class="text-xs font-medium text-slate-500">Memuat data aset...</span>
        </div>
      </div>

      <!-- Empty State Mobile -->
      <div v-else-if="assets.length === 0" class="py-12 text-center">
        <div class="inline-flex flex-col items-center gap-2">
          <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-1">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 class="text-sm font-semibold text-slate-900">Belum Ada Aset</h3>
          <p class="text-xs text-slate-500">Data aset tidak ditemukan atau belum ditambahkan.</p>
        </div>
      </div>

      <!-- Asset Card Items Mobile -->
      <div
        v-else
        v-for="asset in assets"
        :key="'mobile-' + asset.asset_id"
        class="bg-slate-50/60 border border-slate-200/80 rounded-xl p-4 space-y-3"
      >
        <!-- Header: Name & Badge -->
        <div class="flex items-start justify-between gap-2">
          <div>
            <h4 class="text-sm font-bold text-slate-900 leading-snug">{{ asset.asset_name }}</h4>
            <span class="inline-block font-mono text-[11px] text-slate-400 mt-0.5">
              ID: {{ asset.asset_id.slice(0, 8) }}
            </span>
          </div>
          <AppBadge :category="asset.category" />
        </div>

        <!-- Details Grid -->
        <div class="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-slate-200/60">
          <div>
            <span class="text-slate-400 block text-[10px] font-semibold uppercase">Stok Unit</span>
            <div class="flex items-center gap-1.5 mt-0.5">
              <span class="font-bold text-slate-900 text-sm">{{ asset.stock_quantity }}</span>
              <span
                v-if="asset.stock_quantity === 0"
                class="px-1.5 py-0.2 text-[9px] font-semibold bg-rose-50 text-rose-600 rounded border border-rose-200/60"
              >
                Out of Stock
              </span>
              <span
                v-else-if="asset.stock_quantity <= 5"
                class="px-1.5 py-0.2 text-[9px] font-semibold bg-amber-50 text-amber-600 rounded border border-amber-200/60"
              >
                Low
              </span>
            </div>
          </div>

          <div>
            <span class="text-slate-400 block text-[10px] font-semibold uppercase">Dibuat</span>
            <span class="text-slate-600 font-medium mt-0.5 block">{{ formatDate(asset.created_at) }}</span>
          </div>
        </div>

        <!-- Mobile Actions -->
        <div class="flex items-center gap-2 pt-2 border-t border-slate-200/60">
          <button
            @click="$emit('edit', asset)"
            class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/80 rounded-lg transition-all active:scale-95"
          >
            <svg class="w-3.5 h-3.5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>Edit</span>
          </button>
          <button
            @click="$emit('delete', asset)"
            class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 rounded-lg transition-all active:scale-95"
          >
            <svg class="w-3.5 h-3.5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Hapus</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Asset } from '../types/asset.types';
import AppBadge from './AppBadge.vue';

defineProps<{
  assets: Asset[];
  loading: boolean;
}>();

defineEmits<{
  edit: [asset: Asset];
  delete: [asset: Asset];
}>();

function formatDate(iso: string): string {
  if (!iso) return '-';
  const d = new Date(iso);
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
</script>
