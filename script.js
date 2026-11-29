// KARYA FEST 2026 — simulasi front-end untuk pembelajaran.
// Data akun, pendaftaran, dan token hanya disimpan di browser (bukan autentikasi produksi).
const STORAGE_USERS = "karyafest_users";
const STORAGE_REGISTRATIONS = "karyafest_registrations";
const STORAGE_TOKEN = "karyafest_demo_token";
const STORAGE_EMAIL = "karyafest_session_email";

const demoUser = {
  name: "Demo Peserta",
  email: "demo@karyafest.id",
  phone: "087875544722",
  password: "karyafest123"
};

function readStorage(key, fallback = []) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error("Gagal membaca penyimpanan:", error);
    return fallback;
  }
}

function initializeDemoData() {
  const users = readStorage(STORAGE_USERS, []);
  if (!users.some(user => user.email === demoUser.email)) {
    users.push(demoUser);
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
  }
  const registrations = readStorage(STORAGE_REGISTRATIONS, []);
  if (!registrations.some(item => item.email === demoUser.email)) {
    registrations.push({
      id: "KF-DEMO01", name: demoUser.name, email: demoUser.email,
      phone: demoUser.phone, category: "Semua Kategori",
      visitDate: "12 Desember 2026", createdAt: new Date().toISOString()
    });
    localStorage.setItem(STORAGE_REGISTRATIONS, JSON.stringify(registrations));
  }
}

function showFeedback(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle("error", isError);
}

function createRegistrationCode() {
  return "KF-" + Date.now().toString().slice(-8);
}

function renderDashboard(email) {
  const users = readStorage(STORAGE_USERS, []);
  const user = users.find(item => item.email === email);
  if (!user) return;
  const registrations = readStorage(STORAGE_REGISTRATIONS, []).filter(item => item.email === email);
  document.getElementById("dashboardName").textContent = user.name.split(" ")[0];
  document.getElementById("registrationCount").textContent = registrations.length;
  const table = document.getElementById("registrationTable");
  table.innerHTML = "";
  if (registrations.length === 0) {
    table.innerHTML = '<tr><td colspan="5">Belum ada data pendaftaran.</td></tr>';
  } else {
    registrations.forEach(item => {
      const row = document.createElement("tr");
      [item.id, item.name, item.category, item.visitDate, item.email].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      table.appendChild(row);
    });
  }
  document.getElementById("dashboard").classList.remove("hidden");
}

function setLoggedIn(email) {
  document.getElementById("dashboard").classList.remove("hidden");
  renderDashboard(email);
  document.getElementById("login").classList.add("hidden");
  document.getElementById("dashboard").scrollIntoView({ behavior: "smooth" });
}

function logout() {
  localStorage.removeItem(STORAGE_TOKEN);
  localStorage.removeItem(STORAGE_EMAIL);
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("login").classList.remove("hidden");
  document.getElementById("loginForm").reset();
  document.getElementById("login").scrollIntoView({ behavior: "smooth" });
}

async function simulateLogin(email, password) {
  // Simulasi jeda jaringan agar async/await dapat dipraktikkan.
  await new Promise(resolve => setTimeout(resolve, 700));
  const users = readStorage(STORAGE_USERS, []);
  const user = users.find(item => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
  if (!user) throw new Error("Email atau password tidak sesuai. Periksa kembali data login.");
  const dummyToken = "KF-DEMO-TOKEN-" + Date.now();
  localStorage.setItem(STORAGE_TOKEN, dummyToken);
  localStorage.setItem(STORAGE_EMAIL, user.email);
  return user;
}

document.addEventListener("DOMContentLoaded", () => {
  initializeDemoData();

  // Navigasi mobile.
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Filter karya sesuai variasi topik NIM 250040031.
  const filterButtons = document.querySelectorAll(".filter-btn");
  const artworkCards = document.querySelectorAll(".work-card");
  const filterEmpty = document.getElementById("filterEmpty");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      filterButtons.forEach(item => item.classList.toggle("active", item === button));
      let visibleCount = 0;
      artworkCards.forEach(card => {
        const visible = selected === "Semua" || card.dataset.category === selected;
        card.classList.toggle("hidden", !visible);
        if (visible) visibleCount++;
      });
      filterEmpty.classList.toggle("hidden", visibleCount > 0);
    });
  });

  // Form pendaftaran: validasi HTML + pemeriksaan tambahan JavaScript.
  const registerForm = document.getElementById("registerForm");
  const registerFeedback = document.getElementById("registerFeedback");
  registerForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!registerForm.reportValidity()) return;
    const formData = new FormData(registerForm);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim().toLowerCase();
    const phone = formData.get("phone").trim();
    const password = formData.get("password");
    if (name.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^08[0-9]{8,11}$/.test(phone) || password.length < 6) {
      showFeedback(registerFeedback, "Periksa kembali nama, email, nomor WhatsApp, dan password.", true);
      return;
    }
    const users = readStorage(STORAGE_USERS, []);
    if (users.some(user => user.email.toLowerCase() === email)) {
      showFeedback(registerFeedback, "Email sudah terdaftar. Silakan login menggunakan email tersebut.", true);
      return;
    }
    const newUser = { name, email, phone, password };
    users.push(newUser);
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
    const registrations = readStorage(STORAGE_REGISTRATIONS, []);
    registrations.push({
      id: createRegistrationCode(), name, email, phone,
      category: formData.get("category"),
      visitDate: formData.get("visitDate"),
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(STORAGE_REGISTRATIONS, JSON.stringify(registrations));
    showFeedback(registerFeedback, "Pendaftaran berhasil! Silakan login menggunakan email dan password yang dibuat.");
    registerForm.reset();
    document.getElementById("loginEmail").value = email;
    document.getElementById("login").classList.remove("hidden");
  });

  // Login dengan proses asinkron async/await.
  const loginForm = document.getElementById("loginForm");
  const loginFeedback = document.getElementById("loginFeedback");
  const loginButton = document.getElementById("loginButton");
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!loginForm.reportValidity()) return;
    loginButton.disabled = true;
    loginButton.textContent = "Memeriksa akun...";
    showFeedback(loginFeedback, "");
    try {
      const user = await simulateLogin(
        document.getElementById("loginEmail").value.trim(),
        document.getElementById("loginPassword").value
      );
      showFeedback(loginFeedback, "Login berhasil. Membuka dashboard...");
      setLoggedIn(user.email);
    } catch (error) {
      showFeedback(loginFeedback, error.message, true);
    } finally {
      loginButton.disabled = false;
      loginButton.innerHTML = 'Login Peserta <span>↗</span>';
    }
  });

  document.getElementById("logoutButton").addEventListener("click", logout);

  // Pulihkan sesi demo saat halaman dimuat ulang.
  const token = localStorage.getItem(STORAGE_TOKEN);
  const sessionEmail = localStorage.getItem(STORAGE_EMAIL);
  if (token && sessionEmail) {
    const userExists = readStorage(STORAGE_USERS, []).some(user => user.email === sessionEmail);
    if (userExists) setLoggedIn(sessionEmail);
    else logout();
  }
});
