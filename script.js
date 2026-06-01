import {
  getKriteria,
  tambahKriteria as dbTambahKriteria,
  editKriteria as dbEditKriteria,
  hapusKriteria as dbHapusKriteria,
  getAlternatif,
  tambahAlternatif as dbTambahAlternatif,
  editAlternatif as dbEditAlternatif,
  hapusAlternatif as dbHapusAlternatif,
} from "./db.js";

import {
  getCurrentUser,
  logoutUser,
  onAuthStateChange,
} from "./supabaseConfig.js";

let kriteria = [];
let alternatif = [];
let pendingDeleteId = null;
let currentUser = null;

const tbodyKriteria = document.getElementById("tbodyKriteria");
const tbodyAlternatif = document.getElementById("tbodyAlternatif");
const formPenilaian = document.getElementById("formPenilaian");
const hasilDiv = document.getElementById("hasil");
const confirmModal = document.getElementById("confirmModal");
const totalBobotInfo = document.getElementById("totalBobotInfo");

// ========== AUTH FUNCTIONS ==========

// Check user session dan redirect ke login jika belum login
async function checkAuth() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      // Redirect ke login page
      window.location.href = "login.html";
      return false;
    }
    currentUser = user;
    setupUserHeader();
    return true;
  } catch (error) {
    console.error("Auth error:", error);
    window.location.href = "login.html";
    return false;
  }
}

// Setup header dengan user info dan logout button
function setupUserHeader() {
  const header = document.querySelector(".header");
  const existingLogoutBtn = document.getElementById("logoutBtn");

  if (!existingLogoutBtn) {
    const headerControl = document.createElement("div");
    headerControl.id = "headerControl";
    headerControl.style.cssText = `
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  backdrop-filter: blur(10px);
  background: rgba(30, 41, 59, 0.95);
  padding: 15px 20px;
  border-radius: 12px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
`;

    // User info
    const userInfo = document.createElement("p");
    userInfo.id = "userInfo";
    userInfo.textContent = `${currentUser.email}`;
    userInfo.style.cssText = `
      font-size: 12px;
      color: #cbd5e1;
      margin: 0;
      font-weight: 500;
    `;

    // Logout button
    const logoutBtn = document.createElement("button");
    logoutBtn.id = "logoutBtn";
    logoutBtn.textContent = "Logout";
    logoutBtn.style.cssText = `
      padding: 10px 18px;
      background: #dc2626;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 600;
      transition: all 0.3s ease;
      min-width: 100px;
      text-align: center;
    `;

    logoutBtn.addEventListener("mouseover", () => {
      logoutBtn.style.background = "#b91c1c";
      logoutBtn.style.transform = "translateY(-2px)";
    });

    logoutBtn.addEventListener("mouseout", () => {
      logoutBtn.style.background = "#dc2626";
      logoutBtn.style.transform = "translateY(0)";
    });

    logoutBtn.addEventListener("click", handleLogout);

    headerControl.appendChild(userInfo);
    headerControl.appendChild(logoutBtn);
    document.body.appendChild(headerControl);

    // Add media query handler untuk responsive dengan debounce
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (window.innerWidth < 480) {
          headerControl.style.top = "10px";
          headerControl.style.right = "10px";
          headerControl.style.padding = "10px 15px";
          logoutBtn.style.fontSize = "12px";
          logoutBtn.style.padding = "8px 14px";
          userInfo.style.fontSize = "11px";
        } else {
          headerControl.style.top = "20px";
          headerControl.style.right = "20px";
          headerControl.style.padding = "15px 20px";
          logoutBtn.style.fontSize = "13px";
          logoutBtn.style.padding = "10px 18px";
          userInfo.style.fontSize = "12px";
        }
      }, 150);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    handleResize(); // Initial call
  }
}

// Handle logout
async function handleLogout() {
  try {
    await logoutUser();
    window.location.href = "login.html";
  } catch (error) {
    console.error("Logout error:", error);
    showNotification("Gagal logout: " + error.message);
  }
}

// Subscribe to auth state changes
onAuthStateChange((user) => {
  if (user) {
    currentUser = user;
    setupUserHeader();
  } else {
    window.location.href = "login.html";
  }
});

// Fungsi untuk menampilkan notifikasi modal dengan callback optional
function showNotification(message, callback = null) {
  const notification = document.createElement("div");
  notification.className = "notification-popup";
  notification.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    z-index: 10000;
    text-align: center;
    min-width: 300px;
    font-family: Arial, sans-serif;
  `;
  notification.innerHTML = `
    <p style="margin: 0 0 20px 0; font-size: 16px; color: #333;">${message}</p>
    <button style="
      padding: 10px 30px;
      background: #4CAF50;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 14px;
    ">OK</button>
  `;

  const overlay = document.createElement("div");
  overlay.className = "notification-overlay";
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.5);
    z-index: 9999;
  `;

  const closeNotification = () => {
    notification.remove();
    overlay.remove();
    if (callback) callback();
  };

  overlay.addEventListener("click", closeNotification);
  notification
    .querySelector("button")
    .addEventListener("click", closeNotification);

  document.body.appendChild(overlay);
  document.body.appendChild(notification);
}

// Fungsi hitung dan tampilkan total bobot
function updateTotalBobot() {
  const total = kriteria.reduce((sum, item) => sum + item.bobot, 0);
  const totalRounded = Math.round(total * 100) / 100;

  let statusColor = "#ff6b6b";
  let statusText = "";

  if (totalRounded === 1) {
    statusColor = "#4CAF50";
    statusText = "✓ Total Bobot: 1";
  } else if (totalRounded < 1) {
    const kurang = Math.round((1 - totalRounded) * 100) / 100;
    statusColor = "#FFA500";
    statusText = `Total Bobot: ${totalRounded} | Kurang: ${kurang}`;
  } else {
    const lebih = Math.round((totalRounded - 1) * 100) / 100;
    statusColor = "#ff6b6b";
    statusText = `Total Bobot: ${totalRounded} | Lebih: ${lebih}`;
  }

  totalBobotInfo.style.background = statusColor;
  totalBobotInfo.style.color = "#fff";
  totalBobotInfo.textContent = statusText;
}

// Reset modal saat load
if (confirmModal) {
  confirmModal.style.display = "none";
  confirmModal.style.visibility = "hidden";
}

// Check auth sebelum load data
checkAuth().then((isAuth) => {
  if (isAuth) {
    loadKriteria();
    loadAlternatif();
  }
});

async function loadKriteria() {
  try {
    const data = await getKriteria();

    kriteria = data.map((item) => ({
      id: item.id,
      nama: item.nama_kriteria,
      tipe: item.tipe,
      bobot: parseFloat(item.bobot),
    }));

    renderKriteria();
  } catch (error) {
    console.error("Gagal load kriteria:", error);
  }
}

async function loadAlternatif() {
  try {
    const data = await getAlternatif();

    alternatif = data.map((item) => ({
      id: item.id,
      nama: item.nama_sepatu,
      nilai: {},
    }));

    renderAlternatif();
  } catch (error) {
    console.error("Gagal load alternatif:", error);
  }
}

async function tambahKriteria() {
  const nama = document.getElementById("namaKriteria").value.trim();
  const tipe = document.getElementById("tipeKriteria").value;
  const bobot = parseFloat(document.getElementById("bobotKriteria").value);

  if (!nama || isNaN(bobot)) {
    showNotification("Lengkapi data kriteria");
    return;
  }

  // Validasi total bobot tidak boleh melebihi 1
  const totalBobotBaru =
    kriteria.reduce((sum, item) => sum + item.bobot, 0) + bobot;
  const totalRounded = Math.round(totalBobotBaru * 100) / 100;

  if (totalRounded > 1) {
    const lebih = Math.round((totalRounded - 1) * 100) / 100;
    const bobotMaksimal =
      Math.round(
        (1 - kriteria.reduce((sum, item) => sum + item.bobot, 0)) * 100,
      ) / 100;

    showNotification(
      `Bobot tidak boleh melebihi 1. Saat ini akan lebih ${lebih}. Bobot maksimal: ${bobotMaksimal}`,
      () => {
        // Callback: otomatis set bobot ke nilai maksimal
        document.getElementById("bobotKriteria").value = bobotMaksimal;
      },
    );
    return;
  }

  try {
    await dbTambahKriteria(nama, tipe, bobot);

    document.getElementById("namaKriteria").value = "";
    document.getElementById("bobotKriteria").value = "";

    loadKriteria();
  } catch (error) {
    console.error(error);
  }
}

function renderKriteria() {
  tbodyKriteria.innerHTML = "";

  kriteria.forEach((item, index) => {
    tbodyKriteria.innerHTML += `
      <tr>
        <td>
          <input
            type="text"
            id="edit-nama-${index}"
            value="${item.nama}"
            class="input-edit"
          >
        </td>
        <td>
          <select id="edit-tipe-${index}" class="input-edit">
            <option value="benefit" ${item.tipe === "benefit" ? "selected" : ""}>Benefit</option>
            <option value="cost" ${item.tipe === "cost" ? "selected" : ""}>Cost</option>
          </select>
        </td>
        <td>
          <input
            type="number"
            id="edit-bobot-${index}"
            value="${item.bobot}"
            class="input-edit"
            step="0.01"
          >
        </td>
        <td class="action-buttons">
          <button
            class="btn-edit"
            onclick="editKriteria(${index})"
          >
            Simpan
          </button>
          <button
            class="btn-hapus"
            onclick="hapusKriteria(${index})"
          >
            Hapus
          </button>
        </td>
      </tr>
    `;
  });

  renderFormPenilaian();
  updateTotalBobot();
}

async function editKriteria(index) {
  const nama = document.getElementById(`edit-nama-${index}`).value.trim();
  const tipe = document.getElementById(`edit-tipe-${index}`).value;
  const bobot = parseFloat(
    document.getElementById(`edit-bobot-${index}`).value,
  );

  if (!nama || isNaN(bobot)) {
    showNotification("Lengkapi data kriteria");
    return;
  }

  // Hitung total bobot baru (exclude bobot lama dari kriteria ini)
  const totalBobotLain = kriteria.reduce(
    (sum, item, i) => (i !== index ? sum + item.bobot : sum),
    0,
  );
  const totalBobotBaru = totalBobotLain + bobot;
  const totalRounded = Math.round(totalBobotBaru * 100) / 100;

  // Validasi total bobot tidak boleh melebihi 1
  if (totalRounded > 1) {
    const lebih = Math.round((totalRounded - 1) * 100) / 100;
    const bobotMaksimal = Math.round((1 - totalBobotLain) * 100) / 100;

    showNotification(
      `Bobot tidak boleh melebihi 1. Saat ini akan lebih ${lebih}. Bobot maksimal untuk perubahan ini: ${bobotMaksimal}`,
      () => {
        // Callback: otomatis set bobot ke nilai maksimal
        document.getElementById(`edit-bobot-${index}`).value = bobotMaksimal;
      },
    );
    return;
  }

  try {
    await dbEditKriteria(kriteria[index].id, nama, tipe, bobot);

    loadKriteria();
  } catch (error) {
    console.error(error);
  }
}

async function hapusKriteria(index) {
  const kriteriaName = kriteria[index].nama;

  try {
    await dbHapusKriteria(kriteria[index].id);

    showNotification(`Kriteria '${kriteriaName}' berhasil dihapus`);
    loadKriteria();
  } catch (error) {
    console.error(error);
  }
}

async function tambahAlternatif() {
  const nama = document.getElementById("namaSepatu").value.trim();

  if (!nama) {
    alert("Masukkan nama sepatu");
    return;
  }

  try {
    await dbTambahAlternatif(nama);

    document.getElementById("namaSepatu").value = "";

    loadAlternatif();
  } catch (error) {
    console.error(error);
  }
}

async function editAlternatif(id) {
  const namaBaru = document.getElementById(`edit-${id}`).value.trim();

  if (!namaBaru) {
    alert("Nama sepatu tidak boleh kosong");
    return;
  }

  try {
    await dbEditAlternatif(id, namaBaru);

    loadAlternatif();
  } catch (error) {
    console.error(error);
  }
}

function hapusAlternatif(id) {
  showConfirmation("Yakin ingin menghapus data?", id);
}

function showConfirmation(message, id) {
  pendingDeleteId = id;
  document.getElementById("modalMessage").textContent = message;
  confirmModal.style.display = "flex";
  confirmModal.style.visibility = "visible";
}

async function confirmAction() {
  if (pendingDeleteId === null) return;

  try {
    await dbHapusAlternatif(pendingDeleteId);

    cancelAction();
    loadAlternatif();
  } catch (error) {
    console.error(error);
    cancelAction();
  }
}

function cancelAction() {
  confirmModal.style.display = "none";
  confirmModal.style.visibility = "hidden";
  pendingDeleteId = null;
}

function renderAlternatif() {
  tbodyAlternatif.innerHTML = "";

  alternatif.forEach((item) => {
    tbodyAlternatif.innerHTML += `
      <tr>

        <td>

          <input
            type="text"
            id="edit-${item.id}"
            value="${item.nama}"
            class="input-edit"
          >

        </td>

        <td class="action-buttons">

          <button
            class="btn-edit"
            onclick="editAlternatif(${item.id})"
          >
            Simpan
          </button>

          <button
            class="btn-hapus"
            onclick="hapusAlternatif(${item.id})"
          >
            Hapus
          </button>

        </td>

      </tr>
    `;
  });

  renderFormPenilaian();
}

// ========== HELPER FUNCTIONS ==========

// Format number as Rupiah (e.g., 1200000 -> 1.200.000)
function formatRupiah(num) {
  if (!num && num !== 0) return "";
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Parse Rupiah format to number (e.g., "1.200.000" -> 1200000)
function parseRupiah(str) {
  if (!str) return 0;
  return parseInt(str.replace(/\./g, ""), 10) || 0;
}

function renderFormPenilaian() {
  formPenilaian.innerHTML = "";

  // Reset shadow dari notifikasi
  document
    .querySelectorAll(".notification-overlay")
    .forEach((el) => el.remove());

  if (kriteria.length === 0 || alternatif.length === 0) {
    formPenilaian.innerHTML = `
      <p>Tambahkan kriteria dan alternatif terlebih dahulu.</p>
    `;
    return;
  }

  alternatif.forEach((alt, index) => {
    let html = `
      <div class="penilaian-box">
        <h3>${alt.nama}</h3>

        <div class="penilaian-grid">
    `;

    kriteria.forEach((krit) => {
      let inputAttributes = 'type="number"';
      let labelText = krit.nama;
      let maxValue = null;
      let minValue = null;
      let namaKriteria = krit.nama.toLowerCase();

      // Tambah batasan untuk ketahanan dan kenyamanan (1-10)
      if (
        namaKriteria.includes("ketahanan") ||
        namaKriteria.includes("kenyamanan")
      ) {
        inputAttributes = 'type="number" min="1" max="10"';
        maxValue = 10;
        minValue = 1;
      }

      // Tambah satuan untuk berat dengan batasan max 1000gr
      if (namaKriteria.includes("berat")) {
        labelText = `${krit.nama} (gr)`;
        inputAttributes = 'type="number" max="1000" min="0"';
        maxValue = 1000;
        minValue = 0;
      }

      // Input Harga dengan format Rupiah
      if (namaKriteria.includes("harga")) {
        labelText = `${krit.nama} (Rp)`;
        inputAttributes = 'type="text"'; // Text untuk format Rupiah
      }

      html += `
        <div>
          <label>${labelText}</label>

          <input
            ${inputAttributes}
            id="${index}-${krit.nama}"
            class="input-penilaian"
            data-max="${maxValue}"
            data-min="${minValue}"
            data-kriteria="${namaKriteria}"
            placeholder="${namaKriteria.includes("harga") ? "Cth: 1200000" : `Input nilai ${krit.nama}`}"
          >
        </div>
      `;
    });

    html += `
        </div>
      </div>
    `;

    formPenilaian.innerHTML += html;
  });

  // Gunakan event delegation untuk better performance pada mobile
  let inputTimeout;
  formPenilaian.addEventListener(
    "input",
    function (e) {
      if (e.target.classList.contains("input-penilaian")) {
        clearTimeout(inputTimeout);
        inputTimeout = setTimeout(() => {
          const input = e.target;
          const maxVal = input.getAttribute("data-max");
          const minVal = input.getAttribute("data-min");
          const kriteria = input.getAttribute("data-kriteria");

          // Extract numeric value (remove format if exists)
          let nilai = parseFloat(input.value.replace(/\./g, ""));

          // Auto-format Rupiah untuk Harga
          if (kriteria.includes("harga")) {
            if (!isNaN(nilai) && nilai !== "") {
              input.value = formatRupiah(nilai);
            }
            return; // Skip validasi untuk Harga
          }

          if (isNaN(nilai)) return;

          if (maxVal !== "null" && nilai > maxVal) {
            input.value = maxVal;
            let namaField = kriteria.includes("ketahanan")
              ? "Ketahanan"
              : kriteria.includes("kenyamanan")
                ? "Kenyamanan"
                : kriteria.includes("berat")
                  ? "Berat"
                  : kriteria;
            showNotification(`${namaField} hanya boleh maksimal ${maxVal}`);
          }

          if (minVal !== "null" && nilai < minVal && input.value !== "") {
            input.value = minVal;
            showNotification(`${namaField} minimal harus ${minVal}`);
          }
        }, 100);
      }
    },
    { passive: true },
  );
}

function hitungSAW() {
  if (kriteria.length === 0 || alternatif.length === 0) {
    showNotification("Data belum lengkap");
    return;
  }

  // Validasi semua penilaian harus diisi
  for (let index = 0; index < alternatif.length; index++) {
    for (let krit of kriteria) {
      const input = document.getElementById(`${index}-${krit.nama}`).value;
      if (input === "" || input === null) {
        showNotification(
          `Lengkapi penilaian untuk ${alternatif[index].nama} - ${krit.nama}`,
        );
        return;
      }
    }
  }

  alternatif.forEach((alt, index) => {
    kriteria.forEach((krit) => {
      const input = document.getElementById(`${index}-${krit.nama}`).value;

      // Parse Rupiah format jika kriteria adalah Harga
      let nilai;
      if (krit.nama.toLowerCase().includes("harga")) {
        nilai = parseRupiah(input);
      } else {
        nilai = parseFloat(input);
      }

      alt.nilai[krit.nama] = nilai;
    });
  });

  const hasil = alternatif.map((alt) => {
    let total = 0;

    kriteria.forEach((krit) => {
      const semuaNilai = alternatif.map((a) => a.nilai[krit.nama]);

      let normalisasi = 0;

      if (krit.tipe === "benefit") {
        const max = Math.max(...semuaNilai);

        normalisasi = alt.nilai[krit.nama] / max;
      } else {
        const min = Math.min(...semuaNilai);

        normalisasi = min / alt.nilai[krit.nama];
      }

      total += normalisasi * krit.bobot;
    });

    return {
      nama: alt.nama,
      nilai: total.toFixed(4),
    };
  });

  hasil.sort((a, b) => b.nilai - a.nilai);

  tampilkanHasil(hasil);
}

function tampilkanHasil(data) {
  hasilDiv.innerHTML = "";

  data.forEach((item, index) => {
    hasilDiv.innerHTML += `
      <div class="hasil-item ${index === 0 ? "rank-1" : ""}">
        
        <h3>Peringkat ${index + 1}</h3>

        <p>
          <strong>${item.nama}</strong>
        </p>

        <p>
          Nilai Preferensi : ${item.nilai}
        </p>

      </div>
    `;
  });
}

// ========== EXPOSE FUNCTIONS TO WINDOW FOR HTML ONCLICK ==========
window.tambahKriteria = tambahKriteria;
window.editKriteria = editKriteria;
window.hapusKriteria = hapusKriteria;
window.tambahAlternatif = tambahAlternatif;
window.editAlternatif = editAlternatif;
window.hapusAlternatif = hapusAlternatif;
window.confirmAction = confirmAction;
window.cancelAction = cancelAction;
window.hitungSAW = hitungSAW;
