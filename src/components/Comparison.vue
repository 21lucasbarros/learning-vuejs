<script setup lang="ts">
import { CheckCircle } from "lucide-vue-next";

const comparisonItems1 = [
  "Template sintaxe mais intuitiva vs JSX",
  "Reatividade integrada vs hooks externos",
  "Configuração oficial vs flexibilidade total",
  "Curva de aprendizado mais suave",
];

const comparisonItems2 = [
  "Mais leve e rápido para iniciar",
  "Menos complexo que TypeScript obrigatório",
  "Documentação mais acessível",
  "Adoção incremental vs framework completo",
];
</script>

<template>
  <section class="py-20 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          Vue.js vs Outros Frameworks
        </h2>
        <div class="w-24 h-1 bg-[#42b883] mx-auto mb-8"></div>
      </div>

      <div class="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Vue.js vs React</h3>
          <ul class="space-y-3">
            <li
              v-for="(item, index) in comparisonItems1"
              :key="index"
              class="flex items-start gap-3"
            >
              <CheckCircle :size="20" class="text-[#42b883] shrink-0 mt-0.5" />
              <span class="text-gray-700">{{ item }}</span>
            </li>
          </ul>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">
            Vue.js vs Angular
          </h3>
          <ul class="space-y-3">
            <li
              v-for="(item, index) in comparisonItems2"
              :key="index"
              class="flex items-start gap-3"
            >
              <CheckCircle :size="20" class="text-[#42b883] shrink-0 mt-0.5" />
              <span class="text-gray-700">{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="mt-12 bg-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto text-center"
      >
        <p class="text-lg text-gray-700 leading-relaxed">
          <strong class="text-[#42b883]">O diferencial do Vue.js:</strong>
          combina o melhor dos dois mundos - a simplicidade do React com a
          estrutura do Angular, mantendo flexibilidade e performance
          excepcional.
        </p>
      </div>
    </div>
  </section>
</template>
