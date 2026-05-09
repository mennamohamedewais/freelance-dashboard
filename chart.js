const ACCENT  = '#6c63ff';
const ACCENT2 = '#ff6584';
const ACCENT3 = '#43e97b';
const ACCENT4 = '#f9a825';
const MUTED   = '#8b8fa8';
const SURFACE = '#1c1f33';

Chart.defaults.color = MUTED;
Chart.defaults.font.family = 'Cairo';

async function fetchJSON(url) {
  const r = await fetch(url);
  return r.json();
}

// ===== MONTHLY REVENUE CHART =====
async function buildMonthlyChart() {
  const data = await fetchJSON('/api/monthly');
  const labels = data.map(d => d.month);
  const values = data.map(d => d.revenue);

  const ctx = document.getElementById('monthlyChart').getContext('2d');

  const gradient = ctx.createLinearGradient(0, 0, 0, 280);
  gradient.addColorStop(0, ACCENT + '55');
  gradient.addColorStop(1, ACCENT + '00');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'الإيرادات (جنيه)',
        data: values,
        borderColor: ACCENT,
        backgroundColor: gradient,
        fill: true,
        tension: 0.45,
        pointBackgroundColor: ACCENT,
        pointRadius: 5,
        pointHoverRadius: 8,
        borderWidth: 2.5,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: '#ffffff08' } },
        y: {
          grid: { color: '#ffffff08' },
          ticks: { callback: v => v.toLocaleString() + ' ج' }
        }
      }
    }
  });
}

// ===== CATEGORY DONUT CHART =====
async function buildCategoryChart() {
  const data = await fetchJSON('/api/categories');
  const labels = data.map(d => d.category);
  const values = data.map(d => d.revenue);
  const colors = [ACCENT, ACCENT2, ACCENT3, ACCENT4, '#00d4ff'];

  const ctx = document.getElementById('categoryChart').getContext('2d');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors.map(c => c + 'cc'),
        borderColor: colors,
        borderWidth: 2,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      cutout: '68%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { padding: 16, usePointStyle: true, pointStyleWidth: 10 }
        }
      }
    }
  });
}

// ===== PROJECTS TABLE =====
async function buildTable() {
  const projects = await fetchJSON('/api/projects');
  const tbody = document.getElementById('projectsBody');

  const badgeMap = {
    'مكتمل':    'badge-done',
    'جاري':     'badge-active',
    'قيد الانتظار': 'badge-pending',
    'ملغي':     'badge-cancelled',
  };

  tbody.innerHTML = projects.slice(0, 10).map(p => `
    <tr>
      <td>${p.name}</td>
      <td>${p.client}</td>
      <td>${p.category}</td>
      <td><span class="badge ${badgeMap[p.status]}">${p.status}</span></td>
      <td style="color:#43e97b; font-weight:600">${p.revenue.toLocaleString()} ج</td>
      <td style="color:#8b8fa8">${p.hours} ساعة</td>
    </tr>
  `).join('');
}

// ===== TOP CLIENTS =====
async function buildClients() {
  const clients = await fetchJSON('/api/clients');
  const container = document.getElementById('clientsList');
  const max = clients[0]?.revenue || 1;
  const avatarColors = [ACCENT, ACCENT2, ACCENT3, ACCENT4, '#00d4ff'];

  container.innerHTML = clients.map((c, i) => `
    <div class="client-item">
      <div class="client-avatar" style="background:${avatarColors[i]}">
        ${c.client.charAt(0)}
      </div>
      <div style="flex:1">
        <div class="client-name">${c.client}</div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${Math.round((c.revenue/max)*100)}%"></div>
        </div>
      </div>
      <div class="client-revenue">${c.revenue.toLocaleString()} ج</div>
    </div>
  `).join('');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  buildMonthlyChart();
  buildCategoryChart();
  buildTable();
  buildClients();
});
