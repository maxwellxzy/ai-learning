<script setup lang="ts">
import { useProgress } from '../composables/useProgress'

const { courses, completedCount, totalCount, percentage, isCompleted } = useProgress()
</script>

<template>
  <div class="home-hero-custom">
    <div class="hero-content">
      <div class="hero-eyebrow">
        <span class="hero-eyebrow-dot"></span>
        前端开发者 · AI 学习路径
      </div>

      <h1 class="hero-title">前端开发者的<br />AI 学习指南</h1>

      <p class="hero-desc">
        从 Vibe Coding 入门到 AI Agent 进阶，6 篇实战教程。
        配套 Claude Code / Trae / Cursor 等主流工具的完整用法，
        让 AI 成为你的开发搭档。
      </p>

      <div class="total-progress">
        <div class="progress-header">
          <span class="progress-label">学习进度</span>
          <span class="progress-value">{{ completedCount }}/{{ totalCount }} 篇</span>
        </div>
        <div class="progress-bar">
          <div class="progress-bar-fill" :style="{ width: percentage + '%' }" />
        </div>
      </div>

      <div class="course-cards-label">学习路径</div>
      <div class="course-cards">
        <a
          v-for="course in courses"
          :key="course.number"
          :href="course.link"
          class="course-card"
        >
          <div class="course-card-header">
            <div class="card-number">{{ course.number }}</div>
            <span
              :class="['card-status-badge', isCompleted(course.link) ? 'completed' : 'not-read']"
            >
              {{ isCompleted(course.link) ? '已完成' : '未读' }}
            </span>
          </div>
          <div class="card-title">{{ course.title }}</div>
          <div class="card-desc">{{ course.desc }}</div>
          <div class="card-meta">
            <span>{{ course.readingTime }}</span>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>
