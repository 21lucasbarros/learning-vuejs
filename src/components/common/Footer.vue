<script setup lang="ts">
import { CircleUser } from "@lucide/vue";
</script>

<template>
  <footer class="bg-slate-900 text-slate-300 py-16 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-4 gap-12 mb-12">
        <div>
          <div class="mb-4">
            <p class="text-lg font-bold text-white">
              <span class="text-emerald-400">Learning</span> Vue.js
            </p>
          </div>
          <p class="text-sm leading-relaxed">
            Desenvolvendo experiências web modernas com Vue 3, TypeScript e boas
            práticas. Portfolio de estudo e aprendizado.
          </p>
        </div>

        <div>
          <h4 class="text-white font-semibold mb-4">Seções</h4>
          <ul class="space-y-2 text-sm">
            <li>
              <a
                href="#conceitos"
                class="hover:text-emerald-400 transition-colors"
              >
                Conceitos
              </a>
            </li>
            <li>
              <a
                href="#projeto"
                class="hover:text-emerald-400 transition-colors"
              >
                Projetos
              </a>
            </li>
            <li>
              <a
                href="#codigo"
                class="hover:text-emerald-400 transition-colors"
              >
                Código
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-white font-semibold mb-4">Recursos</h4>
          <ul class="space-y-2 text-sm">
            <li>
              <a href="#" class="hover:text-emerald-400 transition-colors">
                Documentação Vue
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-emerald-400 transition-colors">
                Guias TypeScript
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-emerald-400 transition-colors">
                Referência
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-white font-semibold mb-4">Conecte-se</h4>
          <div class="flex gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener"
              title="GitHub"
              class="p-2 rounded-lg bg-slate-800 hover:bg-emerald-600 transition-colors duration-300"
            >
              <CircleUser class="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener"
              title="LinkedIn"
              class="p-2 rounded-lg bg-slate-800 hover:bg-emerald-600 transition-colors duration-300"
            >
              <CircleUser class="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener"
              title="Twitter"
              class="p-2 rounded-lg bg-slate-800 hover:bg-emerald-600 transition-colors duration-300"
            >
              <CircleUser class="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div class="border-t border-slate-700 pt-8">
        <div
          class="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p class="text-sm text-slate-400">
            © 2024 Learning Vue.js. Todos os direitos reservados.
          </p>
          <div class="flex gap-6 text-sm text-slate-400">
            <a href="#" class="hover:text-emerald-400 transition-colors">
              Privacidade
            </a>
            <a href="#" class="hover:text-emerald-400 transition-colors">
              Termos
            </a>
            <a href="#" class="hover:text-emerald-400 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
