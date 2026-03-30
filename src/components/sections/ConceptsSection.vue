<script setup lang="ts">
import { useIntersectionAnimation } from "../../composables/useIntersectionAnimations";
import FeatureCard from "../ui/FeatureCard.vue";
import { Zap, Box, Type, Layers, Gauge, Puzzle } from "@lucide/vue";

const { isVisible } = useIntersectionAnimation();

const features = [
  {
    icon: Zap,
    title: "Reatividade",
    description:
      "Reactive data binding que mantém a UI sincronizada com estado automaticamente. Sistema reativo com ref(), reactive() e computed().",
    highlight: true,
  },
  {
    icon: Box,
    title: "Composition API",
    description:
      "Organização de lógica por funcionalidade com composables reutilizáveis. Melhor escalabilidade e manutenção de código complexo.",
  },
  {
    icon: Type,
    title: "TypeScript",
    description:
      "Type safety total com interfaces tipadas, props validadas em tempo de compilação. Melhor experiência de desenvolvimento e redução de bugs.",
    highlight: true,
  },
  {
    icon: Layers,
    title: "Componentização",
    description:
      "Componentes reutilizáveis e isolados com prop drilling otimizado. Architecture escalável com single-file components (.vue).",
  },
  {
    icon: Gauge,
    title: "Performance",
    description:
      "Otimizações com lazy loading, code splitting, tree-shaking. IntersectionObserver para animations e virtual scrolling.",
    highlight: true,
  },
  {
    icon: Puzzle,
    title: "Ferramentas & Ecosistema",
    description:
      "Vite para dev server ultra-rápido, Vue Router para SPA, Pinia para state management, Tailwind CSS para styling.",
  },
];
</script>

<template>
  <section
    id="conceitos"
    class="relative py-20 sm:py-32 bg-linear-to-b from-slate-50 to-white overflow-hidden"
  >
    <!-- Background Elements -->
    <div
      class="absolute top-0 right-1/4 w-96 h-96 bg-emerald-100/20 rounded-full filter blur-3xl"
    />
    <div
      class="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-100/20 rounded-full filter blur-3xl"
    />

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-16">
        <h2
          class="text-4xl sm:text-5xl font-black text-slate-900 mb-4"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          Conceitos Principais
        </h2>
        <p
          class="text-lg text-slate-600 max-w-2xl mx-auto"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          Fundamentos e boas práticas que guiam desenvolvimento de aplicações
          Vue robustas e escaláveis.
        </p>
      </div>

      <!-- Features Grid -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        :class="{ 'animate-stagger': isVisible }"
      >
        <FeatureCard
          v-for="(feature, idx) in features"
          :key="idx"
          :icon="feature.icon"
          :title="feature.title"
          :description="feature.description"
          :highlight="feature.highlight"
          class="animate-fadeInUp"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeInUp {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

.animate-stagger .animate-fadeInUp {
  animation-fill-mode: both;
}
</style>
