<template>
  <section class="intro" ref="sectionRef">
    <div class="intro-inner">
      <!-- Title -->
      <div class="intro-title">
        <h2>Why LOGINIT?</h2>
        <p>고객의 아이디어에 빛을 더해, 디스플레이로 구현합니다.</p>
      </div>

      <!-- Stats -->
      <div class="intro-stats">
        <div v-for="item in stats" :key="item.label" class="stat-item">
          <p class="stat-label">{{ item.label }}</p>
          <p class="stat-value">
            {{ item.current }}<span>{{ item.suffix }}</span>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const sectionRef = ref(null);
let observer = null;

const stats = ref([
  { label: "동종업계경력", target: 15, current: 0, suffix: "년+" },
  { label: "고객사", target: 120, current: 0, suffix: "개+" },
  { label: "프로젝트", target: 400, current: 0, suffix: "건+" },
]);

const animateCount = (item, duration = 800) => {
  let start = 0;
  const startTime = performance.now();

  const update = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    item.current = Math.floor(progress * item.target);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      item.current = item.target;
    }
  };

  requestAnimationFrame(update);
};

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        stats.value.forEach((item) => animateCount(item));
        observer.disconnect(); // ✅ 한 번만 실행
      }
    },
    { threshold: 0.4 },
  );

  if (sectionRef.value) observer.observe(sectionRef.value);
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>

<style scoped>
/* ================= Layout ================= */
.intro {
  padding: 140px 0;
  background: #000;
  color: #fff;
}

.intro-inner {
  width: 95%;
  max-width: 1200px;
  margin: 0 auto;
}

/* ================= Title ================= */
.intro-title {
  text-align: center;
  margin-bottom: 80px;
}

.intro-title h2 {
  font-size: clamp(28px, 4vw, 48px);
  font-weight: 700;
  margin-bottom: 16px;
}

.intro-title p {
  font-size: 16px;
  color: #aaa;
}

/* ================= Stats ================= */
.intro-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.stat-item {
  text-align: center;
}

.stat-label {
  font-size: 14px;
  color: #888;
  margin-bottom: 12px;
  letter-spacing: 0.1em;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
}

.stat-value span {
  font-size: 20px;
  margin-left: 4px;
  color: #aaa;
}

/* ================= Mobile ================= */
@media (max-width: 1024px) {
  .intro {
    padding: 100px 0;
  }

  .intro-stats {
    grid-template-columns: 1fr;
    gap: 48px;
  }
}
</style>
