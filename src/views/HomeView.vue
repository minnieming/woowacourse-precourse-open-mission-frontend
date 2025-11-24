<script setup>
import { ref } from 'vue';
import axios from 'axios';

const message = ref('...');
const errorMessage = ref('');

async function fetchData() {
  try {
    const response = await axios.get('http://localhost:8080/api/hello');
    message.value = response.data;
    errorMessage.value = '';
  } catch (error) {
    console.error('Error fetching data:', error);
    errorMessage.value = '백엔드 서버에 연결할 수 없습니다. 서버가 실행 중인지 확인하세요.';
    message.value = '데이터 로딩 실패';
  }
}
</script>

<template>
  <main class="max-w-6xl mx-auto p-8">
    <div class="bg-white p-8 rounded-lg shadow-md border border-gray-200 text-center">
      <h1 class="text-3xl font-bold text-gray-800 mb-2">
        연동 테스트 페이지
      </h1>
      <p class="text-gray-600 mb-8">
        이 페이지는 프론트엔드와 백엔드가 잘 연결되었는지 확인하기 위한 개발용 테스트 페이지입니다.
      </p>
      
      <div class="max-w-md mx-auto">
        <button
          @click="fetchData"
          class="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-all"
        >
          백엔드에서 데이터 가져오기
        </button>
        <div class="mt-6 p-6 bg-gray-50 rounded-lg min-h-[80px] flex items-center justify-center border">
          <p v-if="!errorMessage" class="text-lg text-green-600 font-mono">
            {{ message }}
          </p>
          <p v-if="errorMessage" class="text-lg text-red-600 font-mono">
            {{ errorMessage }}
          </p>
        </div>
      </div>
    </div>
  </main>
</template>