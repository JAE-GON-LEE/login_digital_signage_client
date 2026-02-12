<template>
  <section class="service">
    <div class="service-inner">
      <!-- LEFT -->
      <div class="service-left">
        <p class="eyebrow">SERVICE</p>
        <h2 class="title">
          다양한 프로젝트 경험을 바탕으로,<br />
          차별화된 맞춤형 서비스를 제공합니다.
        </h2>

        <RouterLink to="/about" class="cta">
          <span>All Service</span>
          <img src="/image/arrow.png" alt="" />
        </RouterLink>
      </div>

      <!-- RIGHT -->
      <div class="service-right">
        <div class="swiper-clip">
          <Swiper
            :modules="[Mousewheel, FreeMode]"
            slides-per-view="auto"
            :space-between="16"
            grab-cursor
            free-mode
            :mousewheel="{ forceToAxis: true, releaseOnEdges: true }"
            :breakpoints="{
              0: { freeMode: false },
              1024: { freeMode: true },
            }"
          >
            <SwiperSlide
              v-for="item in services"
              :key="item.title"
              class="slide"
            >
              <article class="card">
                <div
                  class="image"
                  :style="{ backgroundImage: `url(${item.img})` }"
                />
                <div class="text">
                  <strong>{{ item.title }}</strong>
                  <span>{{ item.en }}</span>
                </div>
              </article>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue";
import { Mousewheel, FreeMode } from "swiper/modules";

interface Service {
  title: string;
  en: string;
  img: string;
}

const services: Service[] = [
  {
    title: "제품 기획",
    en: "Product Planning",
    img: "/image/main/productPlanning.png",
  },
  { title: "디자인", en: "Design", img: "/image/main/design.png" },
  { title: "설계", en: "Planning", img: "/image/main/planning.png" },
  { title: "제작·시공", en: "Production", img: "/image/main/production.png" },
  { title: "유지보수", en: "Maintenance", img: "/image/main/maintenance.png" },
];
</script>

<style scoped>
/* 🔥 페이지 가로 스크롤 방지 */
.service {
  padding: 160px 0;
  background: #000;
  color: #fff;
  overflow-x: hidden;
}

.service-inner {
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  gap: 80px;
}

/* LEFT */
.service-left {
  width: 490px;
  flex-shrink: 0;
}

.eyebrow {
  font-size: 14px;
  letter-spacing: 0.2em;
  color: #777;
  margin-bottom: 16px;
}

.title {
  font-size: 32px;
  line-height: 1.4;
  margin-bottom: 40px;
}

.cta {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  text-decoration: none;
  font-weight: 600;
}

.cta img {
  width: 18px;
  transition: transform 0.3s;
}

.cta:hover img {
  transform: translateX(6px);
}

/* RIGHT */
.service-right {
  flex: 1;
  min-width: 0; /* 🔥 Swiper 필수 */
}

/* Swiper 기본 border / outline / shadow 제거 */
.swiper,
.swiper * {
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
}

/* slide 포커스 / active 상태 제거 */
.swiper-slide {
  background: transparent !important;
}

/* Swiper */
.swiper-clip {
  overflow: hidden;
}

.slide {
  flex: 0 0 280px;
}

/* CARD */
.card {
  width: 280px;
  background: #111;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-8px);
}

.image {
  height: 200px;
  background-size: cover;
  background-position: center;
}

.text {
  padding: 20px;
}

.text strong {
  display: block;
  margin-bottom: 6px;
}

.text span {
  font-size: 13px;
  color: #aaa;
}

/* MOBILE */
@media (max-width: 1024px) {
  .service {
    padding: 120px 20px;
  }

  .service-inner {
    flex-direction: column;
    gap: 48px;
  }

  .service-left {
    width: 100%;
  }

  .slide,
  .card {
    width: 240px;
    flex-basis: 240px;
  }
}
</style>
