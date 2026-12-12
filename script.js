// 1. Mobile Navigation Menu Toggle
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
  const isHidden = mobileMenu.classList.toggle("hidden");
  menuBtn.setAttribute("aria-expanded", String(!isHidden));
});

// 2. Interactive Course Pills (JEE, NEET, UPSC, Digital SAT, GRE, IELTS)
const coursePills = document.querySelectorAll(".pill[data-course]");
const selectedTrackText = document.getElementById("selected-track");
const modalTrackText = document.getElementById("modal-track");

coursePills.forEach((pill) => {
  pill.addEventListener("click", () => {
    coursePills.forEach((btn) => btn.classList.remove("active"));
    pill.classList.add("active");

    const courseName = pill.dataset.course;
    selectedTrackText.textContent = courseName;
    modalTrackText.textContent = courseName;
  });
});

// 3. Official Launch Countdown Timer (June 14, 2027 at 11:53 AM IST)
const launchDate = new Date("2027-06-14T11:53:00+05:30").getTime();
const daysEl = document.getElementById("cd-days");
const hoursEl = document.getElementById("cd-hours");
const minsEl = document.getElementById("cd-mins");
const secsEl = document.getElementById("cd-secs");

function pad(num) {
  return String(num).padStart(2, "0");
}

function updateCountdown() {
  const diff = Math.max(0, launchDate - Date.now());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(days);
  hoursEl.textContent = pad(hours);
  minsEl.textContent = pad(mins);
  secsEl.textContent = pad(secs);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 4. CTA Registration Modal Open, Close & Form Submit
const modal = document.getElementById("modal");
const closeModalBtn = document.getElementById("close-modal");
const registerForm = document.getElementById("register-form");
const formSuccess = document.getElementById("form-success");

document.querySelectorAll(".js-open-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    modal.classList.remove("hidden");
  });
});

function closeModal() {
  modal.classList.add("hidden");
  formSuccess.classList.add("hidden");
  registerForm.reset();
}

closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("student-name").value.trim();
  const course = modalTrackText.textContent;

  formSuccess.textContent = `Thanks, ${name}! Your free RGSAT slot for ${course} is reserved.`;
  formSuccess.classList.remove("hidden");
});
