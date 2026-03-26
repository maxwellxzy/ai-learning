<script setup lang="ts">
import { useData, useRoute } from 'vitepress'
import { computed } from 'vue'
import { useProgress } from '../composables/useProgress'

const route = useRoute()
const { frontmatter } = useData()
const { isCompleted, toggleComplete } = useProgress()

const currentPath = computed(() => route.path)
const completed = computed(() => isCompleted(currentPath.value))
const isGuide = computed(() => currentPath.value.startsWith('/guide/'))
</script>

<template>
  <div v-if="isGuide" class="article-footer-progress">
    <button
      class="complete-btn"
      :class="{ completed }"
      @click="toggleComplete(currentPath)"
    >
      <span v-if="completed">&#10003; 已完成本篇</span>
      <span v-else>&#9744; 标记为已完成</span>
    </button>
  </div>
</template>

<style scoped>
.article-footer-progress {
  margin: 32px 0 16px;
  padding-top: 24px;
  border-top: 1px solid var(--vp-c-divider);
}

.complete-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.complete-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.complete-btn.completed {
  background: rgba(16, 185, 129, 0.1);
  border-color: var(--progress-color);
  color: var(--progress-color);
}
</style>
