<template>
  <section class="workSection conAll">
    <div class="workTitleArea">
      <h2 class="workTitle">We Are Work</h2>
      <div class="workSubTitle">
        <p>디지털 사이니지 전문 기업으로서 초기 기획에서부터</p>
        <p>
          시스템 개발, 제품 디자인, 기구 설계, 가공 및 제작, 시공에 이르기까지
        </p>
        <p>전체 공정을 원스톱 서비스합니다.</p>
      </div>
    </div>

    <div class="workCards">
      <div class="workCard" v-for="(work, index) in works" :key="index">
        <div class="cardHeader">
          <span class="cardNum">{{
            index + 1 < 10 ? "0" + (index + 1) : index + 1
          }}</span>
          <div class="cardTitle">
            <p class="titleK">{{ work.titleK }}</p>
            <p class="titleE">{{ work.titleE }}</p>
          </div>
        </div>
        <div class="cardImg">
          <img :src="work.img" :alt="work.titleK" />
        </div>
        <div class="cardText">
          <p v-for="(line, i) in work.textLines" :key="i">{{ line }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const works = [
  {
    titleK: "제품 기획",
    titleE: "Product Planning",
    img: "/image/about/about1.png",
    textLines: [
      "고객의 요구사항과 설치 환경,",
      "목적에 따른 활용 방향을 면밀히 분석하여",
      "최적화된 디지털 사이니지 제품을 기획합니다.",
      "현장 여건과 운영 방식까지 고려한",
      "체계적인 계획을 수립합니다.",
    ],
  },
  {
    titleK: "디자인",
    titleE: "Design",
    img: "/image/about/about2.png",
    textLines: [
      "브랜드 아이덴티티를 반영하고",
      "시각적인 임팩트를 극대화할 수 있는",
      "디자인을 제안합니다.",
      "사이니지가 설치될 공간과",
      "사용자 동선을 고려하여,",
      "직관적이면서도 세련된 그래픽 및",
      "레이아웃을 구현합니다.",
    ],
  },
  {
    titleK: "설계",
    titleE: "Planning",
    img: "/image/about/about3.png",
    textLines: [
      "디지털 사이니지에 필요한 구조적 안정성과",
      "기술적 완성도를 확보하기 위해",
      "상세한 도면과 시스템 설계를 진행합니다.",
      "전기 배선, 통신 장비, 제어 시스템 등",
      "각 요소를 정밀하게 설계하여",
      "효율적인 운영이 가능하도록 합니다.",
    ],
  },
  {
    titleK: "제작시공",
    titleE: "Production",
    img: "/image/about/about4.png",
    textLines: [
      "설계 도면을 바탕으로 LED 조형물, 캐비넷,",
      "시설물 등을 제작하고,",
      "전문 시공팀이 현장 상황에 맞춰 정밀하게",
      "설치를 진행합니다.",
      "모든 공정은 안전성과 품질을",
      "최우선으로 하여 관리됩니다.",
    ],
  },
  {
    titleK: "유지보수",
    titleE: "Maintenance",
    img: "/image/about/about5.png",
    textLines: [
      "설치 후에도 안정적인 운영이 지속될 수 있도록",
      "정기적인 점검과 신속한 유지보수",
      "서비스를 제공합니다.",
      "문제 발생 시 빠른 대응이 가능하도록",
      "체계적인 지원 시스템을 갖추고 있습니다.",
    ],
  },
];
</script>

<style scoped>
.workSection {
  padding: 120px 20px;
  box-sizing: border-box;
  text-align: center;
}

/* 타이틀 영역 */
.workTitleArea {
  margin-bottom: 40px;
}

.workTitle {
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.workSubTitle p {
  font-size: 1.125rem;
  line-height: 1.6;
  margin: 4px 0;
}

/* 카드 영역 - PC용 Grid */
.workCards {
  display: grid;
  grid-template-columns: repeat(3, 280px); /* 위 3개 */
  grid-template-rows: auto auto; /* 2줄 */
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
}

/* 아래줄 2개 중앙 정렬 */
.workCards > .workCard:nth-child(4) {
  justify-self: end;
}

.workCards > .workCard:nth-child(5) {
  justify-self: start;
}

/* 카드 디자인 */
.workCard {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  box-sizing: border-box;
  background: transparent;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
  height: 100%; /* 높이 균일화 */
}

.workCard:hover {
  transform: translateY(-8px);
}

/* 카드 내용 영역 flex 분배 */
.cardHeader {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
  flex-shrink: 0;
}

.cardNum {
  font-size: 1.5rem;
  font-weight: 700;
  color: #4bbdc9;
}

.cardTitle .titleK {
  font-size: 1.2rem;
  font-weight: 600;
  color: #4bbdc9;
  margin: 0;
}

.cardTitle .titleE {
  font-size: 1rem;
  color: #555;
  margin: 0;
}

.cardImg {
  width: 100%;
  text-align: center;
  margin-bottom: 8px;
  flex-shrink: 0;
}

.cardImg img {
  max-width: 100%;
  max-height: 150px;
  object-fit: contain;
}

.cardText {
  flex-grow: 1; /* 텍스트 영역 늘려서 카드 높이 맞춤 */
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.cardText p {
  font-size: 0.8rem;
  line-height: 1.4;
  margin: 2px 0;
  text-align: center;
  overflow-wrap: break-word;
}

/* 모바일 대응 */
@media (max-width: 1024px) {
  .workTitle {
    font-size: 3rem;
    font-weight: 700;
    margin-bottom: 16px;
  }

  .workSubTitle p {
    font-size: 0.76rem;
    line-height: 1.6;
    margin: 4px 0;
  }
  .workCards {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .workCard {
    width: 90%;
    margin-bottom: 16px;
    height: auto; /* 모바일에서는 자유 높이 */
  }

  .cardImg img {
    max-height: 120px;
  }

  .cardText p {
    font-size: 0.85rem;
  }

  .cardNum {
    font-size: 1.2rem;
  }

  .cardTitle .titleK {
    font-size: 1rem;
  }

  .cardTitle .titleE {
    font-size: 0.9rem;
  }
}
</style>
