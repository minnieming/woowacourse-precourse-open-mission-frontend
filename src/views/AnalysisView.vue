<script setup>
import { ref } from 'vue';
import axios from 'axios';

// 입력 데이터 (Form)
const problemText = ref('');
const maxN = ref(null);

// API 응답 데이터
const analysisResult = ref(null);
const isLoading = ref(false);
const errorMessage = ref('');

// 분석 실행 함수
async function performAnalysis() {
  if (!problemText.value) {
    errorMessage.value = '문제 내용을 입력해주세요.';
    return;
  }

  isLoading.value = true;
  errorMessage.value = '';
  analysisResult.value = null;

  try {
    const requestBody = {
      text: problemText.value,
      maxN: maxN.value ? parseInt(maxN.value, 10) : null,
    };

    const response = await axios.post('http://localhost:8080/analyze', requestBody);
    analysisResult.value = response.data;
  } catch (error) {
    console.error('Error performing analysis:', error);
    errorMessage.value = '분석 중 오류가 발생했습니다. 백엔드 서버 상태를 확인해주세요.';
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-b from-emerald-50 to-white text-gray-900 font-['Pretendard',theme(fontFamily.sans)]"
  >

    <!-- 메인 콘텐츠 -->
    <main class="max-w-6xl mx-auto px-4 py-6 md:py-10">
      <div
        class="grid gap-6 lg:gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-start"
      >
        <!-- 왼쪽: 입력 영역 -->
        <section
          class="bg-white/90 rounded-3xl shadow-[0_18px_50px_rgba(16,185,129,0.08)] border border-emerald-100/70 p-5 sm:p-6 md:p-7 flex flex-col h-full"
        >
          <div class="mb-4 flex items-center justify-between gap-2">
            <div>
              <h1 class="text-xl md:text-2xl font-bold text-gray-900">
                알고리즘 문제 분석하기
              </h1>
              <p class="text-xs md:text-sm text-gray-500 mt-1">
                문제 설명을 그대로 붙여넣으면, 예상 시간 복잡도와 추천 알고리즘을 알려줘요.
              </p>
            </div>
            <span
            
            >
            </span>
          </div>

          <!-- textarea + 버튼 -->
          <div
            class="flex flex-col sm:flex-row items-stretch sm:items-start gap-3 sm:gap-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl p-3 sm:p-4"
          >
            <div class="flex-1">
              <label for="problem-text" class="sr-only">문제 내용</label>
              <textarea
                id="problem-text"
                v-model="problemText"
                rows="9"
                class="w-full bg-transparent text-sm md:text-base leading-relaxed px-2 py-1 border-0 focus:outline-none focus:ring-0 resize-none placeholder:text-gray-400"
                placeholder="알고리즘 문제 내용을 그대로 붙여넣어 주세요.&#10;예) N개의 수가 주어졌을 때, 두 수를 골라 합이 M이 되는 경우의 수를 구하는 프로그램을 작성하시오..."
              ></textarea>
            </div>

            <button
              @click="performAnalysis"
              :disabled="isLoading"
              class="shrink-0 w-full sm:w-28 h-14 sm:h-28 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md hover:bg-emerald-600 disabled:bg-gray-300 disabled:shadow-none transition-all"
              aria-label="분석하기"
            >
              <svg
                v-if="isLoading"
                class="animate-spin h-7 w-7 md:h-8 md:w-8"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <div v-else class="flex flex-col items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-7 w-7 md:h-8 md:w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <span class="text-[11px] font-semibold tracking-tight">
                  분석하기
                </span>
              </div>
            </button>
          </div>

          <!-- 하단 옵션 + 안내 -->
          <div class="mt-4 flex flex-col gap-3">
            <div class="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <div class="flex-1">
                <label for="max-n" class="block text-xs font-medium text-gray-600 mb-1">
                  N의 최대값 (선택)
                </label>
                <input
                  type="number"
                  id="max-n"
                  v-model="maxN"
                  class="w-full text-sm md:text-base px-3 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-400 outline-none transition bg-white"
                  placeholder="예: 100000 (입력하면 시간 복잡도 추정이 더 정확해져요)"
                />
              </div>
              <div class="text-[11px] text-gray-500 leading-relaxed sm:w-44">
                • N 값을 모르면 비워두세요.<br />
                • 백준/프로그래머스 문제 그대로 복붙해도 됩니다.
              </div>
            </div>

            <!-- 오류 메시지 -->
            <div
              v-if="errorMessage"
              class="mt-2 bg-red-50 border border-red-200 text-red-700 px-3 py-2.5 rounded-xl text-xs md:text-sm flex gap-2 items-start"
              role="alert"
            >
              <span class="mt-0.5">⚠️</span>
              <div>
                <p class="font-semibold mb-0.5">오류</p>
                <p>{{ errorMessage }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 오른쪽: 결과 영역 -->
        <section
          class="bg-white/90 rounded-3xl border border-gray-100 shadow-[0_18px_50px_rgba(15,23,42,0.04)] p-5 sm:p-6 md:p-7 min-h-[260px] flex flex-col"
        >
          <div class="mb-4 flex items-center justify-between">
            <h2 class="text-lg md:text-xl font-semibold text-gray-900">
              분석 결과
            </h2>
            <span
              class="text-[11px] text-gray-400"
            >
              결과는 오른쪽에 정리해서 보여줘요
            </span>
          </div>

          <!-- 결과 없을 때 플레이스홀더 -->
          <div
            v-if="!analysisResult"
            class="flex-1 flex flex-col items-center justify-center text-center text-gray-400 text-sm md:text-base"
          >
            <p class="mb-1">왼쪽에 문제를 붙여넣고 <span class="font-semibold text-emerald-500">[분석하기]</span>를 눌러주세요.</p>
            <p class="text-xs text-gray-400">
              시간 복잡도, 추천 알고리즘, AI 설명을 한 번에 보여드립니다.
            </p>
          </div>

          <!-- 결과 있을 때 -->
          <div v-else class="flex-1 space-y-5 overflow-y-auto pr-1">
            <!-- 종합 분석 -->
            <section>
              <h3 class="text-sm font-semibold text-gray-800 mb-2">종합 분석</h3>
              <div class="border border-gray-100 rounded-2xl bg-gray-50/80 p-3.5 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                {{ analysisResult.summary }}
              </div>
            </section>

            <!-- AI 추가 설명 -->
            <section v-if="analysisResult.aiExplanation">
              <h3 class="text-sm font-semibold text-gray-800 mb-2">AI 추가 설명</h3>
              <div class="border border-emerald-50 rounded-2xl bg-emerald-50/60 p-3.5 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                {{ analysisResult.aiExplanation }}
              </div>
            </section>

            <!-- 허용 시간 복잡도 -->
            <section>
              <h3 class="text-sm font-semibold text-gray-800 mb-2">
                예상 시간 복잡도
              </h3>
              <div class="border border-emerald-100 rounded-2xl bg-white p-3.5 flex items-start gap-3">
                <div
                  class="px-3 py-2 rounded-xl bg-emerald-500 text-white text-xs font-semibold inline-flex items-center"
                >
                  {{ analysisResult.allowedComplexity }}
                </div>
                <p class="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {{ analysisResult.allowedExplanation }}
                </p>
              </div>
            </section>

            <!-- 추천 알고리즘 -->
            <section>
              <h3 class="text-sm font-semibold text-gray-800 mb-2">
                추천 알고리즘
              </h3>
              <div class="space-y-3">
                <div
                  v-for="algo in analysisResult.recommendedAlgorithms"
                  :key="algo.name"
                  class="border border-emerald-100 rounded-2xl bg-emerald-50/60 p-3.5"
                >
                  <div class="flex items-center justify-between mb-1.5">
                    <h4 class="text-sm font-bold text-emerald-800">
                      {{ algo.name }}
                    </h4>
                    <span class="text-[11px] text-emerald-700">
                      점수 {{ algo.finalScore }}
                    </span>
                  </div>
                  <ul class="list-disc list-inside space-y-0.5 text-xs sm:text-sm text-gray-700">
                    <li v-for="(msg, index) in algo.messages" :key="index">
                      {{ msg }}
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <!-- 제외된 알고리즘 -->
            <section v-if="analysisResult.droppedAlgorithms.length > 0">
              <h3 class="text-sm font-semibold text-gray-800 mb-2">
                시간 복잡도로 제외된 알고리즘
              </h3>
              <div class="space-y-3">
                <div
                  v-for="algo in analysisResult.droppedAlgorithms"
                  :key="algo.name"
                  class="border border-gray-100 rounded-2xl bg-gray-50 p-3.5 opacity-90"
                >
                  <div class="flex items-center justify-between mb-1.5">
                    <h4 class="text-sm font-semibold text-gray-700">
                      {{ algo.name }}
                    </h4>
                    <span class="text-[11px] text-gray-400">
                      점수 {{ algo.finalScore }}
                    </span>
                  </div>
                  <ul class="list-disc list-inside space-y-0.5 text-xs sm:text-sm text-gray-600">
                    <li v-for="(msg, index) in algo.messages" :key="index">
                      {{ msg }}
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>