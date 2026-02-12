<template>
  <header class="app-header">
    <div class="header-inner">
      <!-- Logo -->
      <RouterLink to="/" class="logo">
        <img src="/image/mainLogo.png" alt="logo" />
      </RouterLink>

      <!-- Desktop Nav -->
      <nav class="nav desktop-only">
        <ul class="nav-list">
          <li class="nav-item"><RouterLink to="/about">About</RouterLink></li>

          <li class="nav-item has-dropdown">
            <span>Shop</span>
            <ul class="dropdown">
              <li><RouterLink to="/shop">All Products</RouterLink></li>
              <li><RouterLink to="/shop/indoor">Indoor</RouterLink></li>
              <li><RouterLink to="/shop/outdoor">Outdoor</RouterLink></li>
              <li><RouterLink to="/shop/custom">Customize</RouterLink></li>
            </ul>
          </li>

          <li class="nav-item has-dropdown">
            <span>Reference</span>
            <ul class="dropdown">
              <li><RouterLink to="/reference">All Reference</RouterLink></li>
              <li><RouterLink to="/reference/indoor">Indoor</RouterLink></li>
              <li><RouterLink to="/reference/outdoor">Outdoor</RouterLink></li>
            </ul>
          </li>

          <li class="nav-item">
            <RouterLink to="/contact">Contact</RouterLink>
          </li>
        </ul>
      </nav>

      <!-- Right: PC Cart & Login -->
      <div class="header-right desktop-only">
        <div class="cart-wrapper">
          <div class="icon">🛒</div>
          <div class="mini-cart">
            <p>Cart is empty</p>
          </div>
        </div>

        <RouterLink to="/login" class="login">Login</RouterLink>
      </div>

      <!-- Mobile Header -->
      <div class="mobile-header">
        <div class="cart-wrapper">
          <div class="icon">🛒</div>
        </div>
        <RouterLink to="/login" class="login">Login</RouterLink>

        <button class="hamburger" @click="toggleMenu">
          <span :class="{ open: isMenuOpen }"></span>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide">
      <div class="mobile-menu" v-if="isMenuOpen">
        <ul>
          <li><RouterLink to="/about" @click="closeMenu">About</RouterLink></li>

          <!-- Shop Mobile Dropdown -->
          <li class="mobile-dropdown">
            <div class="mobile-title" @click="toggleShop">
              Shop <span :class="{ open: shopOpen }">⌄</span>
            </div>
            <transition name="slide-vertical">
              <ul v-show="shopOpen">
                <li>
                  <RouterLink to="/shop" @click="closeMenu"
                    >All Products</RouterLink
                  >
                </li>
                <li>
                  <RouterLink to="/shop/indoor" @click="closeMenu"
                    >Indoor</RouterLink
                  >
                </li>
                <li>
                  <RouterLink to="/shop/outdoor" @click="closeMenu"
                    >Outdoor</RouterLink
                  >
                </li>
                <li>
                  <RouterLink to="/shop/custom" @click="closeMenu"
                    >Customize</RouterLink
                  >
                </li>
              </ul>
            </transition>
          </li>

          <!-- Reference Mobile Dropdown -->
          <li class="mobile-dropdown">
            <div class="mobile-title" @click="toggleReference">
              Reference <span :class="{ open: referenceOpen }">⌄</span>
            </div>
            <transition name="slide-vertical">
              <ul v-show="referenceOpen">
                <li>
                  <RouterLink to="/reference" @click="closeMenu"
                    >All Reference</RouterLink
                  >
                </li>
                <li>
                  <RouterLink to="/reference/indoor" @click="closeMenu"
                    >Indoor</RouterLink
                  >
                </li>
                <li>
                  <RouterLink to="/reference/outdoor" @click="closeMenu"
                    >Outdoor</RouterLink
                  >
                </li>
              </ul>
            </transition>
          </li>

          <li>
            <RouterLink to="/contact" @click="closeMenu">Contact</RouterLink>
          </li>
        </ul>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from "vue";

const isMenuOpen = ref(false);
const shopOpen = ref(false);
const referenceOpen = ref(false);

const toggleMenu = () => (isMenuOpen.value = !isMenuOpen.value);
const closeMenu = () => {
  isMenuOpen.value = false;
  shopOpen.value = false;
  referenceOpen.value = false;
};
const toggleShop = () => (shopOpen.value = !shopOpen.value);
const toggleReference = () => (referenceOpen.value = !referenceOpen.value);

watch(isMenuOpen, (v) => {
  document.body.style.overflow = v ? "hidden" : "";
});

const handleResize = () => {
  if (window.innerWidth > 1024 && isMenuOpen.value) closeMenu();
};

onMounted(() => window.addEventListener("resize", handleResize));
onUnmounted(() => window.removeEventListener("resize", handleResize));
</script>

<style scoped>
/* ================= Base ================= */
.app-header {
  position: fixed;
  top: 0;
  width: 100%;
  background: #0f0f0f;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  z-index: 1000;
}

.header-inner {
  max-width: 1600px;
  margin: 0 auto;
  height: 80px;
  padding: 0 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo img {
  height: 28px;
}

/* ================= Desktop Nav ================= */
.nav-list {
  display: flex;
  gap: 60px;
}

.nav-item {
  position: relative;
  height: 80px;
  display: flex;
  align-items: center;
  font-weight: 600;
}

.nav-item a,
.nav-item span {
  color: #fff;
  cursor: pointer;
  display: block;
  position: relative;
}

/* underline hover */
.nav-item > a::after,
.nav-item > span::after {
  content: "";
  position: absolute;
  top: 18px;
  left: 0;
  width: 0;
  height: 2px;
  background: #fff;
  transition: width 0.3s ease;
}

.nav-item:hover a::after,
.nav-item:hover span::after {
  width: 100%;
}

/* Dropdown */
.dropdown {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  background: #151515;
  border-radius: 12px;
  padding: 16px 20px;
  min-width: 200px;
  opacity: 0;
  pointer-events: none;
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
  z-index: 100;
}

.has-dropdown::after {
  content: "";
  position: absolute;
  top: 100%;
  width: 100%;
  height: 12px;
}

.has-dropdown:hover .dropdown {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
  pointer-events: auto;
}

.dropdown a {
  color: #b5b5b5;
  display: block;
  padding: 12px 0; /* 항목 간격 넉넉하게 */
  border-bottom: none;
}

.dropdown a:hover {
  color: #fff;
}

/* ================= Right ================= */
/* ================= Right (PC Cart & Login) ================= */
.header-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.login {
  color: #fff;
  cursor: pointer;
}

/* 카트 wrapper 전체에 hover 판정 */
.cart-wrapper {
  position: relative;
  cursor: pointer;
  display: inline-block; /* inline-block으로 hover 범위 확대 */
}

/* 카트 아이콘 */
.cart-wrapper .icon {
  font-size: 22px;
  display: flex;
  align-items: center;
  z-index: 101; /* mini-cart 위로 나오도록 */
}

/* mini-cart 드롭다운 */
.mini-cart {
  position: absolute;
  top: 100%;
  right: 0;
  width: 220px;
  padding: 16px;
  background: #151515;
  border-radius: 12px;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-10px);
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
  z-index: 100;
  color: #fff;
}

/* hover 시 mini-cart 유지 */
.cart-wrapper:hover .mini-cart {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

/* ================= Hamburger ================= */
.mobile-header {
  display: none;
  align-items: center;
  gap: 12px;
}

.hamburger {
  background: none;
  border: none;
  width: 28px;
  height: 22px;
  position: relative;
}

.hamburger span,
.hamburger span::before,
.hamburger span::after {
  display: block;
  height: 2px;
  background: #fff;
  position: relative;
  transition: all 0.3s ease;
}

.hamburger span::before {
  content: "";
  position: absolute;
  top: -8px;
  width: 100%;
}

.hamburger span::after {
  content: "";
  position: absolute;
  top: 8px;
  width: 100%;
}

.hamburger span.open {
  background: transparent;
}

.hamburger span.open::before {
  transform: rotate(45deg);
  top: 0;
}

.hamburger span.open::after {
  transform: rotate(-45deg);
  top: 0;
}

/* ================= Mobile Menu ================= */
.mobile-menu {
  position: fixed;
  top: 80px;
  left: 0;
  width: 100%;
  height: calc(100vh - 80px);
  background: #0f0f0f;
  padding: 32px;
  overflow-y: auto;
  z-index: 999;
}

.mobile-menu ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.mobile-menu li {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 24px; /* 세로 간격 넉넉히 */
}

.mobile-menu a {
  color: #fff;
  display: block;
  text-decoration: none;
}

.mobile-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  cursor: pointer;
  margin-bottom: 20px;
}

.mobile-title span {
  transition: transform 0.3s ease;
}

.mobile-title span.open {
  transform: rotate(180deg);
}

.mobile-dropdown li {
  margin-left: 20px;
}

/* ================= Transitions ================= */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
.slide-enter-to,
.slide-leave-from {
  transform: translateX(0);
}

.slide-vertical-enter-active,
.slide-vertical-leave-active {
  transition:
    max-height 0.3s ease,
    opacity 0.3s ease;
}
.slide-vertical-enter-from,
.slide-vertical-leave-to {
  max-height: 0;
  opacity: 0;
}
.slide-vertical-enter-to,
.slide-vertical-leave-from {
  max-height: 500px;
  opacity: 1;
}

/* ================= Responsive ================= */
@media (max-width: 1024px) {
  .desktop-only {
    display: none;
  }

  .mobile-header {
    display: flex;
  }
}
</style>
