document.addEventListener('DOMContentLoaded', () => {
    // Navigation
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // IP Handling
    const btnIpv4 = document.getElementById('btn-ipv4');
    const btnIpv6 = document.getElementById('btn-ipv6');
    const ipInput = document.getElementById('ip-input');
    const validateBtn = document.getElementById('validate-btn');
    const loader = document.getElementById('loader');
    const resultCard = document.getElementById('result-card');
    const resultTitle = document.getElementById('result-title');
    const resultMessage = document.getElementById('result-message');

    let currentType = 'ipv4';

    if (btnIpv4 && btnIpv6) {
        btnIpv4.addEventListener('click', () => {
            currentType = 'ipv4';
            btnIpv4.classList.add('active');
            btnIpv6.classList.remove('active');
            ipInput.placeholder = 'Enter IPv4 Address (e.g., 192.168.1.1)';
            clearResult();
        });

        btnIpv6.addEventListener('click', () => {
            currentType = 'ipv6';
            btnIpv6.classList.add('active');
            btnIpv4.classList.remove('active');
            ipInput.placeholder = 'Enter IPv6 Address (e.g., 2001:0db8::1)';
            clearResult();
        });

        validateBtn.addEventListener('click', async () => {
            const ip = ipInput.value.trim();
            if (!ip) {
                showResult(false, "Please enter an IP address.");
                return;
            }

            // Show loader logic is handled in loader.js via events or helper, 
            // but for simplicity we can trigger start here.
            // Since loader.js is separate, we'll expose a global function or just duplicate logic?
            // "project structure ... static/loader.js"
            // I'll assume loader.js exposes `startLoader()` and `stopLoader()`.

            clearResult();
            loader.classList.remove('hidden');

            if (window.startLoader) window.startLoader(currentType);

            // Artificial delay to show animation (optional but looks nice)
            await new Promise(r => setTimeout(r, 1500));

            try {
                const response = await fetch('/validate', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ type: currentType, ip: ip })
                });

                const data = await response.json();

                if (window.stopLoader) window.stopLoader();
                loader.classList.add('hidden');

                showResult(data.valid, data.message);

            } catch (error) {
                if (window.stopLoader) window.stopLoader();
                loader.classList.add('hidden');
                showResult(false, "An error occurred while validating.");
                console.error(error);
            }
        });
    }

    function showResult(valid, message) {
        resultCard.classList.remove('hidden');
        resultTitle.textContent = valid ? 'Valid IP Address' : 'Invalid IP Address';
        resultTitle.className = valid ? 'success' : 'error';
        resultMessage.textContent = message;
    }

    function clearResult() {
        resultCard.classList.add('hidden');
        resultTitle.textContent = '';
        resultMessage.textContent = '';
    }
});
