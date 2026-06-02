"// SaaS Admin Dashboard JS logic

// Mock User Data Base
const mockUsers = [
  { name: "Alisher Ubaydullaev", email: "alisher@gmail.com", status: "active", date: "2026-05-25" },
  { name: "Madina Karimova", email: "madina.k@yandex.ru", status: "pending", date: "2026-05-24" },
  { name: "Jahongir Rustamov", email: "jaha99@mail.ru", status: "active", date: "2026-05-24" },
  { name: "Laylo Akhmedova", email: "laylo_a@gmail.com", status: "inactive", date: "2026-05-22" },
  { name: "Bekzod Shukurov", email: "bek_sh@gmail.com", status: "active", date: "2026-05-21" }
];

const newMockUsers = [
  { name: "Shaxzod Tursunov", email: "shaxa@gmail.com", status: "active", date: "2026-05-26" },
  { name: "Umida Sodiqova", email: "umida.s@yandex.ru", status: "active", date: "2026-05-26" },
  { name: "Diyorbek Nazarov", email: "diyor_n@mail.ru", status: "pending", date: "2026-05-25" },
  { name: "Nilufar Abduvaliyeva", email: "nili@gmail.com", status: "inactive", date: "2026-05-25" },
  { name: "Sardor Salimov", email: "sardor_s@gmail.com", status: "active", date: "2026-05-24" }
];

// Initialize table
function renderTable(data) {
  const tbody = document.getElementById("users-table-body");
  if (!tbody) return;
  tbody.innerHTML = "";
  
  data.forEach(user => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="table-user-cell">${escapeHtml(user.name)}</td>
      <td>${escapeHtml(user.email)}</td>
      <td><span class="status-badge ${user.status}">${user.status === "active" ? "Faol" : user.status === "inactive" ? "Nofaol" : "Kutilmoqda"}</span></td>
      <td>${user.date}</td>
    `;
    tbody.appendChild(tr);
  });
}

// Refresh table data simulation
let isToggledData = false;
window.refreshTableData = function() {
  const dataset = isToggledData ? mockUsers : newMockUsers;
  renderTable(dataset);
  isToggledData = !isToggledData;
  showToast("Foydala
<truncated 2323 bytes>