<script setup lang="ts">
import { useIntersectionAnimation } from "../../composables/useIntersectionAnimations";
import { Check, X, BookOpen, Rocket, AlertCircle } from "@lucide/vue";

const { isVisible } = useIntersectionAnimation();

interface Framework {
  name: string;
  pros: string[];
  cons: string[];
}

const frameworks: Framework[] = [
  {
    name: "Vue.js",
    pros: [
      "Curva de aprendizado suave",
      "Documentação excelente",
      "Reatividade elegante",
      "Componentes com Single File Components",
      "TypeScript nativo",
      "Performance otimizada",
    ],
    cons: ["Ecossistema menor que React", "Comunidade em crescimento"],
  },
  {
    name: "React",
    pros: [
      "Maior comunidade e ecossistema",
      "Flexibilidade total",
      "JSX poderoso",
      "Muitas bibliotecas disponíveis",
    ],
    cons: [
      "Curva de aprendizado mais íngreme",
      "Boilerplate considerável",
      "Muitas decisões de design requeridas",
      "Performance pode variar",
    ],
  },
  {
    name: "Angular",
    pros: [
      "Framework completo",
      "Excelente para aplicações grandes",
      "TypeScript nativo robusto",
      "Melhor tooling corporativo",
    ],
    cons: [
      "Muito pesado e complexo",
      "Curva de aprendizado muito acentuada",
      "Overkill para projetos pequenos",
      "Performance inicial lenta",
    ],
  },
  {
    name: "Svelte",
    pros: [
      "Compiler approach inovador",
      "Menos boilerplate",
      "Sem virtual DOM",
      "Performance excepcional na build",
    ],
    cons: [
      "Ecossistema ainda pequeno",
      "Comunidade reduzida",
      "Menos recursos online",
      "Adoção limitada no mercado",
    ],
  },
];
</script>

<template>
  <section
    id="comparison"
    ref="elementRef"
    class="relative py-20 sm:py-32 bg-linear-to-b from-white to-slate-50 overflow-hidden"
  >
    <!-- Decorative Elements -->
    <div
      class="absolute top-20 right-0 w-96 h-96 bg-emerald-100/20 rounded-full filter blur-3xl -z-10"
    />
    <div
      class="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-100/10 rounded-full filter blur-3xl -z-10"
    />

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-12">
        <h2
          class="text-4xl sm:text-5xl font-black text-slate-900 mb-4"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          Vue.js vs. Outros Frameworks
        </h2>
        <p
          class="text-lg text-slate-600 max-w-3xl mx-auto mb-8"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          Minha análise pessoal comparando Vue.js com as principais alternativas
          do mercado. Baseado em experiência prática e casos de uso reais.
        </p>

        <div
          class="inline-flex items-center gap-3 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-lg"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          <BookOpen class="w-5 h-5 text-emerald-600" />
          <p class="text-sm font-medium text-emerald-900">
            Perspectiva de quem vem de React e está explorando Vue recentemente
          </p>
        </div>
      </div>

      <!-- Comparison Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div
          v-for="(framework, idx) in frameworks"
          :key="framework.name"
          class="relative group"
          :style="isVisible ? { animationDelay: `${idx * 100}ms` } : {}"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          <!-- Card Background Gradient -->
          <div
            :class="[
              'absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300',
              framework.name === 'Vue.js'
                ? 'bg-linear-to-br from-emerald-500/20 to-cyan-500/20'
                : 'bg-linear-to-br from-slate-500/10 to-slate-500/10',
            ]"
          />

          <!-- Card Content -->
          <div
            :class="[
              'relative bg-white/60 backdrop-blur rounded-2xl border p-6 transition-all duration-300',
              framework.name === 'Vue.js'
                ? 'border-emerald-200/50 hover:border-emerald-300/80'
                : 'border-slate-200/50 hover:border-slate-300/80',
            ]"
          >
            <!-- Badge -->
            <div
              v-if="framework.name === 'Vue.js'"
              class="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold mb-4"
            >
              <span class="w-2 h-2 bg-emerald-500 rounded-full" />
              Minha escolha
            </div>

            <!-- Framework Name -->
            <h3 class="text-xl font-bold text-slate-900 mb-4">
              {{ framework.name }}
            </h3>

            <!-- Pros -->
            <div class="mb-4">
              <p
                class="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider"
              >
                Pontos Fortes
              </p>
              <ul class="space-y-2">
                <li
                  v-for="pro in framework.pros"
                  :key="pro"
                  class="flex items-start gap-2 text-sm text-slate-700"
                >
                  <Check class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>{{ pro }}</span>
                </li>
              </ul>
            </div>

            <!-- Cons -->
            <div>
              <p
                class="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider"
              >
                Desafios
              </p>
              <ul class="space-y-2">
                <li
                  v-for="con in framework.cons"
                  :key="con"
                  class="flex items-start gap-2 text-sm text-slate-600"
                >
                  <X class="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <span>{{ con }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Personal Opinion -->
      <div
        class="bg-linear-to-r from-emerald-50 to-cyan-50 border border-emerald-200/50 rounded-2xl p-8 mb-8"
        :class="{ 'animate-fadeInUp': isVisible }"
      >
        <div class="flex items-center gap-3 mb-4">
          <Rocket class="w-6 h-6 text-emerald-600" />
          <h3 class="text-2xl font-bold text-slate-900">
            Por que estou explorando Vue.js?
          </h3>
        </div>
        <div class="space-y-4 text-slate-700">
          <p>
            <strong>Vim de React</strong> e tinha certa resistência, mas Vue me
            surpreendeu. A curva de aprendizado foi muito suave - consegui ser
            produtivo logo no primeiro dia. Em React, há muito mais boilerplate
            e decisões de design para tomar. Vue já vem com as soluções prontas.
          </p>
          <p>
            <strong>O que realmente me interessou:</strong> descobrir que Vue
            foi criado por Evan You, um ex-desenvolvedor do Google que trabalhou
            com Angular. Faz sentido! Ele pegou os melhores conceitos de Angular
            (reatividade, dependency injection) mas simplificou drasticamente.
            Vue é Angular sem a complexidade.
          </p>
          <p>
            <strong>A criatividade do projeto:</strong> o fato das versões terem
            nomes de anime (mesmo não curtindo animes) mostra uma comunidade
            descontraída e criativa. Não é aquele ecossistema corporativo e
            chato. Vue tem personalidade. Isso influencia como o framework é
            pensado e documentado.
          </p>
          <p>
            <strong>Comparado com React:</strong> ambos resolvem o problema, mas
            de formas diferentes. React te dá liberdade total (e
            responsabilidade), Vue te guia. Para aprender e para produtividade
            rápida, Vue vence. React é melhor se você quer máxima flexibilidade
            e ecossistema gigante.
          </p>
        </div>
      </div>

      <!-- Recommendation -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 gap-6"
        :class="{ 'animate-stagger': isVisible }"
      >
        <div
          class="bg-white border-2 border-emerald-200 rounded-xl p-6"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          <div class="flex items-center gap-2 mb-2">
            <Check class="w-5 h-5 text-emerald-600" />
            <h4 class="font-bold text-slate-900">Use Vue.js se:</h4>
          </div>
          <ul class="space-y-2 text-sm text-slate-600">
            <li>• Quer produtividade + qualidade</li>
            <li>• Precisa de bom suporte do mercado</li>
            <li>• Valoriza documentação clara</li>
            <li>• Quer aprender frameworks modernos</li>
            <li>• Busca equilibrio perfeito</li>
          </ul>
        </div>

        <div
          class="bg-slate-50 border-2 border-slate-300 rounded-xl p-6"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          <div class="flex items-center gap-2 mb-2">
            <AlertCircle class="w-5 h-5 text-amber-500" />
            <h4 class="font-bold text-slate-900">Considere alternativas se:</h4>
          </div>
          <ul class="space-y-2 text-sm text-slate-600">
            <li>• Precisa de React puro por legacy</li>
            <li>• Trabalha em mega-empresa (Angular)</li>
            <li>• Quer experimentar inovação (Svelte)</li>
            <li>• Seu projeto é extremamente específico</li>
            <li>• Tem time com expertise em outro</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeInUp {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

.animate-stagger .animate-fadeInUp {
  animation-fill-mode: both;
}
</style>
