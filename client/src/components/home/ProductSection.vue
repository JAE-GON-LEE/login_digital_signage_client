<template>
  <section class="product-section conAll">
    <!-- TITLE -->
    <header class="product-header">
      <p class="eyebrow">PRODUCT</p>
      <h2 class="headline">
        신뢰할 수 있는 기술로,<br />
        놀라운 디스플레이를 제공합니다.
      </h2>
    </header>

    <!-- LIST -->
    <div class="product-list">
      <article
        v-for="(item, index) in products"
        :key="item.title"
        class="product-item"
        :class="{ reverse: index % 2 === 1 }"
        ref="items"
      >
        <!-- IMAGE -->
        <div class="product-media">
          <img :src="item.image" :alt="item.title" />
        </div>

        <!-- CONTENT -->
        <div class="product-content">
          <h3 class="product-title">{{ item.title }}</h3>

          <p v-for="(line, i) in item.desc" :key="i" class="product-desc">
            {{ line }}
          </p>

          <RouterLink :to="item.link" class="product-link">
            <span>All {{ item.title }}</span>
            <img src="/image/arrow.png" alt="" />
          </RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";

const items = ref([]);

const products = [
  {
    title: "INDOOR",
    image: "/image/main/productIndoor.png",
    link: "/product/indoor",
    desc: [
      "실내 환경에 최적화된 고화질 디지털 화면으로",
      "가까운 거리에서도 선명한 화질을 제공합니다.",
      "얇고 가벼운 구조로 설치와 유지보수가 간편합니다.",
    ],
  },
  {
    title: "OUTDOOR",
    image: "/image/main/productOutdoor.png",
    link: "/product/outdoor",
    desc: [
      "옥외 환경에서도 선명한 화면을 구현하는",
      "고휘도 디스플레이 솔루션이며",
      "강한 햇빛과 악천후에도 안정적인 성능을 제공합니다.",
    ],
  },
  {
    title: "CUSTOMIZE",
    image: "/image/main/productCustomize.png",
    link: "/product/customize",
    desc: [
      "공간과 용도에 맞춰 자유롭게 설계되는",
      "맞춤형 디스플레이 솔루션으로",
      "실내외 어디든 적용 가능합니다.",
    ],
  },
];

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );

  items.value.forEach((el) => observer.observe(el));
});
</script>

<style scoped>
.product-section {
  padding: 180px 0;
}

.conAll {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 40px;
}

.product-header {
  text-align: center;
  margin-bottom: 120px;
}

.headline {
  font-size: 32px;
  line-height: 1.3;
}

/* LIST */
.product-list {
  display: flex;
  flex-direction: column;
  gap: 160px;
  max-width: 1440px;
}

/* ITEM */
.product-item {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  align-items: center;
  gap: 80px;
  color: #fff;
  transform: translateY(60px);
  transition:
    opacity 0.8s ease,
    transform 0.8s ease;
}

.product-item a {
  text-decoration: none;
}

.product-item a span {
  color: #fff;
  text-decoration: none;
}

.product-item.active {
  opacity: 1;
  transform: translateY(0);
}

.product-item.reverse {
  grid-template-columns: 1fr 1.2fr;
}

.product-item.reverse .product-media {
  order: 2;
}

/* IMAGE */
.product-media {
  overflow: hidden;
  border-radius: 24px;
}

.product-media img {
  width: 100%;
  transform: scale(1.1);
  transition: transform 1.2s ease;
}

.product-item.active img {
  transform: scale(1);
}

/* CONTENT */
.product-title {
  font-size: 32px;
  margin-bottom: 24px;
}

.product-desc {
  line-height: 1.8;
  color: #777;
}

/* LINK */
.product-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-top: 32px;
  font-weight: 500;
}

.product-link img {
  transition: transform 0.3s ease;
}

.product-link:hover img {
  transform: translateX(6px);
}
</style>
