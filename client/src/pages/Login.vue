<template>
  <section class="loginSection">
    <div class="loginContainer">
      <!-- 로그인 폼 -->
      <form class="loginForm" @submit.prevent="handleLogin">
        <div class="formGroup">
          <label for="username">아이디</label>
          <input
            type="text"
            id="username"
            v-model="username"
            placeholder="아이디를 입력하세요"
            required
          />
        </div>

        <div class="formGroup">
          <label for="password">비밀번호</label>
          <input
            type="password"
            id="password"
            v-model="password"
            placeholder="비밀번호를 입력하세요"
            required
          />
        </div>

        <button type="submit" class="loginBtn">로그인</button>

        <div class="loginOptions">
          <a href="#">회원가입</a>
          <span>|</span>
          <a href="#">비밀번호 찾기</a>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const username = ref("");
const password = ref("");

const handleLogin = () => {
  if (!username.value || !password.value) return;
  // 여기서 실제 로그인 로직 연결
  alert(`로그인 시도: ${username.value}`);
};
</script>

<style scoped>
/* 전체 배경 */
.loginSection {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  box-sizing: border-box;
}

/* 로그인 컨테이너 */
.loginContainer {
  padding: 60px 40px;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.loginLogo img {
  width: 120px;
  margin-bottom: 40px;
}

/* 폼 */
.loginForm .formGroup {
  margin-bottom: 20px;
  text-align: left;
}

.loginForm label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  color: #fff;
}

.loginForm input {
  width: 100%;
  padding: 12px 14px;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  transition:
    border 0.3s,
    box-shadow 0.3s;
}

.loginForm input:focus {
  border-color: #4bbdc9;
  box-shadow: 0 0 8px rgba(75, 189, 201, 0.4);
}

/* 로그인 버튼 */
.loginBtn {
  width: 100%;
  padding: 14px;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  background-color: #4169e1;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

.loginBtn:hover {
  background-color: #3252a8;
}

/* 옵션 링크 */
.loginOptions {
  margin-top: 16px;
  font-size: 0.9rem;
  color: #666;
}

.loginOptions a {
  color: #4169e1;
  text-decoration: none;
  margin: 0 6px;
}

.loginOptions a:hover {
  text-decoration: underline;
}

/* 모바일 대응 */
@media (max-width: 480px) {
  .loginContainer {
    padding: 40px 20px;
  }

  .loginLogo img {
    width: 100px;
    margin-bottom: 30px;
  }
}
</style>
