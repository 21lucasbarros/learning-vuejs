<script setup lang="ts">
interface Props {
  name: string;
  role: string;
  content: string;
  image?: string;
}

withDefaults(defineProps<Props>(), {
  image:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
});
</script>

<template>
  <div
    class="group p-8 rounded-2xl bg-linear-to-br from-white to-slate-50 border border-slate-200 transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
  >
    <div class="text-4xl text-emerald-200 mb-4 font-serif leading-none">"</div>

    <p class="text-slate-700 leading-relaxed mb-6 italic">{{ content }}</p>

    <div class="flex items-center gap-4 pt-6 border-t border-slate-200">
      <img
        :src="image"
        :alt="name"
        class="w-12 h-12 rounded-full object-cover"
      />
      <div>
        <p class="font-semibold text-slate-900">{{ name }}</p>
        <p class="text-sm text-slate-600">{{ role }}</p>
      </div>
    </div>
  </div>
</template>
