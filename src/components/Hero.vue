<script setup lang="ts">
import { ArrowRight, Github } from "lucide-vue-next";
import vueLogo from "../assets/vue.svg";
</script>

<template>
  <section
    class="relative overflow-hidden bg-linear-to-br from-slate-950 via-[#1a2a3a] to-slate-900 text-white"
  >
    <div class="absolute inset-0 overflow-hidden">
      <div
        class="absolute inset-0"
        style="
          background-image:
            linear-gradient(rgba(66, 184, 131, 0.08) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(66, 184, 131, 0.08) 1px,
              transparent 1px
            );
          background-size: 60px 60px;
          animation: grid-slide 20s linear infinite;
        "
      ></div>
      <div
        class="absolute top-20 right-10 w-96 h-96 bg-[#42b883] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"
      ></div>
      <div
        class="absolute bottom-20 -left-32 w-80 h-80 bg-[#35495e] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"
      ></div>
      <div
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-blob animation-delay-4000"
      ></div>
    </div>

    <div
      class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-48"
    >
      <div class="text-center space-y-8">
        <div class="flex justify-center">
          <div class="relative group cursor-pointer">
            <div
              class="absolute inset-0 bg-linear-to-r from-[#42b883] to-cyan-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"
            ></div>
            <div
              class="relative w-28 h-28 bg-linear-to-br from-slate-800 to-slate-900 rounded-3xl flex items-center justify-center shadow-2xl border border-[#42b883]/20 group-hover:border-[#42b883]/50 transition-all duration-300"
            >
              <img :src="vueLogo" alt="Vue.js Logo" class="w-16 h-16" />
            </div>
          </div>
        </div>

        <div>
          <h1
            class="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black bg-clip-text text-transparent bg-linear-to-r from-[#42b883] via-white to-cyan-400 leading-tight tracking-tight"
          >
            Vue.js para UI
          </h1>
        </div>

        <p
          class="text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto text-slate-300 leading-relaxed font-light"
        >
          Construa interfaces de usuário modernas e responsivas com o framework
          que combina
          <span class="text-[#42b883] font-semibold">simplicidade</span>,
          <span class="text-cyan-400 font-semibold">performance</span> e
          <span class="text-[#42b883] font-semibold">versatilidade</span>
        </p>

        <div
          class="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
        >
          <button
            class="px-8 py-3 bg-[#42b883] rounded-lg font-semibold text-white hover:bg-[#3aa372] transition-colors duration-200 flex items-center gap-2"
          >
            <span>Começar Agora</span>
            <ArrowRight :size="20" />
          </button>
          <button
            class="px-8 py-3 border border-slate-500 text-slate-100 rounded-lg font-semibold hover:border-[#42b883] hover:text-[#42b883] transition-all duration-200 flex items-center gap-2"
          >
            <Github :size="20" />
            <span>Ver no GitHub</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes grid-slide {
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 60px 60px;
  }
}

@keyframes blob {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(20px, -50px) scale(1.1);
  }
  50% {
    transform: translate(-20px, 20px) scale(0.9);
  }
  75% {
    transform: translate(50px, 50px) scale(1.05);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}
</style>
