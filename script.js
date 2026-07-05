const output = document.querySelector("#terminalOutput");
const form = document.querySelector("#terminalForm");
const input = document.querySelector("#terminalInput");
const planItems = Array.from(document.querySelectorAll(".agent-plan li"));

const promptHTML = 'yerin-agent:<span>~</span>$';
const typingSpeed = 42;
const commandDelay = 420;
const outputDelay = 480;
let isDemoRunning = true;

const commands = {
  help: `
<div class="command-list">
  <div><code>whoami</code><span>학교와 이름을 출력합니다.</span></div>
  <div><code>skills</code><span>주요 기술 스택을 짧게 확인합니다.</span></div>
  <div><code>projects</code><span>진행했던 프로젝트를 간단히 확인합니다.</span></div>
  <div><code>hobby</code><span>관심사와 취미를 확인합니다.</span></div>
  <div><code>contact</code><span>연락처를 확인합니다.</span></div>
  <div><code>clear</code><span>터미널 화면을 비웁니다.</span></div>
</div>`,

  whoami: `
<span class="hero-ascii">KIM YERIN</span>
<p><strong>안녕하세요. 저는 강원대학교 컴퓨터공학과 김예린입니다.</strong></p>
<p class="hero-role">Backend · Cloud · AI Agent</p>
<p>백엔드 개발과 AI 에이전트, DevOps에 관심이 있으며, 작은 아이디어를 실제로 동작하는 서비스로 만드는 과정을 좋아합니다.</p>`,

  skills: `
<div class="skill-list">
  <div class="terminal-card"><p class="card-title">SKILLS</p><div class="tag-row"><span>Linux</span><span>Python</span><span>Spring</span><span>Node.js</span><span>Azure</span><span>Docker</span><span>AI Agent</span><span>SQL</span><span>GITHUB</span></div></div>
</div>`,

  projects: `
<div class="project-list">
  <article class="terminal-card">
    <p class="card-title">KNU Notice Chatbot</p>
    <p>학교 공지 데이터를 모아 자연어로 필요한 정보를 찾을 수 있게 만든 챗봇 프로젝트입니다.</p>
    <div class="tag-row"><span>Flask</span><span>Azure</span><span>MSSQL</span><span>python</span></div>
  </article>
  <article class="terminal-card">
    <p class="card-title">Navigator Agent</p>
    <p>PM부터 SA 설계, 업무 할당과 PR 분석을 돕는 LangGraph 기반 멀티 에이전트 기반 협업 도구 프로젝트입니다.</p>
    <div class="tag-row"><span>LangGraph</span><span>Python</span><span>GitHub</span><span>Postgresql</span></div>
  </article>
</div>`,

  hobby: `
<div class="terminal-card">
  <p class="card-title">HOBBY & INTEREST</p>
  <p>영화와 음악 감상, 운동 그리고 기타치는 것을 좋아합니다!</p>
</div>`,

  contact: `
<div class="terminal-card">
  <p class="card-title">CONTACT</p>
  <div class="contact-links">
    <a href="mailto:young01299@naver.com">Email: young01299@naver.com</a>
    <a href="https://github.com/xxriny" target="_blank" rel="noreferrer">GitHub: github.com/xxriny</a>
  </div>
</div>`
};

const demoCommands = ["whoami", "skills", "projects", "hobby", "contact"];

function scrollToBottom() {
  output.scrollTop = output.scrollHeight;
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

function setActivePlan(command) {
  planItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.step === command);
  });
}

function createCommandLine() {
  const line = document.createElement("div");
  line.className = "command-line";
  line.innerHTML = `<span class="prompt">${promptHTML}</span><span class="command-text"></span><span class="cursor" aria-hidden="true"></span>`;
  output.appendChild(line);

  return {
    text: line.querySelector(".command-text"),
    cursor: line.querySelector(".cursor")
  };
}

function appendOutput(html) {
  const block = document.createElement("div");
  block.className = "output-block";
  block.innerHTML = html;
  output.appendChild(block);
  scrollToBottom();
}

function appendSystemMessage(message, className = "info-message") {
  appendOutput(`<p class="${className}">${message}</p>`);
}

function sleep(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function typeCommand(command) {
  setActivePlan(command);
  const { text, cursor } = createCommandLine();

  for (const character of command) {
    text.textContent += character;
    scrollToBottom();
    await sleep(typingSpeed);
  }

  cursor.remove();
  await sleep(outputDelay);
  runCommand(command, false);
}

function runCommand(rawCommand, echo = true) {
  const command = rawCommand.trim().toLowerCase();

  if (!command) return;

  if (command === "clear") {
    output.innerHTML = "";
    setActivePlan("");
    return;
  }

  setActivePlan(command);

  if (echo) {
    const { text, cursor } = createCommandLine();
    text.textContent = rawCommand;
    cursor.remove();
  }

  if (commands[command]) {
    appendOutput(commands[command]);
    return;
  }

  appendSystemMessage(`command not found: ${rawCommand}. help를 입력하면 명령어 목록을 볼 수 있습니다.`, "error-message");
}

async function runDemo() {
  appendSystemMessage("loading short portfolio agent...", "success-message");
  await sleep(650);

  for (const command of demoCommands) {
    await typeCommand(command);
    await sleep(commandDelay);
  }

  appendSystemMessage("profile loaded. 이제 직접 명령어를 입력할 수 있습니다.", "success-message");
  setActivePlan("");
  isDemoRunning = false;
  input.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (isDemoRunning) {
    appendSystemMessage("자동 소개가 진행 중입니다. 잠시 후 직접 입력할 수 있습니다.", "info-message");
    return;
  }

  const command = input.value;
  input.value = "";
  runCommand(command);
});

window.addEventListener("load", () => {
  input.focus();
  runDemo();
});
