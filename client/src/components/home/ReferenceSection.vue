<template>
  <section class="reference-section">
    <div class="reference-inner">
      <!-- LEFT -->
      <div class="reference-left">
        <p class="eyebrow">REFERENCE</p>
        <h2 class="headline">
          다양한 프로젝트 경험을 바탕으로,<br />
          차별화된 맞춤형 서비스를 제공합니다.
        </h2>
        <RouterLink to="/reference" class="reference-link">
          <span>All Reference</span>
          <img src="/image/arrow.png" alt="" />
        </RouterLink>
      </div>

      <!-- RIGHT -->
      <div class="reference-right">
        <!-- PC Swiper -->
        <Swiper
          v-if="isDesktop"
          :modules="[Mousewheel, Autoplay]"
          :loop="true"
          :speed="800"
          :autoplay="{ delay: 3000, disableOnInteraction: false }"
          :breakpoints="{
            1025: {
              direction: 'vertical',
              slidesPerView: 3,
              spaceBetween: 60,
              centeredSlides: true,
              mousewheel: true,
            },
          }"
          class="reference-swiper"
        >
          <SwiperSlide v-for="(item, index) in references" :key="item.title">
            <div
              class="gallery-card"
              :class="{ 'even-slide': index % 2 !== 0 }"
            >
              <img :src="item.image" :alt="item.title" />
              <div class="overlay">
                <div class="overlay-text">
                  <h3>{{ item.title }}</h3>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        <!-- 모바일 Grid -->
        <div v-else class="grid-mobile">
          <div
            v-for="item in references"
            :key="item.title"
            class="gallery-card"
          >
            <img :src="item.image" :alt="item.title" />
            <div class="info">
              <h3>{{ item.title }}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watchEffect } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Mousewheel, Autoplay } from "swiper/modules";

const references = [
  {
    title: "서울역 광장 미디어월",
    image: "/image/main/reference1.png",
  },
  {
    title: "청도시장 상상마루",
    image: "/image/main/reference2.png",
  },
  {
    title: "미디어 터널",
    image: "/image/main/reference3.png",
  },
  {
    title: "큰고개 오거리",
    image: "/image/main/reference4.png",
  },
  { title: "3단 큐브", image: "/image/main/reference5.png" },
  { title: "녹향", image: "/image/main/reference6.png" },
  {
    title: "공복문 청년창업 클러스터",
    image: "/image/main/reference7.png",
  },
  {
    title: "아나몰픽 큐브",
    image: "/image/main/reference8.png",
  },
];

const width = ref(window.innerWidth);
const handleResize = () => (width.value = window.innerWidth);

onMounted(() => window.addEventListener("resize", handleResize));
onBeforeUnmount(() => window.removeEventListener("resize", handleResize));

const isDesktop = ref(width.value > 1024);
watchEffect(() => {
  isDesktop.value = width.value > 1024;
});
</script>

<style scoped>
.reference-section {
  background: #000;
  color: #fff;
  padding: 200px 20px;
  overflow: hidden;
}

.reference-inner {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 120px;
  align-items: center;
}

.reference-left {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.reference-left a {
  text-decoration: none;
}

.reference-left a span {
  color: #fff;
}

.eyebrow {
  font-size: 13px;
  letter-spacing: 2px;
  opacity: 0.6;
  margin-bottom: 24px;
}

.headline {
  font-size: 32px;
  line-height: 1.35;
  font-weight: 500;
  margin-bottom: 40px;
}

.reference-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-weight: 500;
}

.reference-link img {
  transition: transform 0.3s ease;
}

.reference-link:hover img {
  transform: translateX(6px);
}

.reference-right {
  position: relative;
}

/* Swiper 기본 스타일 제거 */
.reference-swiper,
.reference-swiper * {
  background: none !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
}

.reference-swiper {
  width: 100%;
  height: 700px;
  overflow: hidden;
}

/* Gallery 카드 */
.gallery-card {
  position: relative;
  width: 100%;
  max-width: 380px;
  aspect-ratio: 1/1;
  overflow: hidden;
  border-radius: 20px;
  margin-bottom: 20px;
  transition: transform 0.3s ease;
}

.gallery-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

/* PC hover */
@media (min-width: 1025px) {
  .gallery-card:hover img {
    transform: scale(1.3);
  }
}

/* Overlay */
.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
  transition: background 0.3s ease;
}

.overlay-text {
  color: #fff;
  text-align: center;
  font-weight: 800;
  font-size: 24px;
  z-index: 2;
  -webkit-text-stroke: 0.8px #333; /* 외곽선 두께/색 */
}

.gallery-card:hover .overlay {
  background: rgba(0, 0, 0, 0.8);
}

/* Swiper 지그재그 배치 */
:deep(.swiper-slide) {
  opacity: 0.7;
  transform: scale(0.9);
  z-index: 1;
  transition: all 0.5s ease;
  position: relative;
  margin-left: 0;
}

:deep(.swiper-slide:nth-child(even) .gallery-card) {
  margin-left: 240px; /* 짝수는 오른쪽으로 이동 */
}

:deep(.swiper-slide-active) {
  opacity: 1;
  transform: scale(1);
  z-index: 2;
}

:deep(.swiper-slide-prev),
:deep(.swiper-slide-next) {
  opacity: 0.7;
  transform: scale(0.9);
  z-index: 1;
}

:deep(.swiper-slide:hover) {
  z-index: 3;
}

/* 모바일 Info overlay */
.info {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 28px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.85), transparent);
  border-radius: 0 0 20px 20px;
}

/* 모바일 그리드 */
.grid-mobile {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  justify-items: center;
}

/* 반응형 */
@media (max-width: 1024px) {
  .reference-inner {
    grid-template-columns: 1fr;
    gap: 80px;
  }
  .headline {
    font-size: 28px;
  }
  .reference-swiper {
    display: none;
    height: auto;
  }
}
</style>
