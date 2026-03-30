<script setup lang="ts">
import type { Component } from "vue";

interface Props {
  icon?: Component;
  title: string;
  description: string;
  highlight?: boolean;
}

withDefaults(defineProps<Props>(), {
  highlight: false,
});
</script>

<template>
  <div
    :class="[
      'group relative p-8 rounded-2xl transition-all duration-500',
      'hover:shadow-2xl hover:-translate-y-1',
      {
        'bg-linear-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200':
          highlight,
        'bg-white/80 backdrop-blur-sm border border-slate-200 hover:bg-white':
          !highlight,
      },
    ]"
  >
    <div
      v-if="highlight"
      class="absolute inset-0 rounded-2xl bg-linear-to-br from-emerald-200/0 via-emerald-200/0 to-emerald-200/0 opacity-0 group-hover:opacity-40 transition-opacity duration-500"
    />

    <div class="relative z-10">
      <div
        v-if="icon"
        class="mb-4 inline-flex p-3 rounded-xl transition-all duration-300"
        :class="[
          highlight
            ? 'bg-emerald-100 text-emerald-600'
            : 'bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-600',
        ]"
      >
        <component :is="icon" class="w-6 h-6" />
      </div>

      <h3
        class="mb-2 text-xl font-semibold text-slate-900 transition-colors duration-300"
        :class="highlight ? '' : 'group-hover:text-emerald-600'"
      >
        {{ title }}
      </h3>

      <p class="text-slate-600 leading-relaxed">
        {{ description }}
      </p>
    </div>
  </div>
</template>
