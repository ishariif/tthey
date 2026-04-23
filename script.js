// Generate QR Code Function
function generateQRCode() {
    const input = document.getElementById('qrInput').value.trim();
    
    if (!input) {
        alert('Please enter some text to generate QR code!');
        return;
    }

    // Clear previous QR code
    document.getElementById('qrcodeDisplay').innerHTML = '';
    
    // Create new QR code
    new QRCode(document.getElementById('qrcodeDisplay'), {
        text: input,
        width: 300,
        height: 300,
        colorDark: "#1e3a8a",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    // Show download button
    document.getElementById('downloadBtn').style.display = 'block';
}

// Download QR Code Function
function downloadQRCode() {
    const canvas = document.querySelector('#qrcodeDisplay canvas');
    
    if (!canvas) {
        alert('Please generate a QR code first!');
        return;
    }

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = 'sapiento-qrcode.png';
    link.click();
}

// Allow Enter key to generate QR code
document.getElementById('qrInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        generateQRCode();
    }
});

// Add smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Pre-fill QR with business info on page load
window.addEventListener('load', function() {
    document.getElementById('qrInput').value = 'SAPIENTO\'S LEGIT TRADING PLATFORM\nPhone: 0549344404\nLocation: Accra Technical University';
});