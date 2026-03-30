<script setup lang="ts">
import { computed } from "vue";
import { useScrollAnimation } from "../../composables/useScrollAnimation";
import Button from "../ui/Button.vue";
import { ArrowRight, Code2 } from "@lucide/vue";

const { scrollY } = useScrollAnimation();
const parallaxOffset = computed(() => scrollY.value * 0.5);
</script>

<template>
  <section
    id="hero"
    class="relative min-h-screen w-full overflow-hidden bg-linear-to-b from-emerald-600 via-emerald-550 to-emerald-600 flex items-center justify-center pt-20 pb-20"
  >
    <div class="absolute inset-0 opacity-10">
      <svg
        class="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="white"
              stroke-width="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>

    <div
      class="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full filter blur-3xl animate-pulse"
      :style="{ transform: `translateY(${parallaxOffset * 0.3}px)` }"
    />
    <div
      class="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full filter blur-3xl animate-pulse"
      :style="{ transform: `translateY(${parallaxOffset * -0.2}px)` }"
      style="animation-delay: 1s"
    />

    <div
      class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
    >
      <div
        class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white border border-white/30 mb-6 animate-fadeInDown"
      >
        <Code2 class="w-4 h-4" />
        <span class="text-sm font-medium">Portfolio de Estudo</span>
      </div>

      <h1
        class="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 animate-fadeInUp"
      >
        Aprendendo <br />
        <span class="relative">
          Vue.js
          <span
            class="absolute -inset-2 rounded-lg bg-white/10 backdrop-blur -z-10"
          ></span>
        </span>
      </h1>

      <p
        class="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed animate-fadeInUp font-light"
      >
        Demonstrando domínio de <strong>Vue 3</strong>,
        <strong>Composition API</strong>, <strong>TypeScript</strong> e boas
        práticas de desenvolvimento web moderna.
      </p>

      <div class="flex flex-wrap justify-center gap-3 mb-12 animate-fadeInUp">
        <div
          v-for="skill in [
            'Vue 3',
            'TypeScript',
            'Composition API',
            'Components',
            'Reatividade',
          ]"
          :key="skill"
          class="px-4 py-2 bg-white/15 backdrop-blur-sm rounded-full text-white text-sm font-medium border border-white/20 hover:bg-white/25 transition-all"
        >
          {{ skill }}
        </div>
      </div>

      <div
        class="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp"
      >
        <Button size="lg" class="group" variant="secondary">
          <span class="flex items-center gap-2 text-emerald-700">
            Explorar Conceitos
            <ArrowRight
              class="w-5 h-5 group-hover:translate-x-1 transition-transform"
            />
          </span>
        </Button>
        <Button
          size="lg"
          variant="outline"
          class="border-white/40 text-white hover:bg-white/10"
        >
          Ver Projeto Completo
        </Button>
      </div>

      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          class="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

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

.animate-fadeInDown {
  animation: fadeInDown 0.6s ease-out;
}

.animate-fadeInUp {
  animation: fadeInUp 0.8s ease-out;
}

.animate-fadeInUp:nth-child(2) {
  animation-delay: 0.1s;
}

.animate-fadeInUp:nth-child(3) {
  animation-delay: 0.2s;
}

.animate-fadeInUp:nth-child(4) {
  animation-delay: 0.3s;
}

.animate-fadeInUp:nth-child(5) {
  animation-delay: 0.4s;
}
</style>
