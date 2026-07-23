<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition name="fade">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        @click="$emit('update:modelValue', false)"
      />
    </Transition>

    <!-- Modal Container -->
    <Transition name="scale">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
        @click.self="$emit('update:modelValue', false)"
      >
        <div class="relative bg-white rounded-2xl border border-slate-200/80 shadow-2xl w-full max-w-lg overflow-hidden transform transition-all">
          <!-- Header -->
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h3 class="text-base font-bold text-slate-900 tracking-tight">
                {{ isEdit ? 'Edit Asset' : 'Tambah Asset Baru' }}
              </h3>
              <p class="text-xs text-slate-500 mt-0.5">
                {{ isEdit ? 'Perbarui informasi aset yang terdaftar di sistem' : 'Isi formulir di bawah ini untuk menambahkan aset baru' }}
              </p>
            </div>
            <button
              @click="$emit('update:modelValue', false)"
              class="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Body / Form -->
          <form @submit.prevent="handleSubmit" class="p-6 space-y-5">
            <!-- Asset Name -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Asset Name <span class="text-rose-500">*</span>
              </label>
              <input
                v-model="form.assetName"
                type="text"
                placeholder="Contoh: MacBook Pro M3, Printer Epson L3150"
                :class="[
                  'w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2',
                  errors.assetName
                    ? 'border-rose-300 bg-rose-50/30 focus:ring-rose-500/20 focus:border-rose-500'
                    : 'border-slate-200 bg-white focus:ring-slate-900/10 focus:border-slate-900',
                ]"
              />
              <p v-if="errors.assetName" class="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {{ errors.assetName }}
              </p>
            </div>

            <!-- Stock Quantity & Category Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <!-- Stock Quantity -->
              <div>
                <label class="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Stock Quantity <span class="text-rose-500">*</span>
                </label>
                <input
                  v-model.number="form.stockQuantity"
                  type="number"
                  min="0"
                  placeholder="0"
                  :class="[
                    'w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2',
                    errors.stockQuantity
                      ? 'border-rose-300 bg-rose-50/30 focus:ring-rose-500/20 focus:border-rose-500'
                      : 'border-slate-200 bg-white focus:ring-slate-900/10 focus:border-slate-900',
                  ]"
                />
                <p v-if="errors.stockQuantity" class="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                  {{ errors.stockQuantity }}
                </p>
              </div>

              <!-- Category -->
              <div>
                <label class="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Category <span class="text-rose-500">*</span>
                </label>
                <select
                  v-model="form.category"
                  :class="[
                    'w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 bg-white',
                    errors.category
                      ? 'border-rose-300 bg-rose-50/30 focus:ring-rose-500/20 focus:border-rose-500'
                      : 'border-slate-200 focus:ring-slate-900/10 focus:border-slate-900',
                  ]"
                >
                  <option value="" disabled>Pilih Kategori</option>
                  <option value="Consumable">Consumable</option>
                  <option value="NonConsumable">Non-Consumable</option>
                </select>
                <p v-if="errors.category" class="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                  {{ errors.category }}
                </p>
              </div>
            </div>

            <!-- Modal Footer / Actions -->
            <div class="pt-3 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                @click="$emit('update:modelValue', false)"
                class="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                :disabled="submitting"
                class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold shadow-sm transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <svg v-if="submitting" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>{{ submitting ? 'Menyimpan...' : (isEdit ? 'Simpan Perubahan' : 'Tambah Asset') }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Asset, Category } from '../types/asset.types';

interface FormData {
  assetName: string;
  stockQuantity: number | '';
  category: Category | '';
}

const props = defineProps<{
  modelValue: boolean;
  asset?: Asset | null;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  submit: [data: { assetName: string; stockQuantity: number; category: Category }];
}>();

const isEdit = ref(false);
const submitting = ref(false);

const form = ref<FormData>({ assetName: '', stockQuantity: '', category: '' });
const errors = ref<Partial<Record<keyof FormData, string>>>({});

watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      isEdit.value = !!props.asset;
      form.value = props.asset
        ? {
            assetName: props.asset.asset_name,
            stockQuantity: props.asset.stock_quantity,
            category: props.asset.category,
          }
        : { assetName: '', stockQuantity: '', category: '' };
      errors.value = {};
    }
  },
);

function validate(): boolean {
  errors.value = {};
  if (!form.value.assetName || form.value.assetName.trim().length < 3) {
    errors.value.assetName = 'Asset name minimal 3 karakter';
  }
  if (form.value.assetName && form.value.assetName.length > 255) {
    errors.value.assetName = 'Asset name maksimal 255 karakter';
  }
  if (form.value.stockQuantity === '' || form.value.stockQuantity < 0) {
    errors.value.stockQuantity = 'Stock harus >= 0';
  }
  if (!form.value.category) {
    errors.value.category = 'Pilih salah satu kategori';
  }
  return Object.keys(errors.value).length === 0;
}

async function handleSubmit() {
  if (!validate()) return;
  submitting.value = true;
  try {
    emit('submit', {
      assetName: form.value.assetName,
      stockQuantity: form.value.stockQuantity as number,
      category: form.value.category as Category,
    });
  } finally {
    submitting.value = false;
  }
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.scale-enter-active,
.scale-leave-active {
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
.scale-enter-from,
.scale-leave-to {
  opacity: 0;
  transform: scale(0.96);
}
</style>
