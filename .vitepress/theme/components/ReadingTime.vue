<script setup lang="ts">
import { useData } from 'vitepress'
import { computed } from 'vue'

const { page } = useData()

const readingTime = computed(() => {
  const content = page.value.content || ''
  // 中文按字数，英文按词数，混合计算
  const chineseChars = (content.match(/[\u4e00-\u9fa5]/g) || []).length
  const words = content.replace(/[\u4e00-\u9fa5]/g, '').split(/\s+/).filter(Boolean).length
  const totalMinutes = Math.ceil((chineseChars / 300) + (words / 200))
  return Math.max(1, totalMinutes)
})
</script>

<template>
  <div class="reading-time">
    <span>&#9202;</span>
    <span>预计阅读 {{ readingTime }} 分钟</span>
  </div>
</template>
