<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import ArticleFooter from './ArticleFooter.vue'
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-after>
      <ArticleFooter />
    </template>
  </DefaultTheme.Layout>
</template>
