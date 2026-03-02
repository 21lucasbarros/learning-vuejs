<script setup lang="ts">
import { Code2, TrendingUp, CheckCircle } from "lucide-vue-next";

const benefitsBeginners = [
  "Documentação clara e em português",
  "Sintaxe familiar (HTML, CSS, JavaScript)",
  "Curva de aprendizado suave",
  "Comunidade acolhedora e ativa",
  "Ferramentas de desenvolvimento intuitivas",
];

const benefitsAdvanced = [
  "Composition API para lógica complexa",
  "TypeScript oficialmente suportado",
  "Server-Side Rendering (Nuxt.js)",
  "Performance otimizada e Virtual DOM",
  "Ecossistema robusto e escalável",
];
</script>

<template>
  <section class="py-20 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          Benefícios para Todos os Níveis
        </h2>
        <div class="w-24 h-1 bg-[#42b883] mx-auto mb-8"></div>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div
            class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6"
          >
            <Code2 :size="24" class="text-[#42b883]" />
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Para Iniciantes</h3>
          <ul class="space-y-3">
            <li
              v-for="(benefit, index) in benefitsBeginners"
              :key="index"
              class="flex items-start gap-3"
            >
              <CheckCircle :size="20" class="text-[#42b883] shrink-0 mt-0.5" />
              <span class="text-gray-700">{{ benefit }}</span>
            </li>
          </ul>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div
            class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6"
          >
            <TrendingUp :size="24" class="text-[#42b883]" />
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Para Avançados</h3>
          <ul class="space-y-3">
            <li
              v-for="(benefit, index) in benefitsAdvanced"
              :key="index"
              class="flex items-start gap-3"
            >
              <CheckCircle :size="20" class="text-[#42b883] shrink-0 mt-0.5" />
              <span class="text-gray-700">{{ benefit }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
