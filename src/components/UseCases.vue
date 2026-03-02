<script setup lang="ts">
const companies = [
  { name: "Alibaba", description: "Maior plataforma de e-commerce da China" },
  { name: "Xiaomi", description: "Gigante de tecnologia e eletrônicos" },
  { name: "GitLab", description: "Plataforma DevOps completa" },
  { name: "Adobe", description: "Ferramentas criativas e marketing" },
  { name: "Nintendo", description: "Portais e aplicações web" },
  { name: "BMW", description: "Sistemas internos e websites" },
];
</script>

<template>
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          Usado por Grandes Empresas
        </h2>
        <div class="w-24 h-1 bg-[#42b883] mx-auto mb-8"></div>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Vue.js é confiado por empresas líderes mundiais para construir
          aplicações de grande escala
        </p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(company, index) in companies"
          :key="index"
          class="bg-linear-to-br from-[#42b883] to-[#35495e] p-6 rounded-xl text-white hover:scale-105 transition-transform duration-300"
        >
          <h3 class="text-xl font-bold mb-2">{{ company.name }}</h3>
          <p class="text-green-100">{{ company.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
