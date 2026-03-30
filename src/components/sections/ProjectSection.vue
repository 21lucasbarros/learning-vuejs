<script setup lang="ts">
import { useIntersectionAnimation } from "../../composables/useIntersectionAnimations";
import Button from "../ui/Button.vue";
import { Code2, ArrowRight, GitBranch } from "@lucide/vue";

const { isVisible } = useIntersectionAnimation();

const projects = [
  {
    name: "E-Commerce Frontend",
    tech: "Vue 3 + TypeScript + Tailwind",
    description:
      "Aplicação completa de e-commerce com carrinho de compras, filtros avançados e checkout.",
    metrics: [
      { label: "Componentes", value: "24" },
      { label: "Composables", value: "8" },
      { label: "Velocidade", value: "98%" },
    ],
  },
  {
    name: "Analytics Dashboard",
    tech: "Vue 3 + TypeScript + Pinia",
    description:
      "Dashboard interativo com gráficos em tempo real, filtros dinâmicos e export de dados.",
    metrics: [
      { label: "Componentes", value: "18" },
      { label: "State", value: "5 stores" },
      { label: "SEO", value: "95%" },
    ],
  },
  {
    name: "Portfolio Website",
    tech: "Vue 3 + TypeScript + Vite",
    description:
      "Site responsivo com animações suaves, dark mode e otimizações de performance.",
    metrics: [
      { label: "Pagespeed", value: "99%" },
      { label: "Acessibilidade", value: "92%" },
      { label: "Tempo", value: "2.3s" },
    ],
  },
];
</script>

<template>
  <section
    id="projeto"
    class="relative py-20 sm:py-32 bg-linear-to-br from-white via-emerald-50/30 to-white overflow-hidden"
  >
    <div
      class="absolute top-20 left-0 w-96 h-96 bg-emerald-200/10 rounded-full filter blur-3xl -z-10"
    />
    <div
      class="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan-200/10 rounded-full filter blur-3xl -z-10"
    />

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <div
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/50 text-emerald-700 mb-6"
          :class="{ 'animate-fadeInDown': isVisible }"
        >
          <Code2 class="w-4 h-4" />
          <span class="text-sm font-medium">Em Desenvolvimentos</span>
        </div>
        <h2
          class="text-4xl sm:text-5xl font-black text-slate-900 mb-4"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          Projetos de Exemplo
        </h2>
        <p
          class="text-lg text-slate-600 max-w-2xl mx-auto"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          Projetos desenvolvidos para demonstrar domínio de Vue 3, TypeScript e
          boas práticas.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div
          v-for="(project, idx) in projects"
          :key="idx"
          class="group relative animate-fadeInUp"
        >
          <div
            class="absolute inset-0 bg-linear-to-br from-emerald-500/10 to-cyan-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          <div
            class="relative bg-white/80 backdrop-blur rounded-2xl border border-slate-100/50 p-8 hover:border-emerald-200 transition-all duration-300"
          >
            <div
              class="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100/50 text-emerald-700 rounded-lg text-xs font-medium mb-4"
            >
              <span class="w-2 h-2 bg-emerald-500 rounded-full" />
              Projeto Ativo
            </div>

            <h3 class="text-xl font-bold text-slate-900 mb-2">
              {{ project.name }}
            </h3>

            <p class="text-sm text-slate-500 font-medium mb-4">
              {{ project.tech }}
            </p>

            <p class="text-slate-600 mb-6 leading-relaxed">
              {{ project.description }}
            </p>

            <div
              class="grid grid-cols-3 gap-4 mb-6 pt-6 border-t border-slate-100"
            >
              <div v-for="metric in project.metrics" :key="metric.label">
                <p class="text-2xl font-bold text-emerald-600 mb-1">
                  {{ metric.value }}
                </p>
                <p class="text-xs text-slate-500">{{ metric.label }}</p>
              </div>
            </div>

            <div class="flex gap-3">
              <Button size="sm" class="flex-1 group/btn" variant="primary">
                <span class="flex items-center gap-2">
                  Ver Código
                  <ArrowRight
                    class="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
                  />
                </span>
              </Button>
              <button
                class="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                aria-label="GitHub"
              >
                <GitBranch class="w-5 h-5 text-slate-700" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-16" :class="{ 'animate-fadeInUp': isVisible }">
        <p class="text-slate-600 mb-6">Mais projetos em desenvolvimento...</p>
        <Button size="lg" variant="secondary">
          Explorar Repositório GitHub
        </Button>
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
  animation: fadeInDown 0.6s ease-out forwards;
  opacity: 0;
}

.animate-fadeInUp {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}
</style>
