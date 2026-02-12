<template>
  <section class="hero">
    <Transition name="hero-fade" mode="out-in">
      <div class="hero-content" :key="currentIndex">
        <!-- 🎨 Color Glow (TEXT BACKGROUND) -->
        <div
          class="color-change-2x"
          :style="{ background: current.color }"
        ></div>

        <p class="hero-top">{{ current.top }}</p>

        <h1 class="hero-title" v-html="current.title"></h1>

        <p class="hero-bottom" v-html="current.bottom"></p>
      </div>
    </Transition>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

const DURATION = 5000;

const slides = [
  {
    top: "주식회사 로진아이티는",
    title: "Lighting Ideas.<br />Building Displays.",
    bottom: "고객사의 니즈에 기반한<br />프로젝트의 시작과 끝을 함께합니다.",
    color: `
      radial-gradient(
        circle at center,
        rgba(106,17,203,0.9),
        rgba(0,210,255,0.8),
        rgba(0,0,0,0.2) 70%
      )
    `,
  },
  {
    top: "Making our clients' ideas come true",
    title: "LOGINIT Co., Ltd.",
    bottom:
      "We accompany you from start to finish on<br />projects based on your needs.",
    color: `
      radial-gradient(
        circle at center,
        rgba(255,74,0,0.9),
        rgba(255,140,0,0.8),
        rgba(0,0,0,0.2) 70%
      )
    `,
  },
];

const currentIndex = ref(0);
const current = computed(() => slides[currentIndex.value]);

let timer;

onMounted(() => {
  timer = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % slides.length;
  }, DURATION);
});

onUnmounted(() => clearInterval(timer));
</script>

<style scoped>
/* ================= Hero Layout ================= */
.hero {
  position: relative;
  height: 100vh;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* ================= Content ================= */
.hero-content {
  position: relative;
  text-align: center;
  padding: 0 5%;
  max-width: 1200px;
  color: #fff;
  z-index: 2;
}

/* ================= Color Glow ================= */
.color-change-2x {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 140%;
  height: 140%;
  transform: translate(-50%, -50%);
  z-index: -1;

  filter: blur(160px);
  opacity: 0.65;

  animation: glow-pulse 5s ease-in-out infinite;
}

.hero {
  overflow: visible;
}

/* ================= Text ================= */
.hero-top {
  font-size: clamp(18px, 2vw, 22px); /* 🔥 기존 14px → 확 키움 */
  font-weight: 500;
  letter-spacing: 0.04em; /* 너무 벌어지지 않게 */
  color: #ddd;
  margin-bottom: 20px;
}

.hero-title {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 24px;
}

.hero-bottom {
  font-size: 16px;
  color: #ccc;
  line-height: 1.6;
}

/* ================= Transition ================= */
.hero-fade-enter-active,
.hero-fade-leave-active {
  transition:
    opacity 0.8s ease,
    transform 0.8s ease;
}

.hero-fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.hero-fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* ================= Glow Animation ================= */
@keyframes glow-pulse {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.55;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.08);
    opacity: 0.75;
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.55;
  }
}

/* ================= Mobile ================= */
@media (max-width: 1024px) {
  .hero-content {
    text-align: center;
  }
}
</style>
