<script setup lang="ts">
import { computed } from "vue";
import { useScrollAnimation } from "../../composables/useScrollAnimation";
import Button from "../ui/Button.vue";
import { ArrowRight } from "@lucide/vue";

const { scrollY } = useScrollAnimation();

const parallaxOffset = computed(() => scrollY.value * 0.5);
</script>

<template>
  <section
    class="min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-b from-white via-emerald-50/20 to-white pt-20 pb-20"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div class="space-y-8 animate-fadeInUp">
          <div
            class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200"
          >
            <span class="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span class="text-sm font-medium">Welcome to VueStudio</span>
          </div>

          <h1
            class="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight"
          >
            Build Modern Web Experiences with
            <span
              class="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent"
              >Vue 3</span
            >
          </h1>

          <p class="text-xl text-slate-600 leading-relaxed max-w-lg">
            Create stunning, interactive interfaces with TypeScript, Composition
            API, and Tailwind CSS. Experience the future of Vue development.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" class="group">
              <span class="flex items-center gap-2">
                Get Started
                <ArrowRight
                  class="w-5 h-5 group-hover:translate-x-1 transition-transform"
                />
              </span>
            </Button>
            <Button size="lg" variant="outline"> Learn More </Button>
          </div>

          <div class="flex gap-8 pt-8 border-t border-slate-200">
            <div>
              <p class="text-3xl font-bold text-emerald-600">10k+</p>
              <p class="text-sm text-slate-600">Developers using</p>
            </div>
            <div>
              <p class="text-3xl font-bold text-emerald-600">99.9%</p>
              <p class="text-sm text-slate-600">Uptime guarantee</p>
            </div>
            <div>
              <p class="text-3xl font-bold text-emerald-600">24/7</p>
              <p class="text-sm text-slate-600">Support available</p>
            </div>
          </div>
        </div>

        <div
          class="relative h-96 lg:h-125 hidden lg:flex items-center justify-center"
        >
          <div
            class="absolute w-72 h-72 bg-emerald-300/20 rounded-full blur-3xl animate-pulse"
            :style="{ transform: `translateY(${parallaxOffset * 0.3}px)` }"
          />
          <div
            class="absolute w-64 h-64 bg-teal-300/20 rounded-full blur-3xl animate-pulse"
            :style="{ transform: `translateY(${parallaxOffset * -0.2}px)` }"
            style="animation-delay: 0.5s"
          />

          <div
            class="relative z-10 w-full h-64 rounded-2xl bg-linear-to-br from-slate-900/80 to-slate-900/60 backdrop-blur-xl border border-white/10 p-6 shadow-2xl"
            :style="{ transform: `translateY(${parallaxOffset * 0.1}px)` }"
          >
            <div class="space-y-4">
              <div class="flex gap-2">
                <div class="w-3 h-3 rounded-full bg-red-500" />
                <div class="w-3 h-3 rounded-full bg-yellow-500" />
                <div class="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div class="space-y-2 font-mono text-xs text-emerald-300">
                <p>&lt;<span class="text-pink-400">template</span>&gt;</p>
                <p class="ml-4">
                  &lt;<span class="text-pink-400">div</span>
                  <span class="text-blue-400">class</span>=<span
                    class="text-yellow-300"
                    >"hero"</span
                  >&gt;
                </p>
                <p class="ml-8">
                  &lt;<span class="text-pink-400">h1</span>&gt;✨&lt;/<span
                    class="text-pink-400"
                    >h1</span
                  >&gt;
                </p>
                <p class="ml-4">
                  &lt;/<span class="text-pink-400">div</span>&gt;
                </p>
                <p>&lt;/<span class="text-pink-400">template</span>&gt;</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeInUp {
  animation: fadeInUp 0.8s ease-out;
}
</style>
