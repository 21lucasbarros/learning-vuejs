<script setup lang="ts">
import { ref } from "vue";
import { useIntersectionAnimation } from "../../composables/useIntersectionAnimations";
import { Copy, Check, Target, Lock, ZapOff, FileText } from "@lucide/vue";

interface CodeExample {
  title: string;
  description: string;
  language: "typescript" | "vue";
  code: string;
}

const { isVisible } = useIntersectionAnimation();
const selectedExample = ref(0);
const copiedIndex = ref<number | null>(null);

const examples: CodeExample[] = [
  {
    title: "Composable com Reatividade",
    description:
      "Exemplo de composable reutilizável que encapsula lógica de observação de intersção",
    language: "typescript",
    code: `// composables/useIntersectionAnimation.ts
import { ref, onMounted, onUnmounted } from 'vue'

export function useIntersectionAnimation() {
  const elementRef = ref(null)
  const isVisible = ref(false)

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isVisible.value = entry.isIntersecting
    })
  }, { threshold: 0.1 })

  onMounted(() => {
    if (elementRef.value) observer.observe(elementRef.value)
  })

  onUnmounted(() => observer.disconnect())

  return { elementRef, isVisible }
}`,
  },
  {
    title: "Props com TypeScript",
    description:
      "Component com props typescript-safe, emits customizados e destructuring",
    language: "vue",
    code: `<script setup lang="ts">
interface Props {
  variant: 'primary' | 'secondary'
  size: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  size: 'md'
})

defineEmits<{
  click: [event: MouseEvent]
  hover: [state: boolean]
}>()
<\/script>

<template>
  <button class="btn">
    <slot />
  </button>
<\/template>`,
  },
  {
    title: "Store com Pinia",
    description:
      "Implementação de estado reativo com propriedades computadas para lógica derivada",
    language: "typescript",
    code: `// stores/userStore.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const users = ref([
    { id: 1, name: 'Alice', role: 'admin' },
    { id: 2, name: 'Bob', role: 'user' }
  ])

  const activeUsers = computed(() =>
    users.value.filter(u => u.role === 'admin')
  )

  const getUserById = (id: number) =>
    users.value.find(u => u.id === id)

  return { users, activeUsers, getUserById }
})`,
  },
];

const copyToClipboard = (text: string, index: number) => {
  navigator.clipboard.writeText(text);
  copiedIndex.value = index;
  setTimeout(() => {
    copiedIndex.value = null;
  }, 2000);
};

const getAnimationDelay = (index: number): string => {
  return isVisible.value ? `${index * 100}ms` : "0ms";
};
</script>

<template>
  <section
    ref="elementRef"
    id="codigo"
    class="relative py-20 sm:py-32 bg-linear-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden"
  >
    <div class="absolute inset-0 opacity-10">
      <svg
        class="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="code-grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="white"
              stroke-width="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#code-grid)" />
      </svg>
    </div>

    <div
      class="absolute top-1/4 right-0 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl"
    />
    <div
      class="absolute bottom-1/4 left-0 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl"
    />

    <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2
          class="text-4xl sm:text-5xl font-black text-white mb-4"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          Exemplos de Código
        </h2>
        <p
          class="text-lg text-slate-300 max-w-2xl mx-auto"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          Práticas recomendadas e padrões Vue.js implementados ao longo do
          desenvolvimento.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div class="lg:col-span-1">
          <div class="space-y-3">
            <button
              v-for="(example, idx) in examples"
              :key="idx"
              @click="selectedExample = idx"
              :class="[
                'w-full px-4 py-3 rounded-lg font-medium transition-all text-left',
                selectedExample === idx
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                  : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50 border border-transparent',
              ]"
            >
              <p class="text-sm">{{ example.title }}</p>
            </button>
          </div>
        </div>

        <div class="lg:col-span-3">
          <div
            class="relative bg-slate-900/50 backdrop-blur rounded-2xl border border-slate-700/50 overflow-hidden"
            :class="{ 'animate-fadeInUp': isVisible }"
          >
            <div
              class="flex items-center justify-between px-6 py-4 border-b border-slate-700/30 bg-slate-800/30"
            >
              <div class="flex items-center gap-3">
                <span class="text-xs font-mono text-slate-500">
                  {{ examples[selectedExample].language }}
                </span>
                <span class="text-sm text-slate-400">
                  {{ examples[selectedExample].title }}
                </span>
              </div>
              <button
                @click="
                  copyToClipboard(
                    examples[selectedExample].code,
                    selectedExample,
                  )
                "
                class="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-emerald-400"
                :title="
                  copiedIndex === selectedExample ? 'Copiado!' : 'Copiar código'
                "
              >
                <Check v-if="copiedIndex === selectedExample" class="w-5 h-5" />
                <Copy v-else class="w-5 h-5" />
              </button>
            </div>

            <div class="overflow-x-auto p-6">
              <pre
                class="text-sm font-mono text-slate-300 leading-relaxed whitespace-pre"
              ><code>{{ examples[selectedExample].code }}</code></pre>
            </div>

            <div class="px-6 py-4 bg-slate-800/20 border-t border-slate-700/30">
              <div class="flex items-center gap-2">
                <FileText class="w-4 h-4 text-slate-400" />
                <p class="text-sm text-slate-300">
                  {{ examples[selectedExample].description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-6"
        :class="{ 'animate-stagger': isVisible }"
      >
        <div
          v-for="(benefit, idx) in [
            {
              icon: Target,
              title: 'Composable Pattern',
              desc: 'Lógica reutilizável e isolada',
            },
            {
              icon: Lock,
              title: 'Type Safety',
              desc: 'Props e emits 100% tipados',
            },
            {
              icon: ZapOff,
              title: 'Reatividade',
              desc: 'Automatic tracking com ref/reactive',
            },
          ]"
          :key="idx"
          class="p-6 bg-slate-800/30 backdrop-blur rounded-xl border border-slate-700/30 hover:border-emerald-500/30 transition-all"
          :style="{ animationDelay: getAnimationDelay(idx) }"
          :class="{ 'animate-fadeInUp': isVisible }"
        >
          <component :is="benefit.icon" class="w-8 h-8 text-emerald-400 mb-2" />
          <h3 class="font-bold text-slate-200 mb-2">{{ benefit.title }}</h3>
          <p class="text-sm text-slate-400">{{ benefit.desc }}</p>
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
