<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import ViewLab from "@/components/homepage/ViewLab.vue";
import ExploreTabs from "@/components/homepage/ExploreTabs.vue";
import { findProjectBySlug } from "@/data/labProjects.js";

const route = useRoute();

const mode = computed(() => {
  return route.params.slug ? "detail" : "grid";
});

const currentProject = computed(() => {
  if (route.params.slug) {
    return findProjectBySlug(route.params.slug);
  }
  return null;
});
</script>

<template>
  <div class="lab-page">
    <ExploreTabs active="lab" />

    <div class="container-lab">
      <ViewLab
        :mode="mode"
        :project="currentProject"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "@/scss/variables" as *;
$breakpoint-md: 768px;

@mixin md {
  @media (min-width: #{$breakpoint-md}) {
    @content;
  }
}

.lab-page {
  min-height: 100vh;
}

.container-lab {
  padding-left: 1rem;
  padding-right: 1rem;

  @include md {
    margin-top: 36px;
    padding-left: 50px;
    padding-right: 50px;
  }
}
</style>
