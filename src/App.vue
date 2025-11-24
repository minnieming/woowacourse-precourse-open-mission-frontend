<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-800 font-sans">
    <header class="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
      <div class="max-w-6xl mx-auto px-4">
        <nav class="flex items-center justify-between h-16">
          <RouterLink to="/" class="text-2xl font-bold tracking-tighter flex items-center">
            <span class="text-gray-600 ml-2">Algorithm</span>
          </RouterLink>
          <div class="space-x-6">
            <RouterLink to="/" class="text-gray-600 hover:text-green-500 transition-colors font-semibold">문제 분석</RouterLink>
            <RouterLink to="/test" class="text-gray-600 hover:text-green-500 transition-colors font-semibold">연동 테스트</RouterLink>
          </div>
        </nav>
      </div>
    </header>

    <RouterView />

    <footer class="text-center py-6 text-gray-400 mt-12 border-t">
    </footer>
  </div>
</template>