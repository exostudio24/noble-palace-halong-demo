// Mark JS active (enables reveal animations; content stays visible without JS)
document.documentElement.classList.add('js');

// Header background on scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
toggle?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ─────────────────────────────────────────────────────────────
// Lead form → Google Sheet (via Google Apps Script Web App)
// Dán URL kết thúc bằng /exec mà bạn nhận được sau khi Deploy Apps Script:
const SHEET_ENDPOINT = 'PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
// ─────────────────────────────────────────────────────────────

const form = document.getElementById('leadForm');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }

  const data = Object.fromEntries(new FormData(form).entries());
  data.page = location.href;
  data.submitted_at = new Date().toISOString();

  const btn = form.querySelector('button[type=submit]');
  const successEl = document.getElementById('formSuccess');
  btn.disabled = true;
  btn.textContent = 'Đang gửi...';

  try {
    if (SHEET_ENDPOINT && !SHEET_ENDPOINT.startsWith('PASTE_')) {
      // application/x-www-form-urlencoded = "simple request" → no CORS preflight.
      // no-cors: phản hồi không đọc được nhưng dữ liệu vẫn ghi vào Sheet.
      await fetch(SHEET_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString()
      });
    } else {
      console.warn('SHEET_ENDPOINT chưa cấu hình — lead chỉ log ở console:', data);
    }
    successEl.hidden = false;
    btn.textContent = 'Đã gửi ✓';
    form.querySelectorAll('input,select,textarea').forEach(el => el.disabled = true);
  } catch (err) {
    console.error('Gửi lead thất bại:', err);
    btn.disabled = false;
    btn.textContent = 'Gửi đăng ký';
    alert('Có lỗi khi gửi. Vui lòng gọi hotline 0900 000 000 để được hỗ trợ ngay.');
  }
});
