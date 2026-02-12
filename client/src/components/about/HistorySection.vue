<template>
  <section class="history conAll">
    <!-- 타이틀 -->
    <div class="historyTop">
      <h2 class="historyTitle">History</h2>
      <div class="historySubTitle">
        <p>
          끊임없는 도전과 성장의 시간은 오늘의 신뢰를 만들어낸 기반이
          되었습니다.
        </p>
        <p>
          우리는 그 경험을 바탕으로, 앞으로도 더 큰 가치를 함께
          만들어가겠습니다.
        </p>
      </div>
    </div>

    <!-- PC Timeline -->
    <div class="timeline pc-timeline">
      <div class="timelineRow" v-for="y in years" :key="y">
        <div class="yearColumn">{{ y }}</div>
        <div class="contentColumn">
          <div class="contentCard" v-for="(item, i) in historyData[y]" :key="i">
            <span class="month">{{ item.split(" - ")[0] }}</span>
            <span class="desc">{{ item.split(" - ")[1] }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 모바일 Timeline -->
    <div class="timeline mo-timeline">
      <div class="timelineRow" v-for="y in years" :key="y">
        <div class="yearColumn">{{ y }}</div>
        <div class="contentColumn">
          <div class="contentCard" v-for="(item, i) in historyData[y]" :key="i">
            <span class="month">{{ item.split(" - ")[0] }}</span>
            <span class="desc">{{ item.split(" - ")[1] }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const years = ["2025", "2024", "2023", "2022"];

const historyData = {
  2025: [
    "03월 - 대구 국제섬유박람회 3단 아나몰픽 큐브 구축",
    "04월 - 구미 공공디자인 미디어 터널 구축",
    "06월 - 남구다운창업 지원사업 성과공유회 3단 아나몰픽 큐브 구축",
    "08월 - 청도 시장 리모델링 미디어 파트 참가",
    "09월 - 이천 호국원 리모델링 미디어 파트 참가",
    "09월 - 서울역 미디어 조형물 구축",
  ],
  2024: [
    "06월 - 대구 꽃박람회 아나몰픽 큐브 구축",
    "11월 - 3단 아나몰픽 큐브 개발",
    "12월 - 산학협력 EXPO 3단 아나몰픽 큐브 구축",
    "12월 - ㈜굿유 실외 전광판 사이니지 구축",
    "12월 - 큰고개 오거리 원형 기둥 전광판 사이니지 구축",
  ],
  2023: [
    "05월 - 더 현대 대구 아나몰픽 큐브 구축",
    "10월 - YESDEX 2023 아나몰픽 큐브 구축",
    "10월 - 향촌문화관 5면 입체 전광판 사이니지 구축",
    "10월 - 북성로 청년창업클러스트 45도 굴절 전광판 사이니지 구축",
    "12월 - 영남대학교 가족회사 초청 성과공유회 아나몰픽 큐브 구축",
  ],
  2022: [
    "06월 - 주식회사 로진아이티 설립",
    "06월 - 동탄 트레이더스 가플지우 비디오 아트월 구축",
    "09월 - 대구 콘텐츠 페어 아나몰픽 큐브 구축",
    "10월 - 세종 호수공원 스마트 안내판 구축",
    "10월 - KMF&KME 2022 아나몰픽 큐브 구축",
    "12월 - SIGGRAPH Asia 2022 아나몰픽 큐브 구축",
  ],
};
</script>

<style scoped>
.history {
  padding: 120px 20px;
  text-align: center;
  box-sizing: border-box;
}

.historyTop {
  margin-bottom: 40px;
}

.historyTitle {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.historySubTitle p {
  font-size: 1.125rem;
  line-height: 1.6;
  margin: 4px 0;
}

/* PC Timeline */
.pc-timeline {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
}

.timelineRow {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  max-width: 900px;
  gap: 40px;
}

.yearColumn {
  flex: 0 0 0px;
  font-weight: 700;
  color: #4bbdc9;
  text-align: center;
  font-size: 3rem;
}

.contentColumn {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.contentCard {
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.month {
  font-weight: 600;
  color: #4bbdc9;
}

.desc {
  text-align: left;
}

/* 모바일 Timeline */
.mo-timeline {
  display: none;
}

@media (max-width: 1024px) {
  .pc-timeline {
    display: none;
  }

  .mo-timeline {
    display: block;
  }

  .timelineRow {
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .yearColumn {
    font-size: 1.2rem;
    margin-top: 60px;
    margin-bottom: 4px;
  }

  .contentColumn {
    align-items: center;
  }

  .contentCard {
    justify-content: center;
    flex-wrap: nowrap;
  }

  .desc {
    font-size: 0.75rem;
    text-align: center;
  }
}
</style>
