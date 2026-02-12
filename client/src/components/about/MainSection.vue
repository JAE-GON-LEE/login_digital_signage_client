<template>
  <section class="main conAll">
    <!-- 상단 비디오 배경 + 타이틀 -->
    <div class="mainTop">
      <div class="mainTopBg">
        <video
          width="320"
          height="540"
          muted
          loop
          playsinline
          autoplay
          webkit-playsinline
        >
          <source src="/video/about.mp4" type="video/mp4" />
        </video>
      </div>
      <div class="mainTopTitle">
        <p>
          Pioneering Display<br />
          Innovation
        </p>
      </div>
    </div>

    <!-- 중간 빈 영역 (디자인 목적) -->
    <div class="mainMid"></div>

    <!-- 하단 소개 문구 -->
    <div class="mainBottom">
      <p>
        주식회사 로진아이티는 디지털 사이니지 전문 기업으로 초기 기획부터 시공에
        이르기까지
      </p>
      <p>고객사의 니즈에 기반한 프로젝트의 시작과 끝을 함께합니다.</p>
    </div>
  </section>
</template>

<script setup>
// 현재는 특별한 JS 로직 없음
</script>

<style scoped>
/* 섹션 기본 스타일 */
.main {
  padding-top: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mainTop {
  position: relative;
  width: 100%;
  height: auto;
  overflow: hidden;
}

.mainTopBg video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.mainTopTitle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  text-align: center;
  font-size: 2.5rem;
  font-weight: bold;
}

.mainBottom {
  text-align: center;
  padding: 40px 20px;
  font-size: 1.2rem;
  line-height: 1.6;
}
</style>
