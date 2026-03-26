import { ref, computed, onMounted } from 'vue'

const STORAGE_KEY = 'ai-learning-progress'

export interface CourseItem {
  number: number
  title: string
  link: string
  desc: string
  readingTime: string
}

export const courses: CourseItem[] = [
  { number: 1, title: '如何学习 AI 基础', link: '/guide/basics', desc: '工具选择、Vibe Coding 概念、学习路径规划', readingTime: '15 min' },
  { number: 2, title: 'Vibe Coding 实战教程', link: '/guide/vibe-coding', desc: '以「小星星英语」项目为例，完整 AI 辅助开发流程', readingTime: '25 min' },
  { number: 3, title: 'MCP 与 Skills 指南', link: '/guide/mcp-skills', desc: 'AI 连接外部系统的统一协议，实战配置教程', readingTime: '20 min' },
  { number: 4, title: 'AI 辅助调试与测试', link: '/guide/testing', desc: '用 AI + Playwright 当免费测试员', readingTime: '18 min' },
  { number: 5, title: 'AI Agent 自主工作流', link: '/guide/agent', desc: '从对话模式到自动驾驶，让 AI 自己跑完任务', readingTime: '20 min' },
  { number: 6, title: 'AI 设计工作流', link: '/guide/design', desc: '有设计师用设计稿，没设计师 AI 就是设计师', readingTime: '22 min' },
]

function getProgress(): Record<string, boolean> {
  if (typeof localStorage === 'undefined') return {}
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

function saveProgress(data: Record<string, boolean>) {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function useProgress() {
  const progress = ref<Record<string, boolean>>({})

  onMounted(() => {
    progress.value = getProgress()
  })

  const completedCount = computed(() =>
    Object.values(progress.value).filter(Boolean).length
  )

  const totalCount = courses.length

  const percentage = computed(() =>
    Math.round((completedCount.value / totalCount) * 100)
  )

  function isCompleted(link: string): boolean {
    return !!progress.value[link]
  }

  function toggleComplete(link: string) {
    progress.value[link] = !progress.value[link]
    saveProgress(progress.value)
  }

  function markComplete(link: string) {
    progress.value[link] = true
    saveProgress(progress.value)
  }

  return { courses, progress, completedCount, totalCount, percentage, isCompleted, toggleComplete, markComplete }
}
