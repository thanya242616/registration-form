/**
 * Techno Fest 2026 - Main Application Logic
 */

// Storage Keys
const STORAGE_KEY = 'technofest_registrations_v1';
const ADMIN_PASSCODE = 'admin2026';

// Global App State
let state = {
    registrations: [],
    adminUnlocked: false,
    selectedEventsInForm: new Set(),
    adminSearchQuery: '',
    adminFilterEvent: 'all',
    adminFilterStatus: 'all',
    editingRegId: null
};

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initDatabase();
    initCountdown();
    renderEventCatalog();
    renderFormEventCheckboxes();
    setupEventListeners();
    updateGlobalStats();
    renderAdminDashboard();
});

/* ==========================================================================
   DATABASE / LOCALSTORAGE LAYER
   ========================================================================== */

function initDatabase() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            state.registrations = JSON.parse(stored);
        } else {
            state.registrations = [...INITIAL_SEED_REGISTRATIONS];
            saveDatabase();
        }
    } catch (e) {
        console.error("Failed to access localStorage, using memory storage", e);
        state.registrations = [...INITIAL_SEED_REGISTRATIONS];
    }
}

function saveDatabase() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.registrations));
    } catch (e) {
        console.error("Error saving to localStorage", e);
    }
    updateGlobalStats();
    if (state.adminUnlocked) {
        renderAdminDashboard();
    }
}

function resetDatabaseToDefault() {
    if (confirm("Are you sure you want to reset all registration records to default sample data?")) {
        state.registrations = [...INITIAL_SEED_REGISTRATIONS];
        saveDatabase();
        showToast("Database reset to initial demo state", "info");
        renderAdminDashboard();
    }
}

/* ==========================================================================
   COUNTDOWN TIMER
   ========================================================================== */

function initCountdown() {
    const targetDate = new Date(FEST_CONFIG.targetCountdownDate).getTime();

    function update() {
        const now = new Date().getTime();
        const diff = targetDate - now;

        if (diff <= 0) {
            document.getElementById('days-count').textContent = "00";
            document.getElementById('hours-count').textContent = "00";
            document.getElementById('mins-count').textContent = "00";
            document.getElementById('secs-count').textContent = "00";
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days-count').textContent = String(days).padStart(2, '0');
        document.getElementById('hours-count').textContent = String(hours).padStart(2, '0');
        document.getElementById('mins-count').textContent = String(minutes).padStart(2, '0');
        document.getElementById('secs-count').textContent = String(seconds).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
}

/* ==========================================================================
   EVENT CATALOG RENDERER
   ========================================================================== */

function renderEventCatalog() {
    const grid = document.getElementById('events-grid');
    if (!grid) return;

    grid.innerHTML = FEST_EVENTS.map(ev => `
        <div class="event-card" id="event-card-${ev.id}">
            <div>
                <div class="event-card-top">
                    <div class="event-icon-badge">${ev.icon}</div>
                    <span class="event-category-chip">${ev.category}</span>
                </div>
                <h3 class="event-title">${ev.title}</h3>
                <p class="event-short-desc">${ev.shortDesc}</p>
                
                <div class="event-details-list">
                    <div class="event-detail-item">
                        <span>👥 <strong>Team:</strong> ${ev.teamType}</span>
                    </div>
                    <div class="event-detail-item">
                        <span>⏰ <strong>Time:</strong> ${ev.timing}</span>
                    </div>
                    <div class="event-detail-item">
                        <span>📍 <strong>Venue:</strong> ${ev.venue}</span>
                    </div>
                    <div class="event-detail-item">
                        <span class="event-prize-tag">🏆 <strong>Prize:</strong> ${ev.prize}</span>
                    </div>
                </div>

                <button type="button" class="event-rules-toggle" onclick="toggleEventRules('${ev.id}')">
                    <span>📜 View Rules & Guidelines</span> <span id="rules-arrow-${ev.id}">▼</span>
                </button>
                <div class="event-rules-content" id="rules-content-${ev.id}">
                    <ul>
                        ${ev.rules.map(r => `<li>${r}</li>`).join('')}
                        <li><strong>Coordinator:</strong> ${ev.coordinator}</li>
                    </ul>
                </div>
            </div>

            <div class="event-card-actions">
                <button type="button" class="btn btn-primary btn-card-select" onclick="selectEventAndScroll('${ev.id}')">
                    <span>Register for this Event</span> →
                </button>
            </div>
        </div>
    `).join('');
}

window.toggleEventRules = function(eventId) {
    const content = document.getElementById(`rules-content-${eventId}`);
    const arrow = document.getElementById(`rules-arrow-${eventId}`);
    if (content) {
        content.classList.toggle('open');
        if (arrow) {
            arrow.textContent = content.classList.contains('open') ? '▲' : '▼';
        }
    }
};

window.selectEventAndScroll = function(eventId) {
    const checkbox = document.getElementById(`event-chk-${eventId}`);
    if (checkbox) {
        checkbox.checked = true;
        handleFormCheckboxChange(checkbox);
    }
    const regSection = document.getElementById('register-section');
    if (regSection) {
        regSection.scrollIntoView({ behavior: 'smooth' });
        const nameInput = document.getElementById('studentName');
        if (nameInput) setTimeout(() => nameInput.focus(), 500);
    }
};

/* ==========================================================================
   FORM EVENT CHECKBOXES
   ========================================================================== */

function renderFormEventCheckboxes() {
    const container = document.getElementById('form-events-container');
    if (!container) return;

    container.innerHTML = FEST_EVENTS.map(ev => `
        <label class="event-checkbox-item" id="event-label-${ev.id}">
            <input type="checkbox" name="selectedEvents" value="${ev.id}" id="event-chk-${ev.id}" onchange="handleFormCheckboxChange(this)">
            <span class="custom-checkbox"></span>
            <div class="event-chk-info">
                <span class="event-chk-name">${ev.icon} ${ev.title}</span>
                <span class="event-chk-type">${ev.teamType}</span>
            </div>
        </label>
    `).join('');
}

window.handleFormCheckboxChange = function(checkbox) {
    const label = document.getElementById(`event-label-${checkbox.value}`);
    if (checkbox.checked) {
        state.selectedEventsInForm.add(checkbox.value);
        if (label) label.classList.add('checked');
    } else {
        state.selectedEventsInForm.delete(checkbox.value);
        if (label) label.classList.remove('checked');
    }

    // Check if any multi-member event is selected to show team name suggestion
    const hasTeamEvent = Array.from(state.selectedEventsInForm).some(id => {
        const found = FEST_EVENTS.find(e => e.id === id);
        return found && found.maxTeamSize > 1;
    });

    const teamGroup = document.getElementById('teamNameGroup');
    const teamHint = document.getElementById('teamHint');
    if (teamGroup && teamHint) {
        if (hasTeamEvent) {
            teamHint.textContent = "(Recommended for your selected team events)";
            teamHint.style.color = "var(--cyan)";
        } else {
            teamHint.textContent = "(Optional)";
            teamHint.style.color = "var(--text-dim)";
        }
    }
};

/* ==========================================================================
   UNIQUE REGISTRATION ID GENERATOR
   ========================================================================== */

function generateRegistrationId(selectedEventIds) {
    const yearPrefix = "TF26";
    let eventCode = "GEN";

    if (selectedEventIds.length > 0) {
        const firstEvent = FEST_EVENTS.find(e => e.id === selectedEventIds[0]);
        if (firstEvent && firstEvent.code) {
            eventCode = firstEvent.code;
        }
    }

    // 4-digit unique random number
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `${yearPrefix}-${eventCode}-${randomNum}`;
}

/* ==========================================================================
   REGISTRATION SUBMISSION
   ========================================================================== */

function handleRegistrationSubmit(e) {
    e.preventDefault();

    const form = document.getElementById('registration-form');
    const studentName = document.getElementById('studentName').value.trim();
    const collegeName = document.getElementById('collegeName').value.trim();
    const department = document.getElementById('department').value.trim();
    const year = document.getElementById('year').value;
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const teamName = document.getElementById('teamName').value.trim();
    const foodPreference = document.querySelector('input[name="foodPref"]:checked')?.value || 'Veg';

    const selectedEvents = Array.from(state.selectedEventsInForm);

    if (selectedEvents.length === 0) {
        showToast("Please select at least one event to register!", "error");
        document.getElementById('form-events-container').scrollIntoView({ behavior: 'smooth' });
        return;
    }

    const eventNames = selectedEvents.map(id => {
        const ev = FEST_EVENTS.find(e => e.id === id);
        return ev ? ev.title : id;
    });

    const regId = generateRegistrationId(selectedEvents);

    const newRegistration = {
        regId,
        studentName,
        collegeName,
        department,
        year,
        email,
        phone,
        events: selectedEvents,
        eventNames,
        teamName: teamName || "Individual Delegate",
        foodPreference,
        registeredAt: new Date().toISOString(),
        status: "Pending"
    };

    // Save
    state.registrations.unshift(newRegistration);
    saveDatabase();

    // Reset Form
    form.reset();
    state.selectedEventsInForm.clear();
    document.querySelectorAll('.event-checkbox-item').forEach(el => el.classList.remove('checked'));

    // Trigger celebration effects
    if (window.triggerConfetti) {
        window.triggerConfetti();
    }

    showToast(`Registration Successful! ID: ${regId}`, "success");

    // Open Digital Pass Modal
    openPassModal(newRegistration);
}

/* ==========================================================================
   DIGITAL E-PASS & ID BADGE MODAL
   ========================================================================== */

window.openPassModal = function(regData) {
    const modal = document.getElementById('pass-modal');
    if (!modal) return;

    // Fill Pass Details
    document.getElementById('pass-student-name').textContent = regData.studentName;
    document.getElementById('pass-college-name').textContent = regData.collegeName;
    document.getElementById('pass-reg-id').textContent = regData.regId;
    document.getElementById('pass-dept').textContent = regData.department;
    document.getElementById('pass-year').textContent = regData.year;
    document.getElementById('pass-email').textContent = regData.email;
    document.getElementById('pass-team').textContent = regData.teamName || "Individual Delegate";
    
    // Avatar Initials
    const initials = regData.studentName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    document.getElementById('pass-avatar-text').textContent = initials;

    // Render Event Chips
    const chipsContainer = document.getElementById('pass-events-chips');
    chipsContainer.innerHTML = (regData.eventNames || []).map(name => `
        <span class="pass-event-chip">⚡ ${name}</span>
    `).join('');

    // Generate QR Code
    const qrContainer = document.getElementById('pass-qrcode');
    qrContainer.innerHTML = '';
    
    // QR payload contains verify payload
    const qrPayload = JSON.stringify({
        id: regData.regId,
        name: regData.studentName,
        college: regData.collegeName,
        events: regData.events,
        fest: "Techno Fest 2026"
    });

    if (typeof QRCode !== 'undefined') {
        new QRCode(qrContainer, {
            text: qrPayload,
            width: 124,
            height: 124,
            colorDark: "#090d16",
            colorLight: "#ffffff"
        });
    }

    modal.classList.add('active');
};

window.closePassModal = function() {
    const modal = document.getElementById('pass-modal');
    if (modal) modal.classList.remove('active');
};

window.printPass = function() {
    window.print();
};

/* ==========================================================================
   STUDENT "FIND MY PASS" LOOKUP
   ========================================================================== */

function handlePassLookup(e) {
    e.preventDefault();
    const query = document.getElementById('lookup-query').value.trim().toLowerCase();
    const resultContainer = document.getElementById('lookup-result-box');

    if (!query) {
        showToast("Please enter a Registration ID, Email, or Phone Number", "info");
        return;
    }

    const matches = state.registrations.filter(r => 
        r.regId.toLowerCase() === query ||
        r.email.toLowerCase() === query ||
        r.phone.replace(/[^0-9]/g, '').includes(query.replace(/[^0-9]/g, ''))
    );

    if (matches.length === 0) {
        resultContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem; background: rgba(244,63,94,0.08); border: 1px solid rgba(244,63,94,0.3); border-radius: var(--radius-md);">
                <p style="color: #fb7185; font-weight: 600; margin-bottom: 0.5rem;">⚠️ No Registration Found</p>
                <p style="font-size: 0.85rem; color: var(--text-muted);">No records found matching "<strong>${escapeHtml(query)}</strong>". Please verify your Registration ID or register online.</p>
            </div>
        `;
        return;
    }

    resultContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
            <p style="color: var(--emerald); font-weight: 600; font-size: 0.9rem;">✓ Found ${matches.length} Registration record(s):</p>
            ${matches.map(reg => `
                <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1.25rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
                            <span class="reg-id-badge">${reg.regId}</span>
                            <span class="status-badge ${reg.status === 'Checked In' ? 'checked-in' : 'pending'}">${reg.status}</span>
                        </div>
                        <h4 style="font-size: 1.1rem; margin-bottom: 0.2rem;">${escapeHtml(reg.studentName)}</h4>
                        <p style="font-size: 0.82rem; color: var(--text-muted);">${escapeHtml(reg.collegeName)} (${escapeHtml(reg.department)} - ${escapeHtml(reg.year)})</p>
                        <p style="font-size: 0.78rem; color: var(--text-dim); margin-top: 0.3rem;">Events: <strong>${(reg.eventNames || []).join(', ')}</strong></p>
                    </div>
                    <div>
                        <button type="button" class="btn btn-accent btn-sm" onclick="openPassByRegId('${reg.regId}')">
                            <span>🎫 View Digital E-Pass</span>
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

window.openPassByRegId = function(regId) {
    const reg = state.registrations.find(r => r.regId === regId);
    if (reg) {
        openPassModal(reg);
    }
};

/* ==========================================================================
   ADMIN PORTAL & DASHBOARD
   ========================================================================== */

window.unlockAdmin = function(e) {
    if (e) e.preventDefault();
    const passInput = document.getElementById('adminPasscode');
    const passcode = passInput ? passInput.value : '';

    if (passcode === ADMIN_PASSCODE) {
        state.adminUnlocked = true;
        document.getElementById('admin-lock-screen').style.display = 'none';
        document.getElementById('admin-dashboard-content').style.display = 'block';
        showToast("Admin access granted", "success");
        renderAdminDashboard();
    } else {
        showToast("Incorrect Admin Passcode! (Default: admin2026)", "error");
    }
};

window.lockAdmin = function() {
    state.adminUnlocked = false;
    document.getElementById('admin-lock-screen').style.display = 'block';
    document.getElementById('admin-dashboard-content').style.display = 'none';
    const passInput = document.getElementById('adminPasscode');
    if (passInput) passInput.value = '';
    showToast("Admin portal locked", "info");
};

function renderAdminDashboard() {
    if (!state.adminUnlocked) return;

    // 1. Calculate Metrics
    const totalCount = state.registrations.length;
    const checkedInCount = state.registrations.filter(r => r.status === 'Checked In').length;
    const pendingCount = totalCount - checkedInCount;
    const uniqueColleges = new Set(state.registrations.map(r => r.collegeName.toLowerCase())).size;

    document.getElementById('admin-total-reg').textContent = totalCount;
    document.getElementById('admin-checked-in').textContent = checkedInCount;
    document.getElementById('admin-pending').textContent = pendingCount;
    document.getElementById('admin-colleges').textContent = uniqueColleges;

    // 2. Render Event Distribution Chart Bars
    const eventCounts = {};
    FEST_EVENTS.forEach(ev => eventCounts[ev.id] = 0);

    state.registrations.forEach(r => {
        (r.events || []).forEach(evId => {
            if (eventCounts[evId] !== undefined) {
                eventCounts[evId]++;
            }
        });
    });

    const chartContainer = document.getElementById('admin-event-chart-bars');
    if (chartContainer) {
        const maxVal = Math.max(1, ...Object.values(eventCounts));
        chartContainer.innerHTML = FEST_EVENTS.map(ev => {
            const count = eventCounts[ev.id] || 0;
            const pct = Math.round((count / maxVal) * 100);
            return `
                <div class="chart-bar-row">
                    <span class="chart-bar-label" title="${ev.title}">${ev.icon} ${ev.title}</span>
                    <div class="chart-bar-track">
                        <div class="chart-bar-fill" style="width: ${pct}%"></div>
                    </div>
                    <span class="chart-bar-count">${count}</span>
                </div>
            `;
        }).join('');
    }

    // 3. Render Table
    renderAdminTable();
}

function renderAdminTable() {
    const tbody = document.getElementById('admin-table-body');
    if (!tbody) return;

    const query = state.adminSearchQuery.toLowerCase();
    const eventFilter = state.adminFilterEvent;
    const statusFilter = state.adminFilterStatus;

    const filtered = state.registrations.filter(reg => {
        // Search Query
        const matchesQuery = !query || 
            reg.studentName.toLowerCase().includes(query) ||
            reg.regId.toLowerCase().includes(query) ||
            reg.collegeName.toLowerCase().includes(query) ||
            reg.email.toLowerCase().includes(query) ||
            (reg.teamName && reg.teamName.toLowerCase().includes(query));

        // Event Filter
        const matchesEvent = eventFilter === 'all' || (reg.events && reg.events.includes(eventFilter));

        // Status Filter
        const matchesStatus = statusFilter === 'all' || reg.status === statusFilter;

        return matchesQuery && matchesEvent && matchesStatus;
    });

    document.getElementById('admin-table-count').textContent = `Showing ${filtered.length} of ${state.registrations.length} delegates`;

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-dim);">
                    No matching registrations found.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = filtered.map(reg => `
        <tr>
            <td>
                <span class="reg-id-badge">${reg.regId}</span>
            </td>
            <td>
                <strong style="color: #ffffff;">${escapeHtml(reg.studentName)}</strong>
                <div style="font-size: 0.78rem; color: var(--text-muted);">${escapeHtml(reg.email)}</div>
            </td>
            <td>
                <div>${escapeHtml(reg.collegeName)}</div>
                <div style="font-size: 0.78rem; color: var(--text-dim);">${escapeHtml(reg.department)} (${escapeHtml(reg.year)})</div>
            </td>
            <td>
                <div style="display: flex; flex-wrap: wrap; gap: 0.25rem;">
                    ${(reg.eventNames || []).map(name => `<span style="font-size: 0.72rem; background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.3); padding: 0.1rem 0.4rem; border-radius: var(--radius-sm); color: #cbd5e1;">${escapeHtml(name)}</span>`).join('')}
                </div>
            </td>
            <td>
                <span style="font-size: 0.85rem; color: var(--text-muted);">${escapeHtml(reg.teamName || '—')}</span>
            </td>
            <td>
                <span class="status-badge ${reg.status === 'Checked In' ? 'checked-in' : 'pending'}" onclick="toggleCheckInStatus('${reg.regId}')" title="Click to toggle check-in status">
                    ${reg.status === 'Checked In' ? '✓ Checked In' : '⏳ Pending'}
                </span>
            </td>
            <td>
                <div class="table-actions">
                    <button type="button" class="btn-icon" title="View E-Pass" onclick="openPassByRegId('${reg.regId}')">🎫</button>
                    <button type="button" class="btn-icon" title="Edit Delegate" onclick="openEditModal('${reg.regId}')">✏️</button>
                    <button type="button" class="btn-icon btn-delete" title="Delete Registration" onclick="deleteRegistration('${reg.regId}')">🗑️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

window.toggleCheckInStatus = function(regId) {
    const reg = state.registrations.find(r => r.regId === regId);
    if (reg) {
        reg.status = reg.status === 'Checked In' ? 'Pending' : 'Checked In';
        saveDatabase();
        showToast(`Updated ${reg.studentName} status to: ${reg.status}`, "info");
        renderAdminDashboard();
    }
};

window.deleteRegistration = function(regId) {
    const reg = state.registrations.find(r => r.regId === regId);
    if (!reg) return;

    if (confirm(`Are you sure you want to delete registration ${reg.regId} for "${reg.studentName}"?`)) {
        state.registrations = state.registrations.filter(r => r.regId !== regId);
        saveDatabase();
        showToast("Registration deleted successfully", "info");
        renderAdminDashboard();
    }
};

/* ==========================================================================
   EDIT DELEGATE MODAL
   ========================================================================== */

window.openEditModal = function(regId) {
    const reg = state.registrations.find(r => r.regId === regId);
    if (!reg) return;

    state.editingRegId = regId;
    document.getElementById('edit-studentName').value = reg.studentName;
    document.getElementById('edit-collegeName').value = reg.collegeName;
    document.getElementById('edit-department').value = reg.department;
    document.getElementById('edit-year').value = reg.year;
    document.getElementById('edit-email').value = reg.email;
    document.getElementById('edit-phone').value = reg.phone;
    document.getElementById('edit-teamName').value = reg.teamName || '';
    document.getElementById('edit-status').value = reg.status;

    const modal = document.getElementById('edit-modal');
    if (modal) modal.classList.add('active');
};

window.closeEditModal = function() {
    const modal = document.getElementById('edit-modal');
    if (modal) modal.classList.remove('active');
    state.editingRegId = null;
};

window.handleEditSubmit = function(e) {
    e.preventDefault();
    if (!state.editingRegId) return;

    const reg = state.registrations.find(r => r.regId === state.editingRegId);
    if (!reg) return;

    reg.studentName = document.getElementById('edit-studentName').value.trim();
    reg.collegeName = document.getElementById('edit-collegeName').value.trim();
    reg.department = document.getElementById('edit-department').value.trim();
    reg.year = document.getElementById('edit-year').value;
    reg.email = document.getElementById('edit-email').value.trim();
    reg.phone = document.getElementById('edit-phone').value.trim();
    reg.teamName = document.getElementById('edit-teamName').value.trim();
    reg.status = document.getElementById('edit-status').value;

    saveDatabase();
    closeEditModal();
    showToast("Delegate details updated successfully", "success");
    renderAdminDashboard();
};

/* ==========================================================================
   EXPORT TO CSV
   ========================================================================== */

window.exportRegistrationsToCSV = function() {
    if (state.registrations.length === 0) {
        showToast("No registrations to export", "info");
        return;
    }

    const headers = ["Registration ID", "Student Name", "College Name", "Department", "Year", "Email", "Phone", "Events", "Team Name", "Food Preference", "Status", "Registered At"];
    const rows = state.registrations.map(r => [
        r.regId,
        `"${r.studentName.replace(/"/g, '""')}"`,
        `"${r.collegeName.replace(/"/g, '""')}"`,
        `"${r.department.replace(/"/g, '""')}"`,
        r.year,
        r.email,
        r.phone,
        `"${(r.eventNames || []).join('; ').replace(/"/g, '""')}"`,
        `"${(r.teamName || '').replace(/"/g, '""')}"`,
        r.foodPreference || 'Veg',
        r.status,
        r.registeredAt
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `technofest2026_registrations_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast("CSV report downloaded successfully", "success");
};

/* ==========================================================================
   GLOBAL STATS BAR
   ========================================================================== */

function updateGlobalStats() {
    const totalReg = state.registrations.length;
    const totalColleges = new Set(state.registrations.map(r => r.collegeName.toLowerCase())).size;

    const elReg = document.getElementById('stat-total-reg');
    const elEvents = document.getElementById('stat-total-events');
    const elColleges = document.getElementById('stat-total-colleges');
    const elPrize = document.getElementById('stat-total-prize');

    if (elReg) elReg.textContent = `${totalReg}+`;
    if (elEvents) elEvents.textContent = `${FEST_EVENTS.length}`;
    if (elColleges) elColleges.textContent = `${Math.max(12, totalColleges * 3)}+`;
    if (elPrize) elPrize.textContent = FEST_CONFIG.totalPrizePool.split('/')[1] || "₹1,25,000";
}

/* ==========================================================================
   EVENT LISTENERS & NAVIGATION
   ========================================================================== */

function setupEventListeners() {
    // Form Submit
    const form = document.getElementById('registration-form');
    if (form) form.addEventListener('submit', handleRegistrationSubmit);

    // Lookup Form
    const lookupForm = document.getElementById('lookup-form');
    if (lookupForm) lookupForm.addEventListener('submit', handlePassLookup);

    // Admin Search & Filters
    const adminSearch = document.getElementById('admin-search-input');
    if (adminSearch) {
        adminSearch.addEventListener('input', (e) => {
            state.adminSearchQuery = e.target.value;
            renderAdminTable();
        });
    }

    const adminEventFilter = document.getElementById('admin-event-filter');
    if (adminEventFilter) {
        // populate options
        adminEventFilter.innerHTML = `<option value="all">All Events</option>` + FEST_EVENTS.map(e => `<option value="${e.id}">${e.title}</option>`).join('');
        adminEventFilter.addEventListener('change', (e) => {
            state.adminFilterEvent = e.target.value;
            renderAdminTable();
        });
    }

    const adminStatusFilter = document.getElementById('admin-status-filter');
    if (adminStatusFilter) {
        adminStatusFilter.addEventListener('change', (e) => {
            state.adminFilterStatus = e.target.value;
            renderAdminTable();
        });
    }

    // Mobile Navbar Toggle
    const mobileBtn = document.getElementById('btn-mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });
        // close menu on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => navMenu.classList.remove('open'));
        });
    }
}

/* ==========================================================================
   TOAST NOTIFICATION HELPER
   ========================================================================== */

window.showToast = function(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '🎉' : type === 'error' ? '❌' : 'ℹ️';
    toast.innerHTML = `<span>${icon}</span> <span>${escapeHtml(message)}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 4000);
};

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
