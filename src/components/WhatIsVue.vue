<script setup lang="ts">
import { Zap, Code2, TrendingUp, Package } from "lucide-vue-next";

const differentials = [
  {
    icon: Zap,
    title: "Progressivo",
    description: "Adote incrementalmente, do simples ao complexo",
  },
  {
    icon: Code2,
    title: "Simples e Intuitivo",
    description: "Curva de aprendizado suave e sintaxe clara",
  },
  {
    icon: TrendingUp,
    title: "Alto Desempenho",
    description: "Virtual DOM otimizado e renderização eficiente",
  },
  {
    icon: Package,
    title: "Ecossistema Completo",
    description: "Ferramentas oficiais para roteamento, estado e mais",
  },
];
</script>

<template>
  <section class="py-20 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          O Que é Vue.js?
        </h2>
        <div class="w-24 h-1 bg-[#42b883] mx-auto mb-8"></div>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p class="text-lg text-gray-700 mb-6 leading-relaxed">
            Vue.js é um framework JavaScript progressivo para construção de
            interfaces de usuário. Diferente de frameworks monolíticos, Vue foi
            projetado desde o início para ser adotado de forma incremental.
          </p>
          <p class="text-lg text-gray-700 mb-6 leading-relaxed">
            A biblioteca principal é focada apenas na camada de visualização,
            sendo fácil de integrar com outras bibliotecas ou projetos
            existentes. Por outro lado, Vue também é perfeitamente capaz de
            impulsionar aplicações sofisticadas de página única quando usado em
            combinação com ferramentas modernas e bibliotecas de suporte.
          </p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-xl">
          <h3 class="text-2xl font-bold text-gray-900 mb-6">
            Principais Diferenciais
          </h3>
          <div class="space-y-4">
            <div
              v-for="item in differentials"
              :key="item.title"
              class="flex gap-4"
            >
              <div class="shrink-0 mt-1">
                <component :is="item.icon" :size="24" class="text-[#42b883]" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 mb-1">
                  {{ item.title }}
                </h4>
                <p class="text-gray-600">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
