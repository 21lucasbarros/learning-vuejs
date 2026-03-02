<script setup lang="ts">
import alibabaIcon from "../assets/alibaba.svg";
import xiaomiIcon from "../assets/xiaomi.svg";
import gitlabIcon from "../assets/gitlab.svg";
import adobeIcon from "../assets/adobe.svg";
import appleIcon from "../assets/apple.svg";
import bmwIcon from "../assets/bmw.svg";
import nintendoIcon from "../assets/nintendo.svg";
import netflixIcon from "../assets/netflix.svg";
import googleIcon from "../assets/google.svg";
import trivagoIcon from "../assets/trivago.svg";
import upworkIcon from "../assets/upwork.svg";
import grammarlyIcon from "../assets/grammarly.svg";
import gympassIcon from "../assets/gympass.svg";
import ninetyNineIcon from "../assets/99taxis.svg";
import pagbankIcon from "../assets/pagbank.svg";

const companies = [
  {
    name: "Alibaba",
    description: "Gigante chinês de e-commerce, maior usuário do Vue",
    icon: alibabaIcon,
  },
  {
    name: "Xiaomi",
    description: "Utiliza Vue massivamente em suas lojas e interfaces",
    icon: xiaomiIcon,
  },
  {
    name: "GitLab",
    description: "Migrou interface para Vue pela facilidade de manutenção",
    icon: gitlabIcon,
  },
  {
    name: "Adobe",
    description: "Emprega Vue em produtos como Adobe Portfolio",
    icon: adobeIcon,
  },
  {
    name: "Apple",
    description: "Utilizou Vue na ferramenta de comparação de produtos",
    icon: appleIcon,
  },
  {
    name: "BMW",
    description: "Aplica Vue em interfaces de configuração e serviços web",
    icon: bmwIcon,
  },
  {
    name: "Nintendo",
    description: "Utiliza Vue em sites oficiais e no My Nintendo",
    icon: nintendoIcon,
  },
  {
    name: "Netflix",
    description: "Usa Vue em ferramentas de dashboard e fluxos de estúdio",
    icon: netflixIcon,
  },
  {
    name: "Google",
    description: "Utiliza Vue em projetos internos e Google Careers",
    icon: googleIcon,
  },
  {
    name: "Trivago",
    description: "Usa framework para interface rápida e reativa",
    icon: trivagoIcon,
  },
  {
    name: "Upwork",
    description: "Plataforma de freelancers usa Vue em experiência do usuário",
    icon: upworkIcon,
  },
  {
    name: "Grammarly",
    description: "Utiliza Vue em painéis de controle e edição",
    icon: grammarlyIcon,
  },
  {
    name: "Gympass",
    description: "Wellhub utiliza Vue em suas interfaces de front-end",
    icon: gympassIcon,
  },
  {
    name: "99",
    description: "Utiliza Vue em painéis internos e ferramentas de suporte",
    icon: ninetyNineIcon,
  },
  {
    name: "PagBank",
    description: "PagSeguro emprega Vue em serviços financeiros",
    icon: pagbankIcon,
  },
];
</script>

<template>
  <section class="py-20 bg-linear-to-b from-white via-white to-gray-50">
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

      <div class="relative mb-8">
        <div
          class="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-white via-white to-transparent z-10 pointer-events-none"
        />
        <div
          class="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-white via-white to-transparent z-10 pointer-events-none"
        />

        <div class="flex overflow-hidden">
          <div class="carousel-track py-4">
            <div
              v-for="(company, index) in [
                ...companies,
                ...companies,
                ...companies,
              ]"
              :key="`${company.name}-${index}`"
              class="carousel-item"
            >
              <div
                class="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl hover:scale-105 transition-transform duration-300 whitespace-nowrap min-w-fit flex flex-col items-center gap-4"
              >
                <div
                  class="flex items-center justify-center w-16 h-16 bg-white/5 rounded-lg"
                >
                  <img
                    :src="company.icon"
                    :alt="`${company.name} logo`"
                    class="w-10 h-10 object-contain"
                  />
                </div>
                <div class="text-center">
                  <h3 class="text-lg font-bold mb-1 text-gray-900">
                    {{ company.name }}
                  </h3>
                  <p class="text-gray-600 text-xs">{{ company.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.carousel-track {
  display: flex;
  gap: 1.5rem;
  animation: scroll 30s linear infinite;
}

.carousel-item {
  display: flex;
  flex-shrink: 0;
}

@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-33.333%);
  }
}
</style>
