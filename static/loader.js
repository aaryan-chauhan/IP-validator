let loaderInterval;
const rollingNumbers = document.getElementById('rolling-numbers');

window.startLoader = function (type) {
    const chars = type === 'ipv4' ? '0123456789' : '0123456789ABCDEF';
    const length = type === 'ipv4' ? 12 : 32; // approximation of visual length

    if (loaderInterval) clearInterval(loaderInterval);

    loaderInterval = setInterval(() => {
        let text = '';
        // Generate random string of appropriate chars to simulate "rolling"
        // Or literally count up? 
        // "Animated loader that shows rolling numbers: IPv4 -> numbers 0-255, IPv6 -> hex numbers 0-FFFF"
        // This implies it should CYCLE through numbers.

        if (type === 'ipv4') {
            // Random number 0-255
            text = Math.floor(Math.random() * 256) + "." +
                Math.floor(Math.random() * 256) + "." +
                Math.floor(Math.random() * 256) + "." +
                Math.floor(Math.random() * 256);
        } else {
            // Random hex
            let parts = [];
            for (let i = 0; i < 8; i++) {
                parts.push(Math.floor(Math.random() * 65536).toString(16).toUpperCase());
            }
            text = parts.join(':');
        }

        if (rollingNumbers) rollingNumbers.textContent = text;
    }, 50);
};

window.stopLoader = function () {
    if (loaderInterval) clearInterval(loaderInterval);
    if (rollingNumbers) rollingNumbers.textContent = '';
};
