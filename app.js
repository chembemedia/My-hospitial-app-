document.addEventListener('DOMContentLoaded', () => {
    // --- State & DOM Elements ---
    const loginView = document.getElementById('login-view');
    const mainView = document.getElementById('main-view');
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const logoutBtn = document.getElementById('logout-btn');

    // Language
    const langSelect = document.getElementById('language-switch');

    // Nav
    const navItems = document.querySelectorAll('.nav-item[data-target]');
    const sections = document.querySelectorAll('.page-section');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const appNav = document.querySelector('.app-nav');

    // --- Authentication ---
    const isAuthenticated = localStorage.getItem('myhospital_auth');
    if (isAuthenticated) {
        showMainView();
    } else {
        loginView.classList.add('active');
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = usernameInput.value.trim();
        const pass = passwordInput.value.trim();

        if (user === 'patient' && pass === '12345') {
            localStorage.setItem('myhospital_auth', 'true');
            showToast('Login successful!', 'success');
            loginView.classList.remove('active');
            showMainView();
        } else {
            showToast('Invalid credentials. Use patient / 12345', 'danger');
        }
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('myhospital_auth');
        mainView.classList.remove('active');
        loginView.classList.add('active');
        usernameInput.value = '';
        passwordInput.value = '';
    });

    function showMainView() {
        mainView.classList.add('active');
        // Stop stream if any on out
    }

    // --- Navigation ---
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            if(!target) return;

            // highlight nav
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            // show section
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(`${target}-section`).classList.add('active');

            // close mobile menu
            if (appNav.classList.contains('open')) {
                appNav.classList.remove('open');
            }
        });
    });

    mobileMenuBtn.addEventListener('click', () => {
        appNav.classList.toggle('open');
    });

    // --- Appointment Booking ---
    const bookingForm = document.getElementById('booking-form');
    const bookingResult = document.getElementById('booking-result');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const clinicSelect = bookingForm.querySelector('select');
        const clinicName = clinicSelect.options[clinicSelect.selectedIndex].text;
        const dateInput = bookingForm.querySelector('input[type="date"]').value;
        const dateObj = new Date(dateInput);
        const formattedDate = dateObj.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
        
        bookingResult.innerHTML = `<strong>${clinicName} Appointment</strong> &ndash; ${formattedDate || '20 Nov 2025'} &ndash; Confirmed`;
        bookingResult.classList.remove('hidden');
        bookingResult.classList.add('success');
        showToast('Appointment Confirmed!', 'success');
    });

    // Referral Upload
    const uploadZone = document.getElementById('referral-upload-zone');
    uploadZone.addEventListener('click', () => {
        setTimeout(() => {
            uploadZone.innerHTML = '<i class="ri-check-line" style="color:var(--success)"></i><p>Referral Uploaded Successfully</p>';
            uploadZone.style.borderColor = 'var(--success)';
            showToast('File uploaded', 'success');
        }, 800);
    });

    // --- Telemedicine ---
    const startCallBtn = document.getElementById('start-call-btn');
    const endCallBtn = document.getElementById('end-call-btn');
    const userCamera = document.getElementById('user-camera');
    const drOverlay = document.getElementById('dr-overlay');
    const camIcon = document.getElementById('cam-icon');
    let mediastream = null;

    startCallBtn.addEventListener('click', async () => {
        startCallBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Connecting...';
        
        try {
            mediastream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            userCamera.srcObject = mediastream;
            
            setTimeout(() => {
                userCamera.classList.remove('hidden');
                camIcon.classList.add('hidden');
                drOverlay.classList.remove('hidden');
                
                startCallBtn.classList.add('hidden');
                endCallBtn.classList.remove('hidden');
                showToast('Connected to Dr. Banda', 'success');
            }, 1000); // simulate connection delay
        } catch (err) {
            console.error("Camera error:", err);
            startCallBtn.innerHTML = '<i class="ri-error-warning-line"></i> Camera Permission Denied';
            showToast('Please allow camera access to start telehealth viewing.', 'danger');
        }
    });

    endCallBtn.addEventListener('click', () => {
        if(mediastream) {
            mediastream.getTracks().forEach(t => t.stop());
        }
        userCamera.srcObject = null;
        userCamera.classList.add('hidden');
        camIcon.classList.remove('hidden');
        drOverlay.classList.add('hidden');
        
        endCallBtn.classList.add('hidden');
        startCallBtn.classList.remove('hidden');
        startCallBtn.innerHTML = '<i class="ri-phone-camera-line"></i> Connecting to Dr. Banda...';
        showToast('Call Ended', 'warning');
    });

    // --- Chat Pharmacist ---
    const chatInput = document.getElementById('chat-input');
    const sendMsgBtn = document.getElementById('send-msg-btn');
    const chatBox = document.getElementById('chat-box');

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `message ${sender}`;
        let inner = '';
        if(sender === 'bot') {
            inner += `<img src="https://ui-avatars.com/api/?name=Pharm&background=e6fcf5&color=087f5b" alt="Bot">`;
        }
        inner += `<div class="msg-bubble">${text}</div>`;
        div.innerHTML = inner;
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    sendMsgBtn.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') handleChat();
    });

    function handleChat() {
        const val = chatInput.value.trim();
        if(!val) return;
        
        addMessage(val, 'user');
        chatInput.value = '';
        
        setTimeout(() => {
            const lower = val.toLowerCase();
            if (lower.includes('atorvastatin') || lower.includes('side effect')) {
                addMessage("Common side effects of Atorvastatin include muscle pain, weakness, and mild nausea. If you experience severe muscle pain, please book an appointment to see the doctor.", 'bot');
            } else if (lower.includes('hello') || lower.includes('hi')) {
                addMessage("Hello! How can the pharmacy team assist you today?", 'bot');
            } else {
                addMessage("I am a virtual assistant. Let me forward your query to our human pharmacist. They will reply shortly.", 'bot');
            }
        }, 600);
    }

    // --- Billing ---
    const payNowBtn = document.getElementById('pay-now-btn');
    const paymentReceipt = document.getElementById('payment-receipt');
    payNowBtn.addEventListener('click', () => {
        payNowBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Processing...';
        payNowBtn.disabled = true;
        
        setTimeout(() => {
            payNowBtn.innerHTML = 'Pay K150.00';
            payNowBtn.disabled = false;
            
            paymentReceipt.innerHTML = `
                <h4>Payment Successful <i class="ri-checkbox-circle-fill"></i></h4>
                <p>Digital Receipt Generated. MoMo Ref: ZM-${Math.floor(Math.random()*100000)}</p>
            `;
            paymentReceipt.classList.remove('hidden');
            showToast('Mobile Money Payment Success', 'success');
        }, 1500);
    });

    // --- Queue Tracker Simulation ---
    setInterval(() => {
        const tracker = document.querySelector('.queue-number');
        if(tracker && Math.random() > 0.8) {
            let current = parseInt(tracker.querySelector('span').innerText.replace('#', ''));
            if(current > 1) {
                tracker.innerHTML = `You are <span>#${current - 1}</span> in line.`;
                showToast(`Queue jumped! You are now #${current - 1}`, 'warning');
            }
        }
    }, 10000);

    // --- PDF Downloads ---
    document.querySelectorAll('.download-pdf-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const rowTarget = e.currentTarget.parentElement.querySelector('h3').innerText;
            showToast(`Downloading PDF: ${rowTarget}...`, 'success');
        });
    });

    // --- Language Simulation ---
    const texts = {
        en: {
            'login-desc': "Enter your NRC/Passport or demo credentials to login.",
            'welcome': "Welcome, Patient!"
        },
        ny: {
            'login-desc': "Lowezani NRC kapena Passport yanu kuti mulowe.",
            'welcome': "Muli bwanji, Odwala!"
        },
        be: {
            'login-desc': "Bikeni NRC nangu Passport yenu pakuti mwingile.",
            'welcome': "Mwapoleni, Mulwele!"
        }
    };
    langSelect.addEventListener('change', (e) => {
        const lang = e.target.value;
        document.querySelectorAll('[data-lang]').forEach(el => {
            const key = el.getAttribute('data-lang');
            if(texts[lang] && texts[lang][key]) {
                el.innerText = texts[lang][key];
            }
        });
        showToast(`Language changed to ${e.target.options[e.target.selectedIndex].text}`, 'success');
    });

    // --- User Journey Simulation ---
    const startJourneyBtn = document.getElementById('start-journey-btn');
    startJourneyBtn.addEventListener('click', () => {
        startJourneyBtn.disabled = true;
        let step = 0;
        
        const journeySteps = [
            { t: 1000, msg: "Simulation: Patient uploads referral letter.", action: () => { document.querySelector('[data-target="appointments"]').click(); showToast("Referral Upload Step", "warning"); } },
            { t: 4000, msg: "Simulation: Appt Confirmation Received.", action: () => { showToast("Notification: Appointment Confirmed for 20 Nov", "success"); }},
            { t: 7000, msg: "Simulation: Paying Hospital Fee via Mobile Money.", action: () => { document.querySelector('[data-target="billing"]').click(); showToast("Billing Module Accessed", "warning"); }},
            { t: 10000, msg: "Simulation: Using Map to Wayfind.", action: () => { document.querySelector('[data-target="wayfinding"]').click(); showToast("Map Wayfinding Engine Started", "warning"); }},
            { t: 13000, msg: "Simulation: Receiving Lab Results internally.", action: () => { document.querySelector('[data-target="records"]').click(); showToast("New Lab Result Added: Malaria Test", "success"); }},
            { t: 16000, msg: "Simulation Over. Returning to Dashboard.", action: () => { document.querySelector('[data-target="home"]').click(); startJourneyBtn.disabled = false; showToast("Journey Completed", "success"); }}
        ];

        journeySteps.forEach(s => {
            setTimeout(s.action, s.t);
        });
    });

    // --- Toast Function ---
    function showToast(message, type = 'primary') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let icon = 'ri-notification-3-line';
        if(type === 'success') icon = 'ri-checkbox-circle-fill';
        if(type === 'danger') icon = 'ri-error-warning-fill';
        
        toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s ease reverse forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
});
