<script setup lang="ts">
import { ref, computed } from "vue";
import { useIntersectionAnimation } from "../../composables/useIntersectionAnimations";
import { BarChart3, LineChart, TrendingUp } from "@lucide/vue";

const { isVisible } = useIntersectionAnimation(0.2);

const demoMetrics = ref([
  { label: "Performance", value: 98, color: "emerald" },
  { label: "SEO Score", value: 95, color: "teal" },
  { label: "Accessibility", value: 92, color: "cyan" },
]);

const animatedValues = computed(() => {
  return demoMetrics.value.map((metric) => ({
    ...metric,
    animatedValue: isVisible ? metric.value : 0,
  }));
});
</script>

<template>
  <section id="demo" class="py-24 bg-white relative overflow-hidden">
    <div
      class="absolute top-20 left-0 w-96 h-96 bg-linear-to-br from-emerald-200/10 rounded-full blur-3xl"
    />
    <div
      class="absolute bottom-0 right-0 w-96 h-96 bg-linear-to-tl from-teal-200/10 rounded-full blur-3xl"
    />

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div
        :class="[
          'text-center mb-20 transition-all duration-700',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
        ]"
      >
        <h2 class="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
          See It In Action
        </h2>
        <p class="text-xl text-slate-600 max-w-2xl mx-auto">
          Experience the performance and responsiveness of modern Vue 3
          applications.
        </p>
      </div>

      <div class="grid lg:grid-cols-3 gap-8">
        <div
          class="lg:col-span-2 rounded-3xl bg-linear-to-br from-slate-900 to-slate-800 p-8 shadow-2xl"
          :class="[
            'transition-all duration-700',
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95',
          ]"
        >
          <div class="flex items-center justify-between mb-8">
            <h3 class="text-2xl font-bold text-white">Dashboard Preview</h3>
            <div class="flex gap-2">
              <button
                class="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors"
              >
                <BarChart3 class="w-5 h-5 text-emerald-400" />
              </button>
              <button
                class="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors"
              >
                <LineChart class="w-5 h-5 text-emerald-400" />
              </button>
            </div>
          </div>

          <div
            class="h-64 rounded-xl bg-slate-700/50 p-6 border border-slate-600/50 flex items-end justify-around mb-6"
          >
            <div
              v-for="(bar, idx) in [65, 45, 75, 55, 85, 60]"
              :key="idx"
              class="w-10 rounded-t-lg bg-linear-to-t from-emerald-500 to-teal-400 transition-all duration-1000"
              :style="{
                height: isVisible ? `${bar}%` : '10%',
                transitionDelay: `${idx * 50}ms`,
              }"
            />
          </div>

          <div class="grid grid-cols-3 gap-4">
            <div
              class="p-4 rounded-lg bg-slate-700/30 border border-slate-600/30"
            >
              <p class="text-slate-400 text-sm mb-2">Revenue</p>
              <p class="text-2xl font-bold text-emerald-400">$45.2K</p>
            </div>
            <div
              class="p-4 rounded-lg bg-slate-700/30 border border-slate-600/30"
            >
              <p class="text-slate-400 text-sm mb-2">Users</p>
              <p class="text-2xl font-bold text-teal-400">8,234</p>
            </div>
            <div
              class="p-4 rounded-lg bg-slate-700/30 border border-slate-600/30"
            >
              <p class="text-slate-400 text-sm mb-2">Growth</p>
              <div class="flex items-center gap-1">
                <TrendingUp class="w-5 h-5 text-cyan-400" />
                <p class="text-2xl font-bold text-cyan-400">+24%</p>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <div
            v-for="(metric, idx) in animatedValues"
            :key="idx"
            class="transition-all duration-700"
            :style="{ transitionDelay: `${idx * 100}ms` }"
          >
            <div
              class="p-6 rounded-2xl bg-linear-to-br from-white to-slate-50 border border-slate-200 hover:shadow-lg transition-shadow duration-300"
            >
              <div class="flex items-center justify-between mb-4">
                <p class="font-semibold text-slate-900">{{ metric.label }}</p>
                <span
                  :class="`text-2xl font-bold text-${metric.color}-600`"
                  :style="`color: ${metric.color === 'emerald' ? '#059669' : metric.color === 'teal' ? '#0d9488' : '#06b6d4'}`"
                >
                  {{ metric.animatedValue }}%
                </span>
              </div>
              <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-1000 ease-out"
                  :style="{
                    width: isVisible ? `${metric.animatedValue}%` : '0%',
                    backgroundColor:
                      metric.color === 'emerald'
                        ? '#10b981'
                        : metric.color === 'teal'
                          ? '#14b8a6'
                          : '#06b6d4',
                    transitionDelay: `${idx * 150}ms`,
                  }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
