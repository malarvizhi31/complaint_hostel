(function () {
    const API_BASE = (typeof window !== 'undefined' && window.location.origin && window.location.origin.startsWith('http'))
        ? '' : 'http://localhost:8081';

    const form = document.getElementById('trackForm');
    const trackEmail = document.getElementById('trackEmail');
    const trackBtn = document.getElementById('trackBtn');
    const trackMessage = document.getElementById('trackMessage');
    const resultsSection = document.getElementById('resultsSection');
    const resultsContent = document.getElementById('resultsContent');

    function showMessage(text, isError) {
        trackMessage.textContent = text;
        trackMessage.className = 'message show ' + (isError ? 'error' : 'success');
    }

    function hideMessage() {
        trackMessage.className = 'message';
    }

    function formatDate(isoString) {
        if (!isoString) return '—';
        const d = new Date(isoString);
        return d.toLocaleString();
    }

    function renderTable(complaints) {
        if (!complaints || complaints.length === 0) {
            resultsContent.innerHTML = '<p class="empty-state">No complaints found for this email.</p>';
            resultsSection.style.display = 'block';
            return;
        }

        let html = '<table><thead><tr>';
        html += '<th>Date</th><th>Complaint</th><th>Status</th>';
        html += '</tr></thead><tbody>';

        complaints.forEach(function (c) {
            const status = c.solved ? 'Solved' : 'Under Review';
            const statusClass = c.solved ? 'status-solved' : 'status-review';
            html += '<tr>';
            html += '<td>' + formatDate(c.createdAt) + '</td>';
            html += '<td>' + (c.complaintText || '').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</td>';
            html += '<td><span class="status-badge ' + statusClass + '">' + status + '</span></td>';
            html += '</tr>';
        });

        html += '</tbody></table>';
        resultsContent.innerHTML = html;
        resultsSection.style.display = 'block';
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        hideMessage();
        resultsSection.style.display = 'none';
        trackBtn.disabled = true;

        const email = trackEmail.value.trim();

        try {
            const res = await fetch(API_BASE + '/api/complaints/by-email?email=' + encodeURIComponent(email));
            if (!res.ok) {
                if (res.status === 400) throw new Error('Please enter a valid email.');
                throw new Error('Could not fetch complaints. Try again.');
            }
            const complaints = await res.json();
            renderTable(complaints);
            if (complaints.length > 0) {
                showMessage('Found ' + complaints.length + ' complaint(s) for this email.');
            } else {
                showMessage('No complaints found for this email.');
            }
        } catch (err) {
            showMessage(err.message || 'Cannot connect to server. Make sure the application is running and open http://localhost:8081 in your browser.', true);
        } finally {
            trackBtn.disabled = false;
        }
    });
})();
