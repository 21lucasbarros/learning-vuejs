<script setup lang="ts">
const footerLinks = [
  {
    title: "Documentação",
    links: [
      { label: "Guia Oficial", url: "https://vuejs.org/" },
      { label: "API Reference", url: "https://vuejs.org/api/" },
      { label: "Exemplos", url: "https://vuejs.org/examples/" },
      {
        label: "Guia de Migração",
        url: "https://vuejs.org/guide/extras/composition-vs-options.html",
      },
    ],
  },
  {
    title: "Ecossistema",
    links: [
      { label: "Vue Router", url: "https://router.vuejs.org/" },
      { label: "Pinia", url: "https://pinia.vuejs.org/" },
      { label: "Nuxt.js", url: "https://nuxt.com/" },
      { label: "Vite", url: "https://vitejs.dev/" },
    ],
  },
  {
    title: "Comunidade",
    links: [
      { label: "GitHub", url: "https://github.com/vuejs/vue" },
      { label: "Discord", url: "https://discord.com/invite/HBherRA" },
      { label: "Twitter", url: "https://twitter.com/vuejs" },
      { label: "Fórum", url: "https://github.com/vuejs/vue/discussions" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Awesome Vue", url: "https://github.com/vuejs/awesome-vue" },
      { label: "Blog", url: "https://vuejs.org/blog/" },
      {
        label: "Ferramentas",
        url: "https://vuejs.org/guide/scaling-up/tooling.html",
      },
      { label: "Universo Vue", url: "https://vue-universe.com/" },
    ],
  },
];
const date = new Date().getFullYear();
</script>

<template>
  <footer class="bg-gray-900 text-gray-300 py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <div v-for="section in footerLinks" :key="section.title">
          <h4 class="text-white font-bold mb-4 text-lg">{{ section.title }}</h4>
          <ul class="space-y-2">
            <li v-for="link in section.links" :key="link.label">
              <a
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[#42b883] transition-colors duration-200"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div class="border-t border-gray-800 pt-8 text-center">
        <p class="text-gray-400">
          © {{ date }} Vue.js Landing Page. Esta é uma página demonstrativa
          criada para fins educacionais.
        </p>
        <p class="text-gray-500 mt-2 text-sm">
          Vue.js é uma marca registrada de Evan You. Todos os direitos
          reservados.
        </p>
      </div>
    </div>
  </footer>
</template>
