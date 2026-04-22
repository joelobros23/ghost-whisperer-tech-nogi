document.addEventListener('DOMContentLoaded', () => {
    const spiritDevices = {
        emfScanner: { active: false, level: 0, sensitivity: 0.8 },
        spectralTranslator: { active: false, frequency: 432, messages: ["Greetings", "Cold", "Home", "Still here", "Watchful"] },
        thermalMap: { active: false, averageTemp: 72.4 }
    };

    const uiElements = {
        emfDisplay: document.getElementById('emf-level'),
        messageLog: document.getElementById('spirit-log'),
        scanBtn: document.getElementById('start-scan'),
        statusIndicator: document.querySelector('.status-dot'),
        deviceGrid: document.querySelector('.device-grid')
    };

    let activityInterval = null;

    const init = () => {
        setupEventListeners();
        console.log("AetherLink OS v1.0.4 - System Initialized.");
        console.log("Searching for local resonance signatures...");
    };

    const setupEventListeners = () => {
        if (uiElements.scanBtn) {
            uiElements.scanBtn.addEventListener('click', toggleSystemState);
        }

        document.querySelectorAll('.device-card').forEach(card => {
            card.addEventListener('mouseenter', () => triggerGlitchEffect(card));
        });
    };

    const toggleSystemState = () => {
        spiritDevices.emfScanner.active = !spiritDevices.emfScanner.active;
        
        if (spiritDevices.emfScanner.active) {
            uiElements.scanBtn.textContent = "DISCONNECT FROM PLANE";
            uiElements.scanBtn.classList.add('active');
            uiElements.statusIndicator.style.backgroundColor = '#00ff41';
            startSimulation();
        } else {
            uiElements.scanBtn.textContent = "ESTABLISH CONNECTION";
            uiElements.scanBtn.classList.remove('active');
            uiElements.statusIndicator.style.backgroundColor = '#ff4141';
            stopSimulation();
        }
    };

    const startSimulation = () => {
        activityInterval = setInterval(() => {
            updateEMF();
            if (Math.random() > 0.85) {
                receiveSpiritMessage();
            }
            if (Math.random() > 0.95) {
                simulatePowerFlicker();
            }
        }, 2000);
    };

    const stopSimulation = () => {
        clearInterval(activityInterval);
        if (uiElements.emfDisplay) uiElements.emfDisplay.textContent = "0.0";
    };

    const updateEMF = () => {
        spiritDevices.emfScanner.level = (Math.random() * 5 * spiritDevices.emfScanner.sensitivity).toFixed(1);
        if (uiElements.emfDisplay) {
            uiElements.emfDisplay.textContent = spiritDevices.emfScanner.level;
            const color = spiritDevices.emfScanner.level > 3.5 ? '#ff4141' : '#00ff41';
            uiElements.emfDisplay.style.color = color;
        }
    };

    const receiveSpiritMessage = () => {
        const msg = spiritDevices.spectralTranslator.messages[Math.floor(Math.random() * spiritDevices.spectralTranslator.messages.length)];
        const timestamp = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        if (uiElements.messageLog) {
            const entry = document.createElement('div');
            entry.className = 'log-entry';
            entry.innerHTML = `<span class="time">[${timestamp}]</span> <span class="origin">ENTITY_01:</span> ${msg}`;
            uiElements.messageLog.prepend(entry);

            if (uiElements.messageLog.childNodes.length > 5) {
                uiElements.messageLog.removeChild(uiElements.messageLog.lastChild);
            }
        }
    };

    const triggerGlitchEffect = (element) => {
        element.style.transform = `translate(${Math.random() * 2}px, ${Math.random() * 2}px)`;
        element.style.filter = `hue-rotate(${Math.random() * 90}deg) brightness(1.2)`;
        
        setTimeout(() => {
            element.style.transform = 'translate(0, 0)';
            element.style.filter = 'none';
        }, 150);
    };

    const simulatePowerFlicker = () => {
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(0,0,0,0.4)';
        overlay.style.zIndex = '9999';
        overlay.style.pointerEvents = 'none';
        
        document.body.appendChild(overlay);
        
        setTimeout(() => {
            document.body.removeChild(overlay);
        }, 50);

        console.warn("Anomalous voltage drop detected in Section 4G.");
    };

    init();
});