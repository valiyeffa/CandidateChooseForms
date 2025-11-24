// ============================================
// VOTING SYSTEM - ENHANCED WITH ENCRYPTION
// ============================================

// Encryption Secret Key
const SECRET_KEY = 'election-secure-2025';

// Storage Keys
const STORAGE_KEYS = {
    VOTERS: 'voting_system_voters',
    VOTES: 'voting_system_votes',
    VOTE_DETAILS: 'voting_system_vote_details',
    CURRENT_VOTER: 'voting_system_current_voter',
    ENCRYPTED_VOTES: 'voting_system_encrypted_votes',
    VOTED_VOTERS: 'voting_system_voted_voters', // Encrypted voter IDs
    DEVICE_IDS: 'voting_system_device_ids', // Encrypted device fingerprints
    AUDIT_LOGS: 'voting_system_audit_logs',
    SYSTEM_CONFIG: 'voting_system_config', // Voting status, countdown timer
    QR_CODES: 'voting_system_qr_codes'
};

// ============================================
// ENCRYPTION FUNCTIONS
// ============================================

/**
 * Encrypt data using AES
 */
function encryptData(data) {
    try {
        if (typeof CryptoJS === 'undefined') {
            console.warn('CryptoJS not loaded, storing unencrypted');
            return JSON.stringify(data);
        }
        return CryptoJS.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
    } catch (error) {
        console.error('Encryption error:', error);
        return JSON.stringify(data);
    }
}

/**
 * Decrypt data using AES
 */
function decryptData(encryptedData) {
    try {
        if (typeof CryptoJS === 'undefined') {
            return JSON.parse(encryptedData);
        }
        const bytes = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
        return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
    } catch (error) {
        console.error('Decryption error:', error);
        try {
            return JSON.parse(encryptedData);
        } catch (e) {
            return null;
        }
    }
}

// ============================================
// DEVICE FINGERPRINTING
// ============================================

let deviceFingerprint = null;

/**
 * Get device fingerprint
 */
async function getDeviceFingerprint() {
    if (deviceFingerprint) return deviceFingerprint;
    
    try {
        if (typeof FingerprintJS === 'undefined') {
            // Fallback: generate simple fingerprint
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            ctx.textBaseline = 'top';
            ctx.font = '14px Arial';
            ctx.textBaseline = 'alphabetic';
            ctx.fillText('Device fingerprint', 2, 2);
            const fingerprint = canvas.toDataURL();
            deviceFingerprint = btoa(fingerprint).substring(0, 32);
            return deviceFingerprint;
        }
        
        const fp = await FingerprintJS.load();
        const result = await fp.get();
        deviceFingerprint = result.visitorId;
        return deviceFingerprint;
    } catch (error) {
        console.error('Fingerprint error:', error);
        deviceFingerprint = 'fallback-' + Date.now();
        return deviceFingerprint;
    }
}

/**
 * Check if device already used
 */
function isDeviceUsed(fingerprint) {
    const deviceIds = getStorageData(STORAGE_KEYS.DEVICE_IDS) || [];
    const encryptedFp = encryptData(fingerprint);
    return deviceIds.includes(encryptedFp);
}

/**
 * Add device to used list
 */
function addDevice(fingerprint) {
    const deviceIds = getStorageData(STORAGE_KEYS.DEVICE_IDS) || [];
    const encryptedFp = encryptData(fingerprint);
    if (!deviceIds.includes(encryptedFp)) {
        deviceIds.push(encryptedFp);
        setStorageData(STORAGE_KEYS.DEVICE_IDS, deviceIds);
    }
}

// ============================================
// AUDIT LOG SYSTEM
// ============================================

/**
 * Add audit log entry
 */
function addAuditLog(event, user, device = null, additionalData = {}) {
    const logs = getStorageData(STORAGE_KEYS.AUDIT_LOGS) || [];
    const logEntry = {
        id: logs.length + 1,
        event: event,
        user: user || 'system',
        device: device || deviceFingerprint || 'unknown',
        time: new Date().toISOString(),
        ...additionalData
    };
    logs.push(logEntry);
    setStorageData(STORAGE_KEYS.AUDIT_LOGS, logs);
    return logEntry;
}

/**
 * Get audit logs
 */
function getAuditLogs(filter = {}) {
    let logs = getStorageData(STORAGE_KEYS.AUDIT_LOGS) || [];
    
    if (filter.event) {
        logs = logs.filter(log => log.event === filter.event);
    }
    if (filter.user) {
        logs = logs.filter(log => log.user.includes(filter.user));
    }
    if (filter.device) {
        logs = logs.filter(log => log.device.includes(filter.device));
    }
    
    return logs;
}

// ============================================
// COUNTDOWN TIMER SYSTEM
// ============================================

let countdownInterval = null;

/**
 * Get system config
 */
function getSystemConfig() {
    return getStorageData(STORAGE_KEYS.SYSTEM_CONFIG) || {
        votingOpen: true,
        countdownEnd: null
    };
}

/**
 * Set system config
 */
function setSystemConfig(config) {
    setStorageData(STORAGE_KEYS.SYSTEM_CONFIG, config);
}

/**
 * Check if voting is open
 */
function isVotingOpen() {
    const config = getSystemConfig();
    if (!config.votingOpen) return false;
    
    if (config.countdownEnd) {
        const now = new Date().getTime();
        const end = new Date(config.countdownEnd).getTime();
        return now < end;
    }
    
    return true;
}

/**
 * Update countdown timer display
 */
function updateCountdownTimer() {
    const config = getSystemConfig();
    const timerEl = document.getElementById('countdownTimer');
    const banner = document.getElementById('countdownBanner');
    
    if (!config.countdownEnd || !timerEl) return;
    
    const now = new Date().getTime();
    const end = new Date(config.countdownEnd).getTime();
    const diff = end - now;
    
    if (diff <= 0) {
        if (timerEl) timerEl.textContent = '00:00:00';
        setSystemConfig({ ...config, votingOpen: false });
        if (banner) banner.style.display = 'none';
        return;
    }
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    const timeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    if (timerEl) timerEl.textContent = timeString;
    if (banner) banner.style.display = 'block';
}

/**
 * Start countdown timer
 */
function startCountdownTimer() {
    if (countdownInterval) clearInterval(countdownInterval);
    updateCountdownTimer();
    countdownInterval = setInterval(updateCountdownTimer, 1000);
}

// ============================================
// QR CODE GENERATION
// ============================================

/**
 * Generate QR code for voter
 */
function generateQRCode(voterData) {
    const qrData = encryptData(voterData);
    const qrContainer = document.getElementById('qrcode');
    
    if (qrContainer && typeof QRCode !== 'undefined') {
        qrContainer.innerHTML = '';
        new QRCode(qrContainer, {
            text: qrData,
            width: 200,
            height: 200,
            colorDark: '#1A73E8',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.L
        });
        
        // Save QR code data
        const qrCodes = getStorageData(STORAGE_KEYS.QR_CODES) || {};
        qrCodes[voterData.id] = qrData;
        setStorageData(STORAGE_KEYS.QR_CODES, qrCodes);
    }
}

// ============================================
// DARK MODE
// ============================================

/**
 * Toggle dark mode
 */
function toggleDarkMode() {
    const body = document.body;
    const isDark = body.classList.toggle('dark');
    localStorage.setItem('voting_system_dark_mode', isDark);
}

/**
 * Initialize dark mode
 */
function initDarkMode() {
    const isDark = localStorage.getItem('voting_system_dark_mode') === 'true';
    if (isDark) {
        document.body.classList.add('dark');
    }
}

// Candidate Data
const CANDIDATES = [
    {
        id: 'candidate_1',
        name: 'Elçin Məmmədov',
        party: 'Müstəqil',
        description: 'Təhsil islahatları və müasir təhsil sisteminin yaradılması üçün çalışır. Müəllimlərin maddi vəziyyətinin yaxşılaşdırılması və təhsil infrastrukturlarının təkmilləşdirilməsi əsas prioritetlərdir.',
        photo: 'assets/candidate1.jpg'
    },
    {
        id: 'candidate_2',
        name: 'Ləman Əliyeva',
        party: 'Müstəqil',
        description: 'Sağlamlıq sisteminin təkmilləşdirilməsi və xalqın pulsuz, keyfiyyətli tibbi xidmətə çıxışının təmin edilməsi üçün fəaliyyət göstərir.',
        photo: 'assets/candidate2.jpg'
    },
    {
        id: 'candidate_3',
        name: 'Murad Quliyev',
        party: 'Müstəqil',
        description: 'İqtisadi inkişaf, kiçik və orta biznesin dəstəklənməsi və iş yerlərinin artırılması üçün konkret addımlar atır.',
        photo: 'assets/candidate3.jpg'
    },
    {
        id: 'candidate_4',
        name: 'Nigər Hüseyn',
        party: 'Müstəqil',
        description: 'Gənclərin işə düzəlməsi, innovasiya və texnologiyaların tətbiqi, startapların dəstəklənməsi sahələrində fəaliyyət göstərir.',
        photo: 'assets/candidate4.jpg'
    }
];

const ADMIN_PIN = '2025';

const candidateAuth = {
    candidate_1: { name: "Elçin Məmmədov", pin: "1111" },
    candidate_2: { name: "Ləman Əliyeva", pin: "2222" },
    candidate_3: { name: "Murad Quliyev", pin: "3333" },
    candidate_4: { name: "Nigər Hüseyn", pin: "4444" }
};


function getStorageData(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
}

/**
 * Save data to localStorage
 */
function setStorageData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error writing to localStorage:', error);
        return false;
    }
}

/**
 * Get all voters
 */
function getAllVoters() {
    return getStorageData(STORAGE_KEYS.VOTERS) || [];
}

/**
 * Check if voter ID exists (check encrypted list)
 */
function isVoterIdExists(voterId) {
    const encryptedVoters = getStorageData(STORAGE_KEYS.VOTED_VOTERS) || [];
    const encryptedId = encryptData(voterId.toUpperCase());
    return encryptedVoters.includes(encryptedId);
}

/**
 * Add new voter
 */
function addVoter(name, id) {
    const voters = getAllVoters();
    const newVoter = {
        name: name.trim(),
        id: id.toUpperCase(),
        timestamp: new Date().toISOString()
    };
    voters.push(newVoter);
    setStorageData(STORAGE_KEYS.VOTERS, voters);
    return newVoter;
}

/**
 * Get all votes
 */
function getAllVotes() {
    return getStorageData(STORAGE_KEYS.VOTES) || {};
}

/**
 * Get votes for a specific candidate
 */
function getCandidateVotes(candidateId) {
    const votes = getAllVotes();
    return votes[candidateId] || 0;
}

/**
 * Get vote details (which voters voted for which candidate)
 */
function getVoteDetails() {
    return getStorageData(STORAGE_KEYS.VOTE_DETAILS) || {};
}

/**
 * Add vote for a candidate and track voter details (with encryption)
 */
function addVote(candidateId) {
    const currentVoter = getStorageData(STORAGE_KEYS.CURRENT_VOTER);
    if (!currentVoter) {
        throw new Error('No current voter found');
    }

    // Get device fingerprint
    getDeviceFingerprint().then(fingerprint => {
        // Add audit log
        addAuditLog('vote', currentVoter.id, fingerprint, {
            candidate: candidateId
        });
    });

    // Update vote count
    const votes = getAllVotes();
    if (!votes[candidateId]) {
        votes[candidateId] = 0;
    }
    votes[candidateId]++;
    setStorageData(STORAGE_KEYS.VOTES, votes);

    // Store encrypted vote details
    const encryptedVotes = getStorageData(STORAGE_KEYS.ENCRYPTED_VOTES) || {};
    if (!encryptedVotes[candidateId]) {
        encryptedVotes[candidateId] = { count: 0, voters: [] };
    }
    encryptedVotes[candidateId].count = votes[candidateId];
    
    // Encrypt voter data
    const encryptedVoterData = encryptData({
        voterId: currentVoter.id,
        voterName: currentVoter.name,
        region: currentVoter.region || '',
        timestamp: new Date().toISOString()
    });
    encryptedVotes[candidateId].voters.push(encryptedVoterData);
    setStorageData(STORAGE_KEYS.ENCRYPTED_VOTES, encryptedVotes);

    // Also store unencrypted for candidate dashboard (can be removed for production)
    const voteDetails = getVoteDetails();
    if (!voteDetails[candidateId]) {
        voteDetails[candidateId] = [];
    }
    voteDetails[candidateId].push({
        voterId: currentVoter.id,
        voterName: currentVoter.name,
        region: currentVoter.region || '',
        timestamp: new Date().toISOString()
    });
    setStorageData(STORAGE_KEYS.VOTE_DETAILS, voteDetails);

    // Add to encrypted voted voters list
    const encryptedVoters = getStorageData(STORAGE_KEYS.VOTED_VOTERS) || [];
    const encryptedId = encryptData(currentVoter.id);
    if (!encryptedVoters.includes(encryptedId)) {
        encryptedVoters.push(encryptedId);
        setStorageData(STORAGE_KEYS.VOTED_VOTERS, encryptedVoters);
    }

    return votes;
}

/**
 * Get voters who voted for a specific candidate
 */
function getVotersForCandidate(candidateId) {
    const voteDetails = getVoteDetails();
    return voteDetails[candidateId] || [];
}

/**
 * Check if current voter has already voted
 */
function hasCurrentVoterVoted() {
    const currentVoter = getStorageData(STORAGE_KEYS.CURRENT_VOTER);
    if (!currentVoter) return false;
    
    const voters = getAllVoters();
    const voter = voters.find(v => v.id === currentVoter.id);
    return voter && voter.hasVoted === true;
}

/**
 * Mark current voter as voted
 */
function markVoterAsVoted() {
    const currentVoter = getStorageData(STORAGE_KEYS.CURRENT_VOTER);
    if (!currentVoter) return;
    
    const voters = getAllVoters();
    const voterIndex = voters.findIndex(v => v.id === currentVoter.id);
    if (voterIndex !== -1) {
        voters[voterIndex].hasVoted = true;
        voters[voterIndex].votedAt = new Date().toISOString();
        setStorageData(STORAGE_KEYS.VOTERS, voters);
    }
}

/**
 * Get total vote count
 */
function getTotalVotes() {
    const votes = getAllVotes();
    return Object.values(votes).reduce((sum, count) => sum + count, 0);
}

/**
 * Get total voters count
 */
function getTotalVoters() {
    return getAllVoters().length;
}

function validateVoterId(id) {
    const regex = /^[A-Za-z0-9]{7}$/;
    return regex.test(id);
}

/**
 * Validate name (at least 2 characters, letters only)
 */
function validateName(name) {
    const trimmed = name.trim();
    if (trimmed.length < 2) return false;
    const pattern = /^[a-zA-ZəöüığşçƏÖÜIĞŞÇ\s]+$/;
    return pattern.test(trimmed);
}

// ============================================
// INDEX PAGE - LOGIN/IDENTIFICATION
// ============================================

async function initializeIndexPage() {
    // Initialize dark mode
    initDarkMode();
    
    // Start countdown timer
    startCountdownTimer();
    
    // Update language
    if (typeof updatePageLanguage === 'function') {
        updatePageLanguage();
    }
    
    const voterForm = document.getElementById('voterForm');
    const voterNameInput = document.getElementById('voterName');
    const voterIdInput = document.getElementById('voterId');
    const dateOfBirthInput = document.getElementById('dateOfBirth');
    const regionInput = document.getElementById('region');
    const nameError = document.getElementById('nameError');
    const idError = document.getElementById('idError');
    const dobError = document.getElementById('dobError');
    const regionError = document.getElementById('regionError');
    const duplicateAlert = document.getElementById('duplicateAlert');
    const deviceAlert = document.getElementById('deviceAlert');
    const qrCodeContainer = document.getElementById('qrCodeContainer');

    if (!voterForm) return;
    
    // Get device fingerprint
    const fingerprint = await getDeviceFingerprint();
    
    // Check if device already used
    if (isDeviceUsed(fingerprint)) {
        if (deviceAlert) deviceAlert.style.display = 'block';
    }

    // Format voter ID input (uppercase, auto-format)
    if (voterIdInput) {
        voterIdInput.addEventListener('input', (e) => {
            let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
            if (value.length > 9) value = value.substring(0, 9);
            e.target.value = value;
            clearError(idError);
        });
    }

    // Real-time validation
    if (voterNameInput) {
        voterNameInput.addEventListener('blur', () => {
            if (!validateName(voterNameInput.value)) {
                showError(nameError, 'Ad soyad ən azı 2 simvol olmalıdır və yalnız hərflərdən ibarət olmalıdır');
            } else {
                clearError(nameError);
            }
        });
    }

    if (voterIdInput) {
        voterIdInput.addEventListener('blur', () => {
            if (!validateVoterId(voterIdInput.value)) {
                showError(idError, 'Düzgün FIN kod daxil edin (2 hərf + 7 rəqəm)');
            } else {
                clearError(idError);
            }
        });
    }

    // Form submission
    voterForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Check if voting is open
        if (!isVotingOpen()) {
            alert(t('votingClosed') || 'Səsvermə bağlıdır');
            return;
        }

        const name = voterNameInput.value.trim();
        const id = voterIdInput.value.toUpperCase().trim();
        const dob = dateOfBirthInput ? dateOfBirthInput.value : '';
        const region = regionInput ? regionInput.value : '';

        // Reset errors
        clearError(nameError);
        clearError(idError);
        clearError(dobError);
        clearError(regionError);
        if (duplicateAlert) duplicateAlert.style.display = 'none';
        if (deviceAlert) deviceAlert.style.display = 'none';

        // Validate
        let isValid = true;

        if (!validateName(name)) {
            showError(nameError, t('fieldRequired') || 'Bu sahə mütləqdir');
            isValid = false;
        }

        if (!validateVoterId(id)) {
            showError(idError, t('invalidFormat') || 'Düzgün FIN kod daxil edin');
            isValid = false;
        }

        if (dateOfBirthInput && !dob) {
            showError(dobError, t('fieldRequired') || 'Bu sahə mütləqdir');
            isValid = false;
        }

        if (regionInput && !region) {
            showError(regionError, t('fieldRequired') || 'Bu sahə mütləqdir');
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        // Check device
        const fingerprint = await getDeviceFingerprint();
        if (isDeviceUsed(fingerprint)) {
            if (deviceAlert) deviceAlert.style.display = 'block';
            return;
        }

        // Check if voter ID already exists
        if (isVoterIdExists(id)) {
            if (duplicateAlert) duplicateAlert.style.display = 'block';
            showError(idError, t('alreadyVoted') || 'Bu FIN kod ilə artıq səs verilib');
            return;
        }

        // Add voter and save current voter
        const voter = {
            name: name.trim(),
            id: id.toUpperCase(),
            dateOfBirth: dob,
            region: region,
            timestamp: new Date().toISOString()
        };
        
        // Add to voters list
        const voters = getAllVoters();
        voters.push(voter);
        setStorageData(STORAGE_KEYS.VOTERS, voters);
        setStorageData(STORAGE_KEYS.CURRENT_VOTER, voter);

        // Add device
        addDevice(fingerprint);

        // Generate QR code
        generateQRCode(voter);
        if (qrCodeContainer) qrCodeContainer.style.display = 'block';

        // Add audit log
        addAuditLog('login', id, fingerprint, {
            name: name,
            region: region
        });

        // Show QR code briefly, then redirect
        setTimeout(() => {
            window.location.href = 'candidates.html';
        }, 2000);
    });
}

// ============================================
// CANDIDATES PAGE
// ============================================

function initializeCandidatesPage() {
    const currentVoter = getStorageData(STORAGE_KEYS.CURRENT_VOTER);
    const candidatesGrid = document.getElementById('candidatesGrid');
    const voterInfo = document.getElementById('voterInfo');
    const alreadyVotedAlert = document.getElementById('alreadyVotedAlert');
    const thankYouMessage = document.getElementById('thankYouMessage');

    // Check if voter is logged in
    if (!currentVoter) {
        alert('Xahiş edirik əvvəlcə giriş edin.');
        window.location.href = 'index.html';
        return;
    }

    // Display voter info
    if (voterInfo) {
        const voterNameSpan = document.getElementById('currentVoterName');
        const voterIdSpan = document.getElementById('currentVoterId');
        if (voterNameSpan) voterNameSpan.textContent = currentVoter.name;
        if (voterIdSpan) voterIdSpan.textContent = currentVoter.id;
    }

    // Check if already voted
    const hasVoted = hasCurrentVoterVoted();
    if (hasVoted) {
        if (alreadyVotedAlert) alreadyVotedAlert.style.display = 'block';
        if (candidatesGrid) candidatesGrid.style.opacity = '0.5';
        if (candidatesGrid) candidatesGrid.style.pointerEvents = 'none';
    }

    // Render candidates
    if (candidatesGrid) {
        candidatesGrid.innerHTML = '';
        CANDIDATES.forEach(candidate => {
            const card = createCandidateCard(candidate, hasVoted);
            candidatesGrid.appendChild(card);
        });
    }
}

/**
 * Create candidate card element
 */
function createCandidateCard(candidate, disabled = false) {
    const card = document.createElement('div');
    card.className = `candidate-card ${disabled ? 'voted' : ''}`;
    
    card.innerHTML = `
        <div class="candidate-photo">
            <img src="${candidate.photo}" alt="${candidate.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%231A73E8%22 width=%22200%22 height=%22200%22/%3E%3Ctext fill=%22white%22 font-size=%2240%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22%3E${candidate.name.charAt(0)}%3C/text%3E%3C/svg%3E'">
        </div>
        <h3 class="candidate-name">${candidate.name}</h3>
        <p class="candidate-party">${candidate.party}</p>
        <p class="candidate-description">${candidate.description}</p>
        <div class="candidate-actions">
            <button class="btn-vote" data-candidate-id="${candidate.id}" ${disabled ? 'disabled' : ''}>
                Səs Ver
            </button>
        </div>
    `;

    // Add click event
    if (!disabled) {
        const voteButton = card.querySelector('.btn-vote');
        voteButton.addEventListener('click', () => handleVote(candidate.id));
    }

    return card;
}

/**
 * Handle vote submission
 */
function handleVote(candidateId) {
    const currentVoter = getStorageData(STORAGE_KEYS.CURRENT_VOTER);
    
    if (!currentVoter) {
        alert('Xahiş edirik əvvəlcə giriş edin.');
        window.location.href = 'index.html';
        return;
    }

    // Check if already voted
    if (hasCurrentVoterVoted()) {
        alert('Siz artıq səs vermisiniz.');
        return;
    }

    // Confirm vote
    const confirmed = confirm('Səsinizi bu namizədə vermək istədiyinizə əminsiniz?');
    if (!confirmed) {
        return;
    }

    try {
        // Add vote (includes tracking voter details)
        addVote(candidateId);
        
        // Mark voter as voted
        markVoterAsVoted();

        // Show thank you message
        showThankYouMessage();
    } catch (error) {
        console.error('Error adding vote:', error);
        alert('Səs vermə zamanı xəta baş verdi. Xahiş edirik yenidən cəhd edin.');
    }
}

/**
 * Show thank you message
 */
function showThankYouMessage() {
    const candidatesGrid = document.getElementById('candidatesGrid');
    const thankYouMessage = document.getElementById('thankYouMessage');
    const alreadyVotedAlert = document.getElementById('alreadyVotedAlert');

    if (candidatesGrid) {
        candidatesGrid.style.display = 'none';
    }
    if (alreadyVotedAlert) {
        alreadyVotedAlert.style.display = 'none';
    }
    if (thankYouMessage) {
        thankYouMessage.style.display = 'flex';
    }
}

// ============================================
// RESULTS PAGE
// ============================================

function initializeResultsPage() {
    const pinScreen = document.getElementById('pinScreen');
    const resultsDashboard = document.getElementById('resultsDashboard');
    const pinForm = document.getElementById('pinForm');
    const pinInput = document.getElementById('adminPin');
    const pinError = document.getElementById('pinError');

    // Check if already authenticated
    const isAuthenticated = sessionStorage.getItem('admin_authenticated') === 'true';
    
    if (isAuthenticated) {
        showResultsDashboard();
    } else {
        if (pinForm) {
            pinForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const pin = pinInput.value.trim();
                
                if (pin === ADMIN_PIN) {
                    sessionStorage.setItem('admin_authenticated', 'true');
                    showResultsDashboard();
                } else {
                    showError(pinError, 'Yanlış PIN kod. Xahiş edirik yenidən cəhd edin.');
                    pinInput.value = '';
                    pinInput.focus();
                }
            });
        }
    }
}

/**
 * Show results dashboard
 */
function showResultsDashboard() {
    const pinScreen = document.getElementById('pinScreen');
    const resultsDashboard = document.getElementById('resultsDashboard');

    if (pinScreen) pinScreen.style.display = 'none';
    if (resultsDashboard) resultsDashboard.style.display = 'block';

    // Load and display results
    displayResults();
}

/**
 * Display vote results
 */
function displayResults() {
    const totalVotesEl = document.getElementById('totalVotes');
    const totalVotersEl = document.getElementById('totalVoters');
    const resultsList = document.getElementById('resultsList');

    // Get statistics
    const totalVotes = getTotalVotes();
    const totalVoters = getTotalVoters();

    // Update stats
    if (totalVotesEl) totalVotesEl.textContent = totalVotes;
    if (totalVotersEl) totalVotersEl.textContent = totalVoters;

    // Display candidate results
    if (resultsList) {
        resultsList.innerHTML = '';
        
        const votes = getAllVotes();
        const candidatesWithVotes = CANDIDATES.map(candidate => ({
            ...candidate,
            votes: votes[candidate.id] || 0,
            percentage: totalVotes > 0 ? ((votes[candidate.id] || 0) / totalVotes * 100).toFixed(1) : 0
        }));

        // Sort by votes (descending)
        candidatesWithVotes.sort((a, b) => b.votes - a.votes);

        candidatesWithVotes.forEach(candidate => {
            const resultItem = createResultItem(candidate);
            resultsList.appendChild(resultItem);
        });
    }
}

/**
 * Create result item element
 */
function createResultItem(candidate) {
    const item = document.createElement('div');
    item.className = 'result-item';
    
    item.innerHTML = `
        <div class="result-header">
            <div class="result-candidate-info">
                <div class="result-candidate-photo">
                    <img src="${candidate.photo}" alt="${candidate.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%231A73E8%22 width=%22200%22 height=%22200%22/%3E%3Ctext fill=%22white%22 font-size=%2240%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22%3E${candidate.name.charAt(0)}%3C/text%3E%3C/svg%3E'">
                </div>
                <div class="result-candidate-details">
                    <h3>${candidate.name} — ${candidate.votes} səs — ${candidate.percentage}%</h3>
                    <p>${candidate.party}</p>
                </div>
            </div>
            <div class="result-stats">
                <p class="result-votes">${candidate.votes}</p>
                <p class="result-percentage">${candidate.percentage}%</p>
            </div>
        </div>
        <div class="progress-bar-container">
            <div class="progress-bar ${candidate.votes === 0 ? 'zero' : ''}" style="width: ${candidate.percentage}%">
                ${candidate.votes > 0 ? candidate.percentage + '%' : ''}
            </div>
        </div>
    `;

    return item;
}

// ============================================
// CANDIDATE DASHBOARD PAGE
// ============================================

function initializeCandidateDashboard() {
    const loginScreen = document.getElementById('candidateLoginScreen');
    const dashboard = document.getElementById('candidateDashboard');
    const loginForm = document.getElementById('candidateLoginForm');
    const candidateSelect = document.getElementById('candidateSelect');
    const candidatePin = document.getElementById('candidatePin');
    const candidateSelectError = document.getElementById('candidateSelectError');
    const candidatePinError = document.getElementById('candidatePinError');

    // Check if already authenticated
    const authenticatedCandidate = sessionStorage.getItem('candidate_authenticated');
    
    if (authenticatedCandidate) {
        const candidateId = JSON.parse(authenticatedCandidate).id;
        showCandidateDashboard(candidateId);
    } else {
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const selectedCandidate = candidateSelect.value;
                const pin = candidatePin.value.trim();
                
                // Reset errors
                clearError(candidateSelectError);
                clearError(candidatePinError);
                
                // Validate
                if (!selectedCandidate) {
                    showError(candidateSelectError, 'Xahiş edirik namizəd seçin');
                    return;
                }
                
                if (!pin) {
                    showError(candidatePinError, 'PIN kod daxil edin');
                    return;
                }
                
                // Check authentication
                const auth = candidateAuth[selectedCandidate];
                if (!auth || auth.pin !== pin) {
                    showError(candidatePinError, 'Yanlış PIN kod. Xahiş edirik yenidən cəhd edin.');
                    candidatePin.value = '';
                    candidatePin.focus();
                    return;
                }
                
                // Authenticate
                sessionStorage.setItem('candidate_authenticated', JSON.stringify({
                    id: selectedCandidate,
                    name: auth.name
                }));
                
                showCandidateDashboard(selectedCandidate);
            });
        }
    }
}

/**
 * Show candidate dashboard
 */
function showCandidateDashboard(candidateId) {
    const loginScreen = document.getElementById('candidateLoginScreen');
    const dashboard = document.getElementById('candidateDashboard');
    const welcomeTitle = document.getElementById('candidateWelcomeTitle');
    const totalVotesEl = document.getElementById('candidateTotalVotes');
    const votersTableBody = document.getElementById('votersTableBody');
    const votersTableContainer = document.getElementById('votersTableContainer');
    const noVotesMessage = document.getElementById('noVotesMessage');

    if (loginScreen) loginScreen.style.display = 'none';
    if (dashboard) dashboard.style.display = 'block';

    // Get candidate info
    const candidate = CANDIDATES.find(c => c.id === candidateId);
    const auth = candidateAuth[candidateId];
    
    if (!candidate || !auth) {
        alert('Namizəd məlumatı tapılmadı.');
        location.reload();
        return;
    }

    // Update welcome message
    if (welcomeTitle) {
        welcomeTitle.textContent = `Salam, ${candidate.name}`;
    }

    // Get voters who voted for this candidate
    const voters = getVotersForCandidate(candidateId);
    const voteCount = voters.length;

    // Update total votes
    if (totalVotesEl) {
        totalVotesEl.textContent = voteCount;
    }

    // Display voters table or no votes message
    if (voteCount === 0) {
        if (votersTableContainer) votersTableContainer.style.display = 'none';
        if (noVotesMessage) noVotesMessage.style.display = 'block';
    } else {
        if (noVotesMessage) noVotesMessage.style.display = 'none';
        if (votersTableContainer) votersTableContainer.style.display = 'block';
        
        // Populate table
        if (votersTableBody) {
            votersTableBody.innerHTML = '';
            voters.forEach((voter, index) => {
                const row = document.createElement('tr');
                const date = new Date(voter.timestamp);
                const formattedDate = date.toLocaleString('az-AZ', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${voter.voterName}</td>
                    <td>${voter.voterId}</td>
                    <td>${formattedDate}</td>
                `;
                votersTableBody.appendChild(row);
            });
        }
    }
}

// ============================================
// ADMIN CONSOLE FUNCTIONS
// ============================================

function initializeAdminConsole() {
    const pinScreen = document.getElementById('pinScreen');
    const adminConsole = document.getElementById('adminConsole');
    const pinForm = document.getElementById('pinForm');
    const pinInput = document.getElementById('adminPin');
    const pinError = document.getElementById('pinError');

    const isAuthenticated = sessionStorage.getItem('admin_authenticated') === 'true';
    
    if (isAuthenticated) {
        showAdminConsole();
    } else {
        if (pinForm) {
            pinForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const pin = pinInput.value.trim();
                if (pin === ADMIN_PIN) {
                    sessionStorage.setItem('admin_authenticated', 'true');
                    showAdminConsole();
                } else {
                    showError(pinError, 'Yanlış PIN kod');
                    pinInput.value = '';
                }
            });
        }
    }
}

function showAdminConsole() {
    const pinScreen = document.getElementById('pinScreen');
    const adminConsole = document.getElementById('adminConsole');
    if (pinScreen) pinScreen.style.display = 'none';
    if (adminConsole) adminConsole.style.display = 'block';
    loadSystemStatus();
    loadAuditLogs();
}

function loadSystemStatus() {
    const config = getSystemConfig();
    const statusBadge = document.getElementById('statusBadge');
    const statusText = document.getElementById('statusText');
    
    if (statusBadge) {
        statusBadge.textContent = config.votingOpen ? 'AÇIQ' : 'BAĞLI';
        statusBadge.className = 'status-badge ' + (config.votingOpen ? 'status-open' : 'status-closed');
    }
    if (statusText) {
        statusText.textContent = config.votingOpen ? 'Səsvermə aktivdir' : 'Səsvermə bağlıdır';
    }
}

// ============================================
// ERROR HANDLING HELPERS
// ============================================

function showError(errorElement, message) {
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearError(errorElement) {
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize dark mode
    initDarkMode();
    
    // Start countdown timer
    startCountdownTimer();
    
    // Update language
    if (typeof updatePageLanguage === 'function') {
        updatePageLanguage();
    }
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        initializeIndexPage();
    } else if (currentPage === 'candidates.html') {
        initializeCandidatesPage();
    } else if (currentPage === 'results.html') {
        initializeResultsPage();
    } else if (currentPage === 'candidate-dashboard.html') {
        initializeCandidateDashboard();
    // } else if (currentPage === 'admin-console.html') {
    //     if (typeof initializeAdminConsole === 'function') {
    //         initializeAdminConsole();
    //     }
    }
});

