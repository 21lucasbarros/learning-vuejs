<script setup lang="ts">
interface Props {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  fullWidth?: boolean;
}

withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "md",
  disabled: false,
  fullWidth: false,
});

defineEmits<{
  click: [event: MouseEvent];
}>();
</script>

<template>
  <button
    :disabled="disabled"
    :class="[
      'transition-all duration-300 font-medium rounded-lg',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      {
        'px-4 py-2 text-sm': size === 'sm',
        'px-6 py-3 text-base': size === 'md',
        'px-8 py-4 text-lg': size === 'lg',
        'w-full': fullWidth,
        'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500':
          variant === 'primary',
        'bg-slate-200 text-slate-900 hover:bg-slate-300 focus:ring-slate-400':
          variant === 'secondary',
        'border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 focus:ring-emerald-500':
          variant === 'outline',
      },
    ]"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style scoped>
button:hover {
  transform: translateY(-2px);
}

button:active {
  transform: translateY(0);
}
</style>
