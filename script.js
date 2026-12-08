// =========================================================
// 1. CẤU HÌNH THIỆP CƯỚI
// =========================================================
const CONFIG = {
  coupleNames: "Đình Thành & Đinh Thị Hương",
  weddingDateISO: "2026-12-27T13:00:00+07:00",
  // Dán link Google Apps Script /exec vào đây khi bạn muốn lưu RSVP lên Google Sheets:
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbxkA35p_p82ef9qeA9y-TRsj8SaIz9GVkQslC2Cax6Y6G5BJ4A5gW2Zlj_hsYRT5-v01Q/exec"
  
};

// =========================================================
// 2. DANH SÁCH 20 ẢNH CAROUSEL
// 4 ảnh đầu là ảnh local trong thư mục images/, 16 ảnh sau lấy từ Google Drive
// (Lưu ý: bật quyền "Bất kỳ ai có đường liên kết đều có thể xem" trên thư mục Drive)
// =========================================================
const CAROUSEL_PHOTOS = [
  { src: "images/photo_01.jpg", caption: "Khoảnh khắc cầu hôn" },
  { src: "images/photo_02.jpg", caption: "Đính ước bên nhau" },
  { src: "images/photo_03.jpg", caption: "Sắc trắng tinh khôi" },
  { src: "images/photo_04.jpg", caption: "Áo dài truyền thống" },
  { src: "https://drive.google.com/thumbnail?id=1YaJR5yhfP8GjSkbk_8wpzeU4ZqGK8Z1I&sz=w1600", caption: "Ảnh cưới 05" },
  { src: "https://drive.google.com/thumbnail?id=162h6lgGY0SkfykHnr1HS-V-4QT8DF8u_&sz=w1600", caption: "Ảnh cưới 06" },
  { src: "https://drive.google.com/thumbnail?id=1WxCW6FRQWWdiVE9jnTPPhfFUsC7cP19s&sz=w1600", caption: "Ảnh cưới 07" },
  { src: "https://drive.google.com/thumbnail?id=1WznlQUVk86CyXIDfkQSWj11I1FJ02kpd&sz=w1600", caption: "Ảnh cưới 08" },
  { src: "https://drive.google.com/thumbnail?id=1SmKTb7nFkrJCYUHXX9DdQJmFR9eOMxkZ&sz=w1600", caption: "Ảnh cưới 09" },
  { src: "https://drive.google.com/thumbnail?id=1o0O_Aj0E6V7b9KcCc7C5YiGzpBbByiHZ&sz=w1600", caption: "Ảnh cưới 10" },
  { src: "https://drive.google.com/thumbnail?id=1mLquAGb9QBHQ4enQMRlQ456ZSSSSsXQf&sz=w1600", caption: "Ảnh cưới 11" },
  { src: "https://drive.google.com/thumbnail?id=14tVFdsUnBwd8nxRitEgY0kZOuGCJKB3W&sz=w1600", caption: "Ảnh cưới 12" },
  { src: "https://drive.google.com/thumbnail?id=1FmWdD3faKrUQAwZzsxjBct4qeHhnb9CE&sz=w1600", caption: "Ảnh cưới 13" },
  { src: "https://drive.google.com/thumbnail?id=1XNZDnJrGskp2pD1NMYNEPsn2lm0-ZpuS&sz=w1600", caption: "Ảnh cưới 14" },
  { src: "https://drive.google.com/thumbnail?id=1bAYwce5iwRT_99YNl8CyhfhZenhK06r-&sz=w1600", caption: "Ảnh cưới 15" },
  { src: "https://drive.google.com/thumbnail?id=19uOqsX_L12ElhqRb8zFvTS9K7dVuu7t9&sz=w1600", caption: "Ảnh cưới 16" },
  { src: "https://drive.google.com/thumbnail?id=1l2EY9HS7wWwF21d4bFcfg3H0x1aSTH9j&sz=w1600", caption: "Ảnh cưới 17" },
  { src: "https://drive.google.com/thumbnail?id=1vUV71nSh1Bb64U9pUxYTZnTxaJw_zDrk&sz=w1600", caption: "Ảnh cưới 18" },
  { src: "https://drive.google.com/thumbnail?id=1vWWSRw0Era_bm1g9UU3yFoLep9m8yY8r&sz=w1600", caption: "Ảnh cưới 19" },
  { src: "https://drive.google.com/thumbnail?id=1USCDqPFu70qPCUreeDAMXaVDKyNI35ke&sz=w1600", caption: "Ảnh cưới 20" }
];

// =========================================================
// 3. ĐẾM NGƯỢC & LỊCH GOOGLE
// =========================================================
function updateCountdown() {
  const target = new Date(CONFIG.weddingDateISO).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(d).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(m).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(s).padStart(2, "0");
}

function setupCalendarLinks() {
  const loc = encodeURIComponent("TDP Ngô Thượng, Tiên Sơn, Ninh Bình");
  const partyTitle = encodeURIComponent("Tiệc Cưới Đình Thành & Đinh Thị Hương");
  const ceremonyTitle = encodeURIComponent("Lễ Đón Dâu & Thành Hôn Đình Thành & Đinh Thị Hương");

  document.getElementById("cal-party-link").href =
    `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${partyTitle}&dates=20261226T100000Z/20261226T140000Z&location=${loc}`;
  document.getElementById("cal-ceremony-link").href =
    `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${ceremonyTitle}&dates=20261227T060000Z/20261227T090000Z&location=${loc}`;
}

// =========================================================
// 4. CAROUSEL 20 ẢNH
// =========================================================
let currentSlide = 0;
let autoplayTimer = null;
let isAutoplay = true;

const mainImg = document.getElementById("carousel-main-img");
const counterEl = document.getElementById("carousel-counter");
const thumbsEl = document.getElementById("carousel-thumbs");
const autoplayBtn = document.getElementById("carousel-autoplay");

function renderThumbnails() {
  thumbsEl.innerHTML = CAROUSEL_PHOTOS.map((item, idx) => `
    <button type="button" data-index="${idx}" class="thumb-btn h-14 w-14 shrink-0 overflow-hidden rounded-lg opacity-60 transition hover:opacity-100">
      <img src="${item.src}" alt="${item.caption}" loading="lazy" onerror="this.src='images/photo_0${(idx % 4) + 1}.jpg'" class="h-full w-full object-cover" />
    </button>
  `).join("");

  thumbsEl.querySelectorAll(".thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToSlide(Number(btn.getAttribute("data-index")));
    });
  });
}

function goToSlide(index) {
  currentSlide = (index + CAROUSEL_PHOTOS.length) % CAROUSEL_PHOTOS.length;
  const item = CAROUSEL_PHOTOS[currentSlide];
  mainImg.src = item.src;
  mainImg.alt = item.caption;
  mainImg.onerror = () => {
    mainImg.src = `images/photo_0${(currentSlide % 4) + 1}.jpg`;
  };

  counterEl.textContent = `${currentSlide + 1} / ${CAROUSEL_PHOTOS.length}`;

  const buttons = thumbsEl.querySelectorAll(".thumb-btn");
  buttons.forEach((b, i) => {
    b.classList.toggle("thumb-active", i === currentSlide);
  });
  if (buttons[currentSlide]) {
    const thumb = buttons[currentSlide];
    const targetLeft = thumb.offsetLeft - thumbsEl.clientWidth / 2 + thumb.clientWidth / 2;
    thumbsEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }
}

function startAutoplay() {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 3500);
}

autoplayBtn.addEventListener("click", () => {
  isAutoplay = !isAutoplay;
  if (isAutoplay) {
    autoplayBtn.textContent = "Tạm dừng tự chạy";
    startAutoplay();
  } else {
    autoplayBtn.textContent = "Tiếp tục tự chạy";
    clearInterval(autoplayTimer);
  }
});

document.getElementById("carousel-prev").addEventListener("click", () => goToSlide(currentSlide - 1));
document.getElementById("carousel-next").addEventListener("click", () => goToSlide(currentSlide + 1));

// Lightbox
mainImg.addEventListener("click", () => {
  document.getElementById("lightbox-img").src = mainImg.src;
  document.getElementById("lightbox-modal").classList.remove("hidden");
  document.getElementById("lightbox-modal").classList.add("flex");
});
document.getElementById("close-lightbox").addEventListener("click", () => {
  document.getElementById("lightbox-modal").classList.add("hidden");
  document.getElementById("lightbox-modal").classList.remove("flex");
});
document.getElementById("lightbox-modal").addEventListener("click", (e) => {
  if (e.target.id === "lightbox-modal") {
    document.getElementById("lightbox-modal").classList.add("hidden");
    document.getElementById("lightbox-modal").classList.remove("flex");
  }
});

// =========================================================
// 5. COPY STK & RSVP LƯU BÚT
// =========================================================
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  toast.classList.add("toast-enter");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast("Đã sao chép số tài khoản!");
  } catch (err) {
    showToast(text);
  }
  document.body.removeChild(ta);
}

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const text = document.getElementById(btn.getAttribute("data-copy-target")).textContent.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("Đã sao chép số tài khoản!"),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  });
});

const STORAGE_KEY = "thanh_huong_wishes_v1";
const DEFAULT_WISHES = [
  { name: "Minh Quân", attend: "yes", message: "Chúc Đình Thành và Đinh Thị Hương trăm năm hạnh phúc!" },
  { name: "Thu Hà", attend: "yes", message: "Hẹn gặp hai bạn tối 26/12 tại Ngô Thượng nhé!" }
];

function loadWishes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {}
  return [...DEFAULT_WISHES];
}

let wishes = [];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderWishes() {
  const listEl = document.getElementById("wishes-list");
  document.getElementById("wishes-count").textContent = String(wishes.length);
  listEl.innerHTML = wishes.map((w) => {
    const badgeClass = w.attend === "yes" ? "bg-[#8e1b2b]/10 text-[#8e1b2b]" : "bg-[#f3ece1] text-[#5a5350]";
    const badgeText = w.attend === "yes" ? "Tham dự" : "Vắng mặt";
    return `
      <div class="rounded-2xl border border-[#c49a52]/25 bg-[#faf6f0] p-3.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-sm font-semibold text-[#232020]">${escapeHtml(w.name)}</span>
          <span class="rounded-full px-2 py-0.5 text-[11px] font-medium ${badgeClass}">${badgeText}</span>
        </div>
        <p class="mt-1.5 text-xs leading-relaxed text-[#5a5350]">${escapeHtml(w.message || "♥")}</p>
      </div>
    `;
  }).join("");
}
async function loadWishesFromSheet() {
  if (!CONFIG.appsScriptUrl) return;
  try {
    const res = await fetch(CONFIG.appsScriptUrl);
    const json = await res.json();
    if (json && Array.isArray(json.wishes) && json.wishes.length > 0) {
      wishes = json.wishes;
      renderWishes();
    }
  } catch (err) {}
}
loadWishesFromSheet();

document.getElementById("rsvp-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const submitBtn = document.getElementById("rsvp-submit-btn");
  const name = document.getElementById("guest-name").value.trim();
  const attend = document.getElementById("guest-attend").value;
  const people = document.getElementById("guest-count").value;
  const party = document.getElementById("guest-side").value;
  const message = document.getElementById("guest-message").value.trim();
  if (!name) return;

  const entry = { name, attend, people, party, message };
  wishes.unshift(entry);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
  } catch (err) {}
  renderWishes();

  if (CONFIG.appsScriptUrl) {
    submitBtn.disabled = true;
    try {
      await fetch(CONFIG.appsScriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(entry)
      });
      showToast("Cảm ơn bạn đã gửi lời chúc!");
    } catch (err) {
      showToast("Không gửi được lời chúc.");
    } finally {
      submitBtn.disabled = false;
    }
  } else {
    showToast("Đã ghi nhận lời chúc của bạn!");
  }
  e.target.reset();
});

// =========================================================
// KHỞI CHẠY
// =========================================================
setupCalendarLinks();
updateCountdown();
setInterval(updateCountdown, 1000);
renderThumbnails();
goToSlide(0);
startAutoplay();
renderWishes();
