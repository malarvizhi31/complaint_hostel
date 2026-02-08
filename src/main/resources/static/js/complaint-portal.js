(function () {
    // Use same origin when served by app; when opened as file://, point to backend
    const API_BASE = (typeof window !== 'undefined' && window.location.origin && window.location.origin.startsWith('http'))
        ? '' : 'http://localhost:8081';

    const form = document.getElementById('complaintForm');
    const messageEl = document.getElementById('message');
    const submitBtn = document.getElementById('submitBtn');

    function showMessage(text, isError) {
        messageEl.textContent = text;
        messageEl.className = 'message show ' + (isError ? 'error' : 'success');
    }

    function hideMessage() {
        messageEl.className = 'message';
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        hideMessage();
        submitBtn.disabled = true;

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const complaintText = document.getElementById('complaint').value.trim();

        try {
            const res = await fetch(API_BASE + '/api/complaints', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, complaintText })
            });

            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.message || 'Failed to submit complaint');
            }

            showMessage('Complaint submitted successfully. We will look into it.');
            form.reset();
        } catch (err) {
            showMessage(err.message || 'Cannot connect to server. Make sure the application is running and open http://localhost:8081 in your browser.', true);
        } finally {
            submitBtn.disabled = false;
        }
    });
})();
