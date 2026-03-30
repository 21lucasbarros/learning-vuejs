<script setup lang="ts">
import Header from "./components/common/Header.vue";
import HeroSection from "./components/sections/HeroSectionNew.vue";
import ConceptsSection from "./components/sections/ConceptsSection.vue";
import ProjectSection from "./components/sections/ProjectSection.vue";
import CodeShowcaseSection from "./components/sections/CodeShowcaseSection.vue";
import ComparisonSection from "./components/sections/ComparisonSection.vue";
import Footer from "./components/common/Footer.vue";
</script>

<template>
  <div class="min-h-screen bg-white">
    <Header />
    <main>
      <HeroSection />
      <ConceptsSection />
      <ProjectSection />
      <CodeShowcaseSection />
      <ComparisonSection />
    </main>
    <Footer />
  </div>
</template>

<style scoped>
main {
  overflow-x: hidden;
}
</style>
