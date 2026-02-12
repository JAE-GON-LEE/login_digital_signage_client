<template>
  <section class="certification conAll">
    <!-- 타이틀 -->
    <div class="certificationTop">
      <h2 class="certificationTitle">Certification</h2>
      <div class="certificationSubTitle">
        <p>
          주식회사 로진아이티는 다양한 인증을 통해 입증된 기술력과 신뢰를
          바탕으로,
        </p>
        <p>고객에게 보다 안정적이고 차별화된 서비스를 제공합니다.</p>
      </div>
    </div>

    <!-- 인증/특허 카드 -->
    <div class="certificationBottom">
      <div class="certificationCards">
        <div
          class="certificationCard"
          v-for="(cert, index) in certifications"
          :key="index"
        >
          <div class="certImg">
            <img :src="cert.img" :alt="cert.title" />
          </div>
          <div class="certText">
            <p>{{ cert.title }}</p>
            <p v-if="cert.subtitle">{{ cert.subtitle }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const certifications = [
  {
    title: "특허증",
    subtitle: "[동영상 광고 표시장치]",
    img: "/image/about/certification1.png",
  },
  {
    title: "특허증",
    subtitle: "[멀티 센싱 및 비전 인식을 통한 근손실 진단 시스템]",
    img: "/image/about/certification2.png",
  },
  {
    title: "특허증",
    subtitle: "[복수의 동작 모드에서 동작되는 스마트 미러 장치]",
    img: "/image/about/certification3.png",
  },
  { title: "벤처기업확인서", img: "/image/about/certification4.png" },
  { title: "기업부설연구소 인정서", img: "/image/about/certification5.png" },
  {
    title: "IGC 품질경영시스템 인증서",
    img: "/image/about/certification6.png",
  },
  { title: "비디오물제작업 신고증", img: "/image/about/certification7.png" },
  {
    title: "산업디자인전문회사 신고확인증",
    img: "/image/about/certification8.png",
  },
  { title: "사업자등록증", img: "/image/about/certification9.png" },
  { title: "중소기업 확인서", img: "/image/about/certification10.png" },
  { title: "옥외광고사업 등록증", img: "/image/about/certification11.png" },
  {
    title: "소프트웨어사업자 일반 현황 관리확인서",
    img: "/image/about/certification12.png",
  },
];
</script>

<style scoped>
.certification {
  padding: 120px 20px;
  box-sizing: border-box;
  text-align: center;
}

.certificationTop {
  margin-bottom: 40px;
}

.certificationTitle {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.certificationSubTitle p {
  font-size: 1.125rem;
  line-height: 1.6;
  margin: 4px 0;
}

/* 카드 영역 */
.certificationBottom {
  display: flex;
  justify-content: center;
}

.certificationCards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  max-width: 1200px;
  width: 100%;
}

.certificationCard {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  box-sizing: border-box;
  background: transparent;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition:
    transform 0.4s ease,
    box-shadow 0.4s ease;
  cursor: pointer;
}

.certificationCard:hover {
  transform: scale(3);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
  z-index: 10;
}

.certImg {
  width: 100%;
  text-align: center;
  margin-bottom: 12px;
}

.certImg img {
  width: 100%;
  height: 180px;
  object-fit: contain;
  transition: transform 0.4s ease;
}

.certificationCard:hover .certImg img {
  transform: scale(1.1);
}

.certText p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.4;
  text-align: center;
}

.certText p:first-child {
  font-weight: 600;
  color: #fff;
}

/* 모바일 대응 */
@media (max-width: 1024px) {
  .certificationCards {
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 16px;
  }

  .certImg img {
    height: 140px;
  }

  .certText p {
    font-size: 0.85rem;
  }
}
</style>
