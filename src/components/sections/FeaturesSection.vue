<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useIntersectionAnimation } from "../../composables/useIntersectionAnimations";
import FeatureCard from "../ui/FeatureCard.vue";
import { Zap, Code2, Package, Cpu, Palette, Gauge } from "@lucide/vue";

const { elementRef, isVisible } = useIntersectionAnimation(0.15);

const features = ref([
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Blazingly fast performance with Vue 3 and optimized rendering. Built for speed.",
    highlight: false,
  },
  {
    icon: Code2,
    title: "TypeScript First",
    description:
      "Full TypeScript support with excellent type inference and developer experience.",
    highlight: false,
  },
  {
    icon: Package,
    title: "Component Library",
    description:
      "Pre-built, reusable components ready to integrate into your projects.",
    highlight: true,
  },
  {
    icon: Cpu,
    title: "Composition API",
    description:
      "Modern, flexible code organization with Composition API patterns and best practices.",
    highlight: false,
  },
  {
    icon: Palette,
    title: "Beautiful Design",
    description:
      "Handcrafted UI with Tailwind CSS and modern design principles throughout.",
    highlight: false,
  },
  {
    icon: Gauge,
    title: "Performance Optimized",
    description:
      "Tree-shaking, code splitting, and optimal bundle size for production deployments.",
    highlight: false,
  },
]);

const staggeredFeatures = computed(() => {
  return features.value.map((feature, index) => ({
    ...feature,
    delay: index * 100,
  }));
});

onMounted(() => {
  if (elementRef.value) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // trigger da animacao
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(elementRef.value);
  }
});
</script>

<template>
  <section id="features" class="py-24 bg-linear-to-b from-white to-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        :class="[
          'text-center mb-20 transition-all duration-700',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
        ]"
      >
        <h2 class="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
          Powerful Features for Modern Development
        </h2>
        <p class="text-xl text-slate-600 max-w-2xl mx-auto">
          Everything you need to build amazing applications with Vue 3,
          TypeScript, and modern web technologies.
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(feature, index) in staggeredFeatures"
          :key="index"
          :class="[
            'transition-all duration-700',
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10',
          ]"
          :style="isVisible ? { transitionDelay: `${feature.delay}ms` } : {}"
        >
          <FeatureCard
            :icon="feature.icon"
            :title="feature.title"
            :description="feature.description"
            :highlight="feature.highlight"
          />
        </div>
      </div>
    </div>
  </section>
</template>
