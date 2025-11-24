<h1>코딩테스트 알고리즘 추천 서비스</h1>

<h2>1. 프로젝트 설명</h2>
<p>
  Algorithm Advisor는 코딩테스트 문제를 입력하면 문제의 성격과 입력 크기를 분석해
  <b>적합한 알고리즘을 추천하고 그 이유를 설명해주는 Kotlin(Ktor) + Vue.js 기반 서비스</b>입니다.
  백엔드는 알고리즘 분석 및 추천 로직을 담당하고,
  프론트엔드는 사용자가 문제를 입력하고 결과를 확인할 수 있는 UI를 제공합니다.
  AI(OpenAI API)는 알고리즘 태그 예측 및 설명 생성 과정에서 사용됩니다.
</p>

<h2>2. 프로젝트 기능</h2>
<ul>
  <li><b>문제 분석 요청 / 입력 UI 제공 (프론트엔드)</b></li>
  <li><b>AI 기반 알고리즘 태그 예측</b> (GPT 활용)</li>
  <li><b>시간복잡도 기반 필터링 및 점수 계산</b></li>
  <li><b>추천 알고리즘 + 제외된 알고리즘 분석 제공</b></li>
  <li><b>추천 이유/요약 문장 생성</b></li>
  <li><b>전체 결과를 JSON으로 반환 후 UI에 표시</b></li>
</ul>

<hr/>

<h2>3. 백엔드 주요 파일 및 역할 (Kotlin / Ktor)</h2>

```
.
├── App.vue
├── assets
│   └── tailwind.css
├── main.js
├── router
│   └── index.js
├── stores
│   └── counter.js
└── views
    ├── AnalysisView.vue
    └── HomeView.vue
```

<h3>📂 main/kotlin</h3>
<ul>
  <li><b>Application.kt</b><br/>Ktor 서버 진입점. 플러그인 설치 & Controller 연결.</li>

  <li><b>controller/ProblemAnalyzeController.kt</b><br/>
    /analyze API 엔드포인트 정의. 요청 수신 → 서비스 호출 → 응답 반환.
  </li>

  <li><b>domain/AlgorithmCatalog.kt</b><br/>알고리즘 기본 정보(카탈로그) 정의.</li>

  <li><b>domain/AlgorithmModels.kt</b><br/>AlgorithmInfo, AlgorithmResult, AnalyzeResponse 등 DTO 모음.</li>

  <li><b>HTTP.kt</b><br/>HTTP 공통 설정(상태코드, 응답 포맷).</li>

  <li><b>Routing.kt</b><br/>라우팅 등록 분리. Controller 라우트를 모아 연결.</li>

  <li><b>service/AiAlgorithmPredictService.kt</b><br/>GPT 호출 → 알고리즘 태그 예측.</li>

  <li><b>service/AiExplanationService.kt</b><br/>GPT 호출 → 추천 이유/설명 생성.</li>

  <li><b>service/ProblemAnalyzeService.kt</b><br/>
    핵심 로직. 입력 크기 기반 시간복잡도 추정 → AI 예측 결과와 병합해 추천/제외 결정.
  </li>
</ul>

<h3>📂 main/resources</h3>
<ul>
  <li><b>application.yaml</b><br/>서버 설정 파일(포트, 환경 변수 등).</li>
  <li><b>logback.xml</b><br/>로깅 설정.</li>
  <li><b>openapi/documentation.yaml</b><br/>OpenAPI(Swagger) 문서 정의.</li>
</ul>

<h3>📂 test/kotlin</h3>
<ul>
  <li><b>ApplicationTest.kt</b><br/>서버/라우팅 기본 테스트.</li>
  <li><b>AiAlgorithmPredictServiceTest.kt</b><br/>태그 예측 서비스 테스트.</li>
  <li><b>AiExplanationServiceTest.kt</b><br/>설명 생성 테스트.</li>
  <li><b>ProblemAnalyzeServiceTest.kt</b><br/>시간복잡도 필터링 및 추천 로직 테스트.</li>
</ul>

<hr/>

<h2>5. 전체 구조 요약</h2>
<p>
  Kotlin(Ktor) 백엔드가 시간복잡도 분석 및 AI 연동을 담당하고,
  Vue 프론트엔드가 이를 입력/출력하는 UI를 제공하는 구조입니다.
  두 시스템이 REST API로 연결되어 전체 알고리즘 추천 흐름이 완성됩니다.
</p>
