<script setup lang="ts">
import { ArrowRight, Code2 } from "lucide-vue-next";
</script>

<template>
  <section class="py-20 bg-linear-to-br from-[#35495e] to-[#42b883] text-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-4xl sm:text-5xl font-bold mb-6">
        Pronto para Começar sua Jornada?
      </h2>
      <p class="text-xl text-green-50 mb-10 leading-relaxed">
        Junte-se a milhões de desenvolvedores que escolheram Vue.js para
        construir aplicações modernas, rápidas e escaláveis. Comece hoje mesmo!
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button
          class="bg-white text-[#42b883] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-2"
        >
          Documentação Oficial
          <ArrowRight :size="20" />
        </button>
        <button
          class="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#42b883] transition-all duration-300 flex items-center gap-2"
        >
          <Code2 :size="20" />
          Tutoriais Gratuitos
        </button>
      </div>
    </div>
  </section>
</template>
