<script setup lang="ts">
import { ref } from "vue";
import Button from "../ui/Button.vue";

const isOpen = ref(false);

const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};

const closeMenu = () => {
  isOpen.value = false;
};

const scrollToSection = (id: string) => {
  closeMenu();
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};
</script>

<template>
  <header
    class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-emerald-100/30 transition-all duration-300"
  >
    <nav
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between"
    >
      <button @click="scrollToSection('hero')" class="group cursor-pointer">
        <p class="text-lg font-bold text-slate-900">
          <span class="text-emerald-600">Learning</span> Vue.js
        </p>
        <p
          class="text-xs text-slate-500 group-hover:text-emerald-600 transition-colors"
        >
          Portfolio • Estudo
        </p>
      </button>

      <div class="hidden md:flex items-center gap-8">
        <button
          @click="scrollToSection('conceitos')"
          class="text-slate-600 hover:text-emerald-600 transition-colors duration-200 font-medium text-sm"
        >
          Conceitos
        </button>
        <button
          @click="scrollToSection('projeto')"
          class="text-slate-600 hover:text-emerald-600 transition-colors duration-200 font-medium text-sm"
        >
          Projeto
        </button>
        <button
          @click="scrollToSection('codigo')"
          class="text-slate-600 hover:text-emerald-600 transition-colors duration-200 font-medium text-sm"
        >
          Código
        </button>
        <button
          @click="scrollToSection('comparison')"
          class="text-slate-600 hover:text-emerald-600 transition-colors duration-200 font-medium text-sm"
        >
          Comparação
        </button>
        <Button size="sm" @click="scrollToSection('cta')">Ver Mais</Button>
      </div>

      <button
        class="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
        @click="toggleMenu"
      >
        <svg
          class="w-6 h-6 text-slate-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </nav>

    <div
      v-if="isOpen"
      class="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-4 space-y-4"
    >
      <button
        @click="scrollToSection('conceitos')"
        class="block w-full text-left px-4 py-2 text-slate-600 hover:text-emerald-600 font-medium rounded-lg hover:bg-emerald-50"
      >
        Conceitos
      </button>
      <button
        @click="scrollToSection('projeto')"
        class="block w-full text-left px-4 py-2 text-slate-600 hover:text-emerald-600 font-medium rounded-lg hover:bg-emerald-50"
      >
        Projeto
      </button>
      <button
        @click="scrollToSection('codigo')"
        class="block w-full text-left px-4 py-2 text-slate-600 hover:text-emerald-600 font-medium rounded-lg hover:bg-emerald-50"
      >
        Código
      </button>
      <Button full-width @click="scrollToSection('cta')">Ver Mais</Button>
    </div>
  </header>
</template>
