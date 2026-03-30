import { ref, onMounted, onUnmounted } from "vue";

export function useIntersectionAnimation(threshold = 0.2) {
  const elementRef = ref<HTMLElement | null>(null);
  const isVisible = ref(false);

  onMounted(() => {
    if (!elementRef.value) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isVisible.value = true;
          observer.unobserve(entry.target);
        }
      },
      { threshold },
    );

    observer.observe(elementRef.value);

    onUnmounted(() => {
      observer.disconnect();
    });
  });

  return {
    elementRef,
    isVisible,
  };
}
