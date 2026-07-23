<template>
  <header class="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <!-- Brand & Product Info -->
      <div class="flex items-center gap-3">
        <div class="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 text-white shadow-sm ring-1 ring-slate-900/10">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h1 class="text-base font-bold text-slate-900 tracking-tight leading-none">AssetHQ</h1>
            <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200/60">
              v1.0
            </span>
          </div>
          <p class="text-xs text-slate-500 font-normal mt-0.5">Enterprise Asset Management System</p>
        </div>
      </div>

      <!-- Right System Info & Actions -->
      <div class="flex items-center gap-4">
        <!-- DB Live Status -->
        <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-xs text-emerald-700 font-medium">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          PostgreSQL Connected
        </div>

        <!-- User Profile Avatar -->
        <div class="flex items-center gap-3 pl-2 border-l border-slate-200">
          <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 text-white flex items-center justify-center text-xs font-semibold ring-2 ring-slate-100 shadow-sm">
            AR
          </div>
          <div class="hidden md:block text-left">
            <div class="text-xs font-semibold text-slate-800 leading-tight">Atiqur Rozi</div>
            <div class="text-[10px] text-slate-400">System Admin</div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
