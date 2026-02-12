<template>
  <section class="Edge conAll">
    <!-- 타이틀 -->
    <div class="EdgeTop">
      <div class="EdgeTitle">
        <p>Our Edge</p>
      </div>
      <div class="EdgeSubTitle">
        <p>
          축적된 경험과 전략, 검증된 노하우와 깊이 있는 분석을 바탕으로 고객에게
          차별화된 가치를 제공하며,
        </p>
        <p>
          전략과 전문성, 차별성으로 완성된 경쟁력을 통해 고객의 성공을 이끄는
          신뢰할 수 있는 파트너가 되겠습니다.
        </p>
      </div>
    </div>

    <!-- 강점 카드 -->
    <div class="EdgeBottom">
      <div class="EdgeBottomCon" v-for="(edge, index) in edges" :key="index">
        <div class="EdgeBottomConNum">
          <p>{{ index + 1 < 10 ? "0" + (index + 1) : index + 1 }}</p>
        </div>

        <div class="EdgeBottomConContent">
          <div class="EdgeBottomConImg">
            <img :src="edge.img" :alt="edge.alt" />
          </div>

          <div class="EdgeBottomConTextAll">
            <div class="EdgeBottomConTitleE">
              <p>{{ edge.titleE }}</p>
            </div>
            <div class="EdgeBottomConTitleK">
              <p>{{ edge.titleK }}</p>
            </div>
            <div class="EdgeBottomConText">
              <p v-for="(line, i) in edge.textLines" :key="i">{{ line }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const edges = [
  {
    titleE: "Strategy",
    titleK: "전략",
    img: "/image/about/1.gif",
    alt: "전략 gif",
    textLines: [
      "고객사의 가치와 철학을 깊이 이해하는 것에서 출발하여,",
      "함께 고민하고 소통하는 과정을 통해",
      "고객의 비전이 현실로 구현될 수 있도록 최선을 다합니다.",
    ],
  },
  {
    titleE: "Expertise",
    titleK: "노하우",
    img: "/image/about/2.gif",
    alt: "노하우 gif",
    textLines: [
      "숙련된 각 분야의 전문 인력이 시장의 요구와 흐름을 분석하여",
      "최적의 솔루션을 제시함으로써, 고객사는 안정적이고",
      "완성도 높은 프로젝트를 수행할 수 있습니다.",
    ],
  },
  {
    titleE: "Distinction",
    titleK: "차별성",
    img: "/image/about/3.gif",
    alt: "차별성 gif",
    textLines: [
      "고객사의 아이디어를 구체화·고도화하는",
      "기획을 바탕으로, 제작부터 수정·유지보수까지",
      "책임지는 원스톱 맞춤형 서비스를 제공합니다.",
    ],
  },
];
</script>

<style scoped>
.Edge {
  padding: 120px 20px;
}

/* 타이틀 */
.EdgeTop {
  text-align: center;
  margin-bottom: 60px;
}

.EdgeTitle p {
  font-size: 4rem;
  font-weight: 700;
  line-height: 1.2;
}

.EdgeSubTitle {
  padding-top: 20px;
}

.EdgeSubTitle p {
  font-size: 1.125rem;
  line-height: 1.6;
}

/* 카드 전체 */
.EdgeBottom {
  display: flex;
  justify-content: center;
  gap: 32px;
  flex-wrap: nowrap; /* PC: 한 줄 */
  overflow-x: auto;
  padding-bottom: 20px;
  scrollbar-width: thin;
}

/* 카드 개별 */
.EdgeBottomCon {
  flex: 0 0 30%;
  min-width: 280px;
  max-width: 350px;
  border: 1px solid #7f7f7f;
  padding: 12px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.3s ease;
  background: transparent;
}

.EdgeBottomCon:hover {
  transform: translateY(-10px);
}

/* 카드 번호 */
.EdgeBottomConNum p {
  font-size: 3rem;
  font-weight: 700;
  color: #4c4c4c;
  margin-bottom: 16px;
}

/* 카드 내부 콘텐츠 (세로 배치) */
.EdgeBottomConContent {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.EdgeBottomConImg {
  width: 100%;
  text-align: center;
  margin-bottom: 20px;
}

.EdgeBottomConImg img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.EdgeBottomConTextAll {
  text-align: center;
}

.EdgeBottomConTitleE p {
  font-size: 1rem;
  font-weight: 500;
  color: #4bbdc9;
  margin-bottom: 4px;
}

.EdgeBottomConTitleK p {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.EdgeBottomConText p {
  font-size: 0.85rem;
  font-weight: 300;
  margin: 4px 0;
}

/* ------------------- 1024px 이하 대응 ------------------- */
@media (max-width: 1024px) {
  .EdgeSubTitle p {
    max-width: 320px; /* 폭 제한 */
    font-size: 1rem; /* 조금 작게 조절 */
    line-height: 1.5;
  }

  .EdgeBottom {
    flex-direction: column; /* 카드 세로로 쌓기 */
    gap: 32px;
    overflow-x: visible; /* 스크롤 제거 */
  }

  .EdgeBottomCon {
    flex: 1 1 auto;
    width: 100%;
    max-width: 600px;
    margin: 0 auto;
  }

  /* 카드 내부 콘텐츠 세로 유지 */
  .EdgeBottomConContent {
    flex-direction: column;
    align-items: center;
  }

  .EdgeBottomConImg {
    width: 60%;
    margin-bottom: 16px;
  }

  .EdgeBottomConTextAll {
    width: 100%;
    text-align: center;
  }

  .EdgeBottomConTitleE p {
    font-size: 1rem;
  }

  .EdgeBottomConTitleK p {
    font-size: 1.25rem;
  }

  .EdgeBottomConText p {
    font-size: 1rem;
  }
}
</style>
