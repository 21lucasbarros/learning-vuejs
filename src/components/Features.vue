<script setup lang="ts">
import { Zap, Layers, Code2, Package, Users, Star } from "lucide-vue-next";

const features = [
  {
    icon: Zap,
    title: "Reatividade",
    description:
      "Sistema de reatividade poderoso que atualiza automaticamente a interface quando os dados mudam",
  },
  {
    icon: Layers,
    title: "Componentização",
    description:
      "Construa interfaces com componentes reutilizáveis e bem encapsulados",
  },
  {
    icon: Code2,
    title: "Diretivas",
    description:
      "v-if, v-for, v-model e outras diretivas simplificam a manipulação do DOM",
  },
  {
    icon: Package,
    title: "Vue Router",
    description:
      "Roteamento oficial para Single Page Applications com recursos avançados",
  },
  {
    icon: Users,
    title: "Pinia/Vuex",
    description:
      "Gerenciamento de estado centralizado e previsível para aplicações complexas",
  },
  {
    icon: Star,
    title: "Composition API",
    description:
      "API moderna para organizar lógica de componentes de forma flexível",
  },
];
</script>

<template>
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          Características Principais
        </h2>
        <div class="w-24 h-1 bg-[#42b883] mx-auto mb-8"></div>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Vue.js oferece um conjunto completo de recursos para desenvolvimento
          moderno de aplicações web
        </p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(feature, index) in features"
          :key="index"
          class="bg-linear-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 hover:border-[#42b883] hover:shadow-xl transition-all duration-300 group"
        >
          <div
            class="w-16 h-16 bg-[#42b883] bg-opacity-10 rounded-xl flex items-center justify-center mb-6 text-[#42b883] group-hover:scale-110 transition-transform duration-300"
          >
            <component
              :is="feature.icon"
              :size="32"
              :stroke-width="2"
              class="text-[#ffffff]"
            />
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">
            {{ feature.title }}
          </h3>
          <p class="text-gray-600 leading-relaxed">
            {{ feature.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
