# MyHospital Zambia 🏥

> "Bridging the gap between Zambia’s hospitals and the people through digital healthcare."

MyHospital Zambia is a frontend-only digital healthcare platform simulator built specifically designed for patients and guardians across Zambia. It provides a realistic, highly interactive, and aesthetically modern user experience featuring robust simulations of real-world hospital software modules.

## 🌟 Core Features Built-in

- **Secure Local Authentication Flow**: Simulate logging in using an NRC/Passport number with OTP verification (Demo login provided built on `LocalStorage`).
- **Interactive Dashboard & Queue Tracking**: View mocked next appointments, vitals, and a realistic randomized live Queue Position tracker.
- **Appointments & Referrals**: Simulate booking OPD visits (Cardiology, Orthopedics, Pediatrics) and upload referral letters with interactive front-end visual feedback.
- **Digital Health Records**: View diagnosis history, and trigger simulated downloads for Lab and Radiology PDFs.
- **Medications & Reminders**: Track daily active prescriptions with toggleable automated reminders.
- **Telemedicine Hook**: Integrates the native browser device camera (using standard WebRTC/`getUserMedia`) to securely simulate a remote consultation with "Dr. Banda".
- **Automated Pharmacist Chat**: A sleek interactive messaging board natively detecting keywords (e.g. asking for `atorvastatin` side effects) and offering robotic logic replies without external APIs.
- **Zambian Mobile Money Integration**: Mock checkout workflow utilizing domestic telecom providers (Airtel Money, MTN MoMo, Zamtel Kwacha) simulating digital receipt generation delays.
- **Hospital Wayfinding Engine**: Features an interactive simulated campus map component ensuring patients can digitally find the OPD, Labs and Pharmacy.
- **Language Native Switcher**: One-click toggling system instantly translating the initial dashboard text to English, Nyanja, and Bemba natively in JS. 
- **Macro User-Journey Action**: Dedicated UI component allowing evaluators to "Simulate Patient Journey", running an automated time-looped script verifying core mechanics like notifications and page traversals automatically.

## 🛠 Tech Stack

Built relying on clean frontend fundamentals to maintain zero backend-dependency:
- **HTML5**: Semantically structured for an organized Document Object Model.
- **CSS3** (Raw/Vanilla CSS): Leveraging highly advanced design protocols—blur backdrops (Glassmorphism), CSS Variables (`:root`), flex/grid layouts, dropping Tailwind to ensure max granular premium control.
- **JavaScript (ES6)**: Raw logic routing handling DOM manipulation, Macro timers, Form listening, and WebRTC streaming.
- **Google Fonts & Remix Icons**: Leveraging *"Outfit"* as a premium typography suite layered against ultra-modern lightweight vectors.

## 💻 How to Run

1. Clone or download this repository.
2. Open the directory containing the project.
3. Simply launch/double-click the `index.html` file into any modern web browser.
4. **Demo Login Credentials**: Username: `patient` | Password: `12345`

*Designed by Chembe Media Agency*
