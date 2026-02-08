(function () {
    const API_BASE = (typeof window !== 'undefined' && window.location.origin && window.location.origin.startsWith('http'))
        ? '' : 'http://localhost:8081';
    const API = API_BASE + '/api/complaints';
    const LOGIN_API = API_BASE + '/api/admin/login';
    const TOKEN_KEY = 'adminToken';

    const adminLoginSection = document.getElementById('adminLoginSection');
    const adminDashboard = document.getElementById('adminDashboard');
    const adminLoginForm = document.getElementById('adminLoginForm');
    const adminPassword = document.getElementById('adminPassword');
    const adminLoginError = document.getElementById('adminLoginError');
    const adminLogoutBtn = document.getElementById('adminLogoutBtn');
    const tbody = document.getElementById('tbody');
    const table = document.getElementById('complaintsTable');
    const loading = document.getElementById('loading');
    const emptyState = document.getElementById('emptyState');

    function getToken() {
        return sessionStorage.getItem(TOKEN_KEY);
    }

    function setToken(token) {
        if (token) sessionStorage.setItem(TOKEN_KEY, token);
        else sessionStorage.removeItem(TOKEN_KEY);
    }

    function authHeaders() {
        const token = getToken();
        return token ? { 'Admin-Token': token, 'Content-Type': 'application/json' } : {};
    }

    function showLogin() {
        setToken(null);
        if (adminLoginSection) adminLoginSection.style.display = 'block';
        if (adminDashboard) adminDashboard.style.display = 'none';
    }

    function showDashboard() {
        if (adminLoginSection) adminLoginSection.style.display = 'none';
        if (adminDashboard) adminDashboard.style.display = 'block';
        loadComplaints();
    }

    function showLoginError(msg) {
        if (!adminLoginError) return;
        adminLoginError.textContent = msg || 'Invalid password.';
        adminLoginError.className = 'message error show';
    }

    function hideLoginError() {
        if (adminLoginError) {
            adminLoginError.className = 'message';
            adminLoginError.textContent = '';
        }
    }

    // Initial state: token in session?
    if (getToken()) {
        showDashboard();
    } else {
        showLogin();
    }

    // Login form
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            hideLoginError();
            const password = adminPassword && adminPassword.value ? adminPassword.value.trim() : '';
            if (!password) {
                showLoginError('Enter the admin password.');
                return;
            }
            try {
                const res = await fetch(LOGIN_API, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ password: password })
                });
                const data = res.ok ? await res.json() : null;
                if (res.ok && data && data.token) {
                    setToken(data.token);
                    adminPassword.value = '';
                    showDashboard();
                } else {
                    showLoginError('Invalid password.');
                }
            } catch (err) {
                showLoginError('Login failed. Is the server running?');
            }
        });
    }

    // Logout
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', function () {
            showLogin();
        });
    }

    function formatDate(isoString) {
        if (!isoString) return '–';
        const d = new Date(isoString);
        return d.toLocaleString();
    }

    function createToggleButton(complaint) {
        const wrap = document.createElement('div');
        wrap.className = 'toggle-wrap';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toggle-btn' + (complaint.solved ? ' solved' : '');
        btn.setAttribute('aria-label', complaint.solved ? 'Mark as under review' : 'Mark as solved');
        btn.dataset.id = complaint.id;

        const label = document.createElement('span');
        label.className = 'toggle-label';
        label.textContent = complaint.solved ? 'Solved' : 'Review';

        btn.addEventListener('click', async function () {
            const id = btn.dataset.id;
            const headers = authHeaders();
            if (!getToken()) {
                showLogin();
                return;
            }
            try {
                const res = await fetch(API + '/' + id + '/status', {
                    method: 'PATCH',
                    headers: headers
                });
                if (res.status === 401) {
                    showLogin();
                    return;
                }
                if (!res.ok) throw new Error('Update failed');
                const updated = await res.json();
                btn.classList.toggle('solved', updated.solved);
                label.textContent = updated.solved ? 'Solved' : 'Review';
            } catch (e) {
                alert('Could not update status. Try again.');
            }
        });

        wrap.appendChild(btn);
        wrap.appendChild(label);
        return wrap;
    }

    function escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function renderRows(complaints) {
        tbody.innerHTML = '';
        complaints.forEach(function (c) {
            const tr = document.createElement('tr');
            tr.innerHTML =
                '<td>' + escapeHtml(c.name) + '</td>' +
                '<td>' + escapeHtml(c.email) + '</td>' +
                '<td>' + escapeHtml(c.complaintText) + '</td>' +
                '<td>' + formatDate(c.createdAt) + '</td>';
            const td = document.createElement('td');
            td.appendChild(createToggleButton(c));
            tr.appendChild(td);
            tbody.appendChild(tr);
        });
    }

    async function loadComplaints() {
        if (!getToken()) {
            showLogin();
            return;
        }
        loading.style.display = 'block';
        table.style.display = 'none';
        emptyState.style.display = 'none';

        try {
            const res = await fetch(API, { headers: authHeaders() });
            if (res.status === 401) {
                showLogin();
                return;
            }
            if (!res.ok) throw new Error('Failed to load');
            const data = await res.json();
            loading.style.display = 'none';
            if (!data || data.length === 0) {
                emptyState.style.display = 'block';
            } else {
                table.style.display = 'table';
                renderRows(data);
            }
        } catch (e) {
            loading.textContent = 'Error loading complaints. Is the server running?';
            loading.style.display = 'block';
        }
    }
})();
