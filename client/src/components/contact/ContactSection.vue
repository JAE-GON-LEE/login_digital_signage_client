<template>
  <section class="contact section-padding" id="contact">
    <div class="container">
      <div class="row">
        <div class="col-lg-7 col-12 mx-auto">
          <h2 class="mb-4 text-center" data-aos="fade-up">CONTACT US</h2>

          <form
            @submit.prevent="submitForm"
            class="contact-form"
            role="form"
            data-aos="fade-up"
          >
            <div class="row">
              <div class="col-lg-6 col-6">
                <label for="name" class="form-label"
                  >Name <sup class="text-danger">*</sup></label
                >
                <input
                  v-model="form.name"
                  type="text"
                  id="name"
                  class="form-control"
                  placeholder="성함/기업명"
                  required
                />
              </div>

              <div class="col-lg-6 col-6">
                <label for="email" class="form-label"
                  >Email <sup class="text-danger">*</sup></label
                >
                <input
                  v-model="form.email"
                  type="email"
                  id="email"
                  class="form-control"
                  placeholder="이메일 주소"
                  required
                />
              </div>

              <div class="col-12 my-4">
                <label for="message" class="form-label">서비스 문의</label>
                <textarea
                  v-model="form.message"
                  rows="6"
                  class="form-control"
                  id="message"
                  placeholder="프로젝트에 대하여 자유로이 글을 남겨 주세요."
                  required
                ></textarea>
              </div>

              <div class="col-12">
                <label class="form-label"
                  >서비스 항목 체크<sup class="text-danger">*</sup></label
                >
              </div>

              <div class="col-lg-4 col-12">
                <div class="form-check">
                  <input
                    v-model="form.services"
                    type="checkbox"
                    value="IOT 제품 개발 문의"
                    id="checkbox1"
                    class="form-check-input"
                  />
                  <label class="form-check-label" for="checkbox1"
                    >IOT 제품 개발 문의</label
                  >
                </div>
              </div>

              <div class="col-lg-4 col-12 my-2 my-lg-0">
                <div class="form-check">
                  <input
                    v-model="form.services"
                    type="checkbox"
                    value="디스플레이 영상 솔루션"
                    id="checkbox2"
                    class="form-check-input"
                  />
                  <label class="form-check-label" for="checkbox2"
                    >디스플레이 영상 솔루션</label
                  >
                </div>
              </div>

              <div class="col-lg-4 col-12">
                <div class="form-check">
                  <input
                    v-model="form.services"
                    type="checkbox"
                    value="각종 콘텐츠 개발 문의"
                    id="checkbox3"
                    class="form-check-input"
                  />
                  <label class="form-check-label" for="checkbox3"
                    >각종 콘텐츠 개발 문의</label
                  >
                </div>
              </div>
            </div>

            <div class="col-lg-5 col-12 mx-auto mt-5">
              <button type="submit" class="form-control">메시지 보내기</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { reactive } from "vue";

export default {
  name: "ContactSection",
  setup() {
    const form = reactive({
      name: "",
      email: "",
      message: "",
      services: [],
    });

    const submitForm = () => {
      // 여기에 axios/post 연동 가능
      console.log("폼 데이터:", form);
      alert("폼이 제출되었습니다!");
      // 초기화
      form.name = "";
      form.email = "";
      form.message = "";
      form.services = [];
    };

    return { form, submitForm };
  },
};
</script>

<style scoped>
/* =========================
   CONTACT SECTION RESET
========================= */

.contact {
  padding: 120px 0;
  background: #000;
  color: #eaeaea;
}

.contact * {
  box-sizing: border-box;
}

/* =========================
   TITLE
========================= */

.contact h2 {
  text-align: center;
  margin-bottom: 60px;
  font-size: 72px;
  letter-spacing: 3px;
  font-weight: 700;
}

/* =========================
   FORM CARD
========================= */

.contact-form {
  max-width: 720px;
  margin: 0 auto;
  padding: 48px 48px 56px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.04),
    rgba(255, 255, 255, 0.01)
  );
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

/* Bootstrap grid 무력화 */
.contact-form .row {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.contact-form [class*="col-"] {
  width: 100%;
  padding: 0;
}

/* =========================
   LABEL
========================= */

.contact-form .form-label {
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  color: #bdbdbd;
  letter-spacing: 0.5px;
}

/* =========================
   INPUT / TEXTAREA
========================= */

.contact-form .form-control {
  width: 100%;
  background: #111;
  border: 1px solid #2a2a2a;
  border-radius: 10px;
  padding: 14px 16px;
  color: #fff;
  font-size: 14px;
  transition: all 0.25s ease;
}

.contact-form .form-control::placeholder {
  color: #777;
}

.contact-form .form-control:focus {
  outline: none;
  border-color: #00c8ff;
  box-shadow: 0 0 0 1px rgba(0, 200, 255, 0.4);
}

.contact-form textarea {
  min-height: 160px;
  resize: none;
}

/* =========================
   SERVICE CHECK AREA
========================= */

.contact-form .form-check {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 18px;
  background: #0d0d0d;
  border: 1px solid #222;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.contact-form .form-check:hover {
  border-color: #00c8ff;
}

.contact-form .form-check-input {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.contact-form .form-check-label {
  font-size: 14px;
  color: #ddd;
  cursor: pointer;
}

/* =========================
   SUBMIT BUTTON
========================= */

.contact-form button {
  margin-top: 30px;
  width: 100%;
  height: 54px;
  border-radius: 30px;
  border: none;
  background: linear-gradient(135deg, #00c8ff, #0066ff);
  color: #000;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.contact-form button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 200, 255, 0.5);
}

/*위치*/
.location {
  padding: 0px 0 100px 0;
  text-align: start;
  color: #fff;
}
.locationTitle p {
  font-size: 72px;
  font-weight: 700;
}

.locationBottom {
  padding-top: 24px;
  display: flex;
  justify-content: space-between;
}
.locationBottomL,
.locationBottomR {
  width: 45%;
}
.locationConMap {
  width: 100%;
  height: 316px;
  border: 1px solid #fff;
}
.locationConText {
  padding-top: 12px;
}
.locationConTextTitle p {
  color: #999999;
  font-weight: 400;
}
.locationConTextAd {
  padding-top: 8px;
}
.locationConTextTel {
  padding-top: 4px;
}
.locationConTextAd p,
.locationConTextTel p {
  font-weight: 500;
  font-size: 18px;
}

/* =========================
   MOBILE
========================= */

@media (max-width: 1024px) {
  .contact {
    padding: 32px 20px 0 20px;
  }
  .contact-form {
    padding: 32px 24px 40px;
  }

  .contact h2 {
    font-size: 24px;
  }
}
</style>
