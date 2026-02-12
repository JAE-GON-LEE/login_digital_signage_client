<template>
  <div id="app">
    <main class="container">
      <Header></Header>
      <main>
        <RouterView />
      </main>
      <Footer></Footer>
    </main>
  </div>
</template>

<script setup>
import { RouterView } from "vue-router";
import Footer from "./components/common/Footer.vue";
import Header from "./components/common/Header.vue";
</script>

<style scoped>
.container {
  padding-top: 80px; /* 헤더 fixed 높이 */
}
</style>
