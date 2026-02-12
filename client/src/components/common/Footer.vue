<template>
  <footer class="app-footer">
    <div class="footerConAll">
      <!-- Logo -->
      <div class="footerConFir">
        <img src="/image/mainLogo.png" alt="LOGINIT" />
      </div>

      <!-- Info -->
      <div class="footerConSec">
        <div class="footer-info">
          <div class="info-row">
            <p class="label">Office</p>
            <p>대구광역시 남구 현충로 165-1 동화빌딩 3F</p>
          </div>
          <div class="info-row">
            <p class="label">Factory</p>
            <p>대구광역시 달성군 화원읍 설화리 890</p>
          </div>
          <div class="info-row">
            <p class="label">E-mail</p>
            <p>jh.lee@lo-gin.com</p>
          </div>
          <div class="info-row">
            <p class="label">Tel</p>
            <p>053 · 625 · 9199</p>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div class="footerConThi">
        <p>© LOGINIT Co., Ltd. All Rights Reserved</p>
        <a href="#">개인정보처리방침</a>
      </div>
    </div>

    <!-- Scroll Top -->
    <button class="scroll-top" @click="scrollTop">↑</button>
  </footer>
</template>

<script setup>
const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
</script>

<style scoped>
/* ================= Base ================= */
.app-footer {
  background: #0f0f0f;
  color: #eaeaea;
  padding: 64px 0 32px;
  position: relative;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.footerConAll {
  width: 95%;
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Logo */
.footerConFir img {
  height: 36px;
}

/* Info */
.footer-info {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-row {
  display: grid;
  grid-template-columns: 90px 1fr;
  column-gap: 20px;
  font-size: 14px;
}

.info-row .label {
  font-weight: 600;
  color: #aaa;
}

.info-row p:last-child {
  color: #ccc;
}

/* Bottom */
.footerConThi {
  padding-top: 24px;
  border-top: 1px solid #222;
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.footerConThi a {
  color: #888;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footerConThi a:hover {
  color: #fff;
}

/* Scroll Top */
.scroll-top {
  position: fixed;
  right: 32px;
  bottom: 32px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #ff4a00;
  color: #fff;
  border: none;
  cursor: pointer;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.scroll-top:hover {
  background: #ff6a33;
  transform: translateY(-4px) scale(1.1);
}

/* ================= Mobile ================= */
@media (max-width: 1024px) {
  .footerConFir {
    text-align: center;
  }
  .info-row {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .info-row .label {
    color: #888;
    font-weight: 600;
    margin-bottom: 2px; /* 핵심 */
  }

  .info-row p:last-child {
    color: #eaeaea;
    line-height: 1.6; /* 줄간격 ↓ */
  }

  .footerConThi {
    flex-direction: column;
    gap: 10px;
    align-items: center;
    text-align: center;
  }

  .scroll-top {
    right: 16px;
    bottom: 16px;
    width: 40px;
    height: 40px;
    font-size: 18px;
  }
}
</style>
