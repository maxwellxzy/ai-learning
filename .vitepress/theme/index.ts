import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import CustomLayout from './components/CustomLayout.vue'
import HomeHero from './components/HomeHero.vue'
import ReadingTime from './components/ReadingTime.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: CustomLayout,
  enhanceApp({ app }) {
    app.component('HomeHero', HomeHero)
    app.component('ReadingTime', ReadingTime)
  },
} satisfies Theme
