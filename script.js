const focusData = {
  backend: {
    label: "Backend",
    title: "서비스를 지탱하는 서버 개발",
    description:
      "API 설계, 데이터 모델링, 인증과 권한처럼 사용자가 직접 보지 않아도 서비스 품질을 결정하는 기반을 공부하고 있습니다.",
    items: ["REST API와 서버 구조 이해", "데이터베이스 설계와 쿼리 최적화", "안정적인 인증 흐름 학습"],
  },
  ai: {
    label: "AI",
    title: "AI를 서비스 기능으로 연결하기",
    description:
      "모델 자체를 이해하는 것에서 멈추지 않고, 실제 서비스 흐름 안에서 AI 기능을 어떻게 설계하고 활용할지 배우고 있습니다.",
    items: ["프롬프트 설계와 모델 활용", "데이터 흐름과 결과 검증", "사용자 경험에 맞는 AI 기능 구상"],
  },
  cloud: {
    label: "Cloud",
    title: "배포와 운영까지 생각하는 개발",
    description:
      "개발한 기능이 안정적으로 실행되도록 클라우드 인프라, 배포 자동화, 로그 확인 같은 운영 관점을 익히고 있습니다.",
    items: ["클라우드 서비스 기본 구조", "배포 자동화와 환경 설정", "로그 기반 문제 파악"],
  },
};

const segments = document.querySelectorAll(".segment");
const header = document.querySelector(".site-header");
const label = document.querySelector("#focus-label");
const title = document.querySelector("#focus-title");
const description = document.querySelector("#focus-description");
const list = document.querySelector("#focus-list");

function setFocus(key) {
  const data = focusData[key];

  label.textContent = data.label;
  title.textContent = data.title;
  description.textContent = data.description;
  list.replaceChildren(...data.items.map((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));

  segments.forEach((segment) => {
    const isActive = segment.dataset.focus === key;
    segment.classList.toggle("is-active", isActive);
    segment.setAttribute("aria-pressed", String(isActive));
  });
}

segments.forEach((segment) => {
  segment.addEventListener("click", () => setFocus(segment.dataset.focus));
});

function syncHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

syncHeaderState();
window.addEventListener("scroll", syncHeaderState, { passive: true });
