AOS.init({ duration: 800, once: true });

// Data
const highlightsMap = {
    quiet: { label: "Peace and quiet", icon: "fas fa-volume-mute", desc: "Guests say this home is located in a quiet area." },
    family: { label: "Family-friendly", icon: "fas fa-baby", desc: "This place is perfect for families with children." },
    distinctive: { label: "Distinctive", icon: "fas fa-lighthouse", desc: "This property is one of a kind and stands out from the rest." },
    elegant: { label: "Elegant", icon: "fas fa-couch", desc: "Professionally designed with attention to every detail." },
    spacious: { label: "Spacious", icon: "fas fa-arrows-alt-h", desc: "Plenty of room for everyone to relax comfortably." },
    central: { label: "Central", icon: "fas fa-map-marker-alt", desc: "Located in the heart of the city, close to everything." }
};




const AMENITIES_MASTER_LIST = [
    { key: 'wifi', label: 'Wifi', icon: 'fas fa-wifi', category: 'Basics' },
    { key: 'tv', label: 'TV / Netflix', icon: 'fas fa-tv', category: 'Basics' },
    { key: 'workspace', label: 'Workspace', icon: 'fas fa-laptop', category: 'Basics' },
    { key: 'self-checkin', label: 'Self check-in', icon: 'fas fa-key', category: 'Basics' },
    { key: 'ac', label: 'Air conditioning', icon: 'fas fa-snowflake', category: 'Basics' },
    { key: 'heating', label: 'Heating', icon: 'fas fa-fire-alt', category: 'Basics' },

    { key: 'shampoo', label: 'Shampoo', icon: 'fas fa-pump-soap', category: 'Bathroom & Bedroom' },
    { key: 'hair-dryer', label: 'Hair dryer', icon: 'fas fa-wind', category: 'Bathroom & Bedroom' },
    { key: 'linens', label: 'Bed linens', icon: 'fas fa-bed', category: 'Bathroom & Bedroom' },
    { key: 'pillows', label: 'Extra pillows', icon: 'fas fa-couch', category: 'Bathroom & Bedroom' },

    { key: 'washer', label: 'Washer', icon: 'fas fa-soap', category: 'Laundry' },
    { key: 'dryer', label: 'Dryer', icon: 'fas fa-tshirt', category: 'Laundry' },
    { key: 'iron', label: 'Iron', icon: 'fas fa-hand-holding-heart', category: 'Laundry' },
    { key: 'hangers', label: 'Hangers', icon: 'fas fa-tshirt', category: 'Laundry' },

    { key: 'kitchen', label: 'Kitchen', icon: 'fas fa-utensils', category: 'Kitchen & Dining' },
    { key: 'refrigerator', label: 'Refrigerator', icon: 'fas fa-temperature-low', category: 'Kitchen & Dining' },
    { key: 'microwave', label: 'Microwave', icon: 'fas fa-bolt', category: 'Kitchen & Dining' },
    { key: 'stove', label: 'Stove', icon: 'fas fa-fire-burner', category: 'Kitchen & Dining' },
    { key: 'coffee', label: 'Coffee maker', icon: 'fas fa-coffee', category: 'Kitchen & Dining' },
    { key: 'dishes', label: 'Dishes', icon: 'fas fa-glass-martini', category: 'Kitchen & Dining' },

    { key: 'parking', label: 'Free parking', icon: 'fas fa-car', category: 'Location & Outdoor' },
    { key: 'garden', label: 'Garden', icon: 'fas fa-tree', category: 'Location & Outdoor' },
    { key: 'patio', label: 'Patio / Balcony', icon: 'fas fa-columns', category: 'Location & Outdoor' },

    { key: 'smoke-alarm', label: 'Smoke alarm', icon: 'fas fa-bell', category: 'Safety' },
    { key: 'co-alarm', label: 'CO alarm', icon: 'fas fa-biohazard', category: 'Safety' },
];

const wilayas = [
    "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa", "Biskra", "Béchar", "Blida", "Bouira",
    "Tamanrasset", "Tébessa", "Tlemcen", "Tiaret", "Tizi Ouzou", "Algiers", "Djelfa", "Jijel", "Sétif", "Saïda",
    "Skikda", "Sidi Bel Abbès", "Annaba", "Guelma", "Constantine", "Médéa", "Mostaganem", "M'Sila", "Mascara", "Ouargla",
    "Oran", "El Bayadh", "Illizi", "Bordj Bou Arréridj", "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt", "El Oued", "Khenchela",
    "Souk Ahras", "Tipaza", "Mila", "Aïn Defla", "Naâma", "Aïn Témouchent", "Ghardaïa", "Relizane", "El M'Ghair", "El Meniaa",
    "Ouled Djellal", "Bordj Baji Mokhtar", "Béni Abbès", "Timimoun", "Touggourt", "Djanet", "In Salah", "In Guezzam"
];

const defaultStays = [
    // Static data removed as per user request to use database only
];

let mockStays = []; // JSON.parse(localStorage.getItem('winstay_data')) || defaultStays;

// Mock Messages
const mockMessages = [
    { id: 1, sender: "Amine (Host)", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100", time: "2 hours ago", text: "Welcome! The keys will be with the doorman.", unread: true },
    { id: 2, sender: "Sara Support", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100", time: "Yesterday", text: "Your refund has been processed successfully.", unread: false },
    { id: 3, sender: "Yacine (Host)", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100", time: "3 days ago", text: "Is 2:00 PM okay for check-in?", unread: false }
];

// State
let guests = { adults: 0, children: 0 };
let currentView = 'Home';
let editingId = null;
let deleteTargetId = null;
let isLoggedIn = false; // Auth State
let isSignUpMode = true; // State tracker for modal
let pendingAction = null; // To remember what user wanted to do
// Hosting photo state for Add/Edit home
let hostPhotoData = []; // array of {src: dataURL, fileName}
// Hosting Basics State
let hostBasics = { guests: 4, bedrooms: 2, beds: 2, baths: 1 };
// Hosting Amenities State
let hostAmenities = [];
// Hosting Highlights State
let hostHighlights = [];

// Draft State for Search (prevents live updates to booking context)
let draftDates = { checkIn: null, checkOut: null };

// Booking Search Data - for transferring search info to booking page
let bookingSearchData = {
    checkIn: null,
    checkOut: null,
    guests: 1,
    guestCounts: {
        adults: 0,
        children: 0,
        infants: 0
    },
    location: ''
};
let currentPropertyPrice = 0; // Store current property price for calculations


// Populate message list using existing mockMessages array
function renderMessagesList() {
    const list = document.getElementById('messagesList');
    list.innerHTML = mockMessages.map(m => `
            <div class="chat-item ${m.unread ? 'unread' : ''}" data-id="${m.id}" onclick="selectChat(this, ${m.id})" style="padding: 15px 20px; display: flex; gap: 15px; cursor: pointer; border-bottom: 1px solid rgba(0,0,0,0.05);">
                <img src="${m.avatar}" style="width: 50px; height: 50px; border-radius: 50%; object-fit: cover;">
                <div style="flex-grow: 1;">
                    <div style="display: flex; justify-content: space-between;">
                        <span style="font-weight: bold;">${m.sender}</span>
                        <span style="font-size: 12px; color: #888;">${m.time}</span>
                    </div>
                    <p style="margin: 5px 0 0; font-size: 14px; color: #717171; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${m.text}</p>
                </div>
            </div>
        `).join('');
}

function openHostMessages(name) {
    // switch to Messages view
    handleMenuClick('Messages');
    renderMessagesList();

    // Check if host already has a chat, if not, add a mock one
    let msg = mockMessages.find(m => m.sender.toLowerCase().includes(name.toLowerCase()));
    if (!msg) {
        // Create a temporary mock message for this host if none exists
        const newMsg = {
            id: Date.now(),
            sender: name + " (Host)",
            avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(name)}`,
            time: "now",
            text: "Hello! How can I help you regarding my listing?",
            unread: false
        };
        mockMessages.unshift(newMsg);
        renderMessagesList();
        msg = newMsg;
    }

    const id = msg.id;

    // find element and select
    const el = document.querySelector(`#messagesList .chat-item[data-id='${id}']`);
    if (el) selectChat(el, id);
}

function selectChat(el, id) {
    document.querySelectorAll('.chat-item').forEach(c => c.classList.remove('active'));
    el.classList.add('active');

    const msg = mockMessages.find(m => m.id === id);
    if (!msg) return;

    // populate header
    document.getElementById('activeChatAvatar').src = msg.avatar;
    document.getElementById('activeChatName').innerText = msg.sender;
    document.getElementById('activeChatStatus').innerText = 'Online';

    // populate chat box with some placeholder messages
    const chatBox = document.getElementById('chatBox');
    chatBox.innerHTML = `
            <div style="max-width: 70%; align-self: flex-start;">
                <div style="background: white; padding: 12px 18px; border-radius: 0 15px 15px 15px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); font-size: 15px; color: #333;">
                    ${msg.text}
                </div>
                <span style="font-size: 11px; color: #999; margin-left: 5px;">${msg.time}</span>
            </div>
        `;

    // mark as read
    msg.unread = false;
    renderMessagesList();
}

function sendMessage() {
    const input = document.getElementById('msgInput');
    const chatBox = document.getElementById('chatBox');
    if (!input) return;
    if (input.value.trim() !== "") {
        const msgDiv = document.createElement('div');
        msgDiv.style.maxWidth = "70%";
        msgDiv.style.alignSelf = "flex-end";
        msgDiv.innerHTML = `
                <div style="background: var(--primary-color); color: white; padding: 12px 18px; border-radius: 15px 15px 0 15px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); font-size: 15px;">
                    ${input.value}
                </div>
                <div style="text-align: right;">
                    <span style="font-size: 11px; color: #999; margin-right: 5px;">Just now</span>
                    <i class="fas fa-check" style="font-size: 10px; color: #999;"></i>
                </div>
            `;
        chatBox.appendChild(msgDiv);
        input.value = "";
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}

// Wire send button and enter key
document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'sendBtn') sendMessage();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'msgInput') sendMessage(); });

// initialize list on view show
window.onload = async function () {
    renderGrid(mockStays); // Show mockStays initially as fallback
    initWilayaList();

    // Check if user is logged in
    await checkSession();

    // Load properties from backend
    await loadProperties();

    flatpickr("#agendaInput", {
        mode: "range",
        inline: true,
        minDate: "today",
        dateFormat: "Y-m-d",
        onChange: function (selectedDates, dateStr) {
            if (selectedDates.length === 2) {
                // Store in draftDates only
                const formatDate = (date) => {
                    const year = date.getFullYear();
                    const month = String(date.getMonth() + 1).padStart(2, '0');
                    const day = String(date.getDate()).padStart(2, '0');
                    return `${year}/${month}/${day}`;
                };
                draftDates.checkIn = formatDate(selectedDates[0]);
                draftDates.checkOut = formatDate(selectedDates[1]);
            }
            document.getElementById('dateInput').value = dateStr;
        }
    });
};

// Check user session
async function checkSession() {
    try {
        const response = await API.auth.checkSession();
        if (response.success && response.data) {
            isLoggedIn = true;
            const userData = response.data;

            // Update UI
            const userIcon = document.getElementById('userIcon');
            if (userIcon) {
                userIcon.classList.remove('fa-user-circle');
                userIcon.classList.add('fa-check-circle');
                userIcon.style.color = '#00a8b5';
            }

            updateSidebarProfileUI(userData);
        }
    } catch (error) {
        // User not logged in - that's okay
        isLoggedIn = false;
    }
}

// Load properties from API
async function loadProperties(filters = {}) {
    try {
        const response = await API.properties.list(filters);
        if (response.success && response.data && response.data.properties) {
            // Convert API data to our mockStays format for compatibility
            mockStays = response.data.properties.map(prop => ({
                id: prop.id,
                city: prop.wilaya,
                price: parseFloat(prop.prix_par_nuit).toLocaleString('fr-DZ'),
                rating: prop.moyenne_note || 0, // Changed from note_moyenne to moyenne_note to match PHP
                img: prop.image_principale || 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=600',
                fav: prop.is_favorited || false,
                desc: prop.titre || prop.description?.substring(0, 50) || 'Beautiful property',
                isMine: prop.is_mine || false,
                // Map API espaces to amenities array of strings
                amenities: prop.espaces ? prop.espaces.map(e => e.type_espace) : [],
                // Booked status from API
                isBooked: !!parseInt(prop.is_booked),
                bookedUntil: prop.booked_until || null,
                // Store all data for later use
                fullData: prop
            }));

            renderGrid(mockStays);
        }
    } catch (error) {
        console.error('Failed to load properties:', error);
        // Keep using mockStays as fallback
    }
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
});

// Theme Toggle
function toggleTheme() {
    const body = document.body;
    const current = body.getAttribute('data-theme');
    body.setAttribute('data-theme', current === 'light' ? 'dark' : 'light');
}

// Helper: compute remaining days text for a booked property
function getBookedRemainingText(bookedUntil) {
    if (!bookedUntil) return 'Currently booked';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const until = new Date(bookedUntil);
    until.setHours(0, 0, 0, 0);
    const diffMs = until - today;
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) return 'Booked · 0 days left';
    if (diffDays === 1) return 'Booked · 1 day left';
    return `Booked · ${diffDays} days left`;
}

// Grid Rendering
function renderGrid(data) {
    const grid = document.getElementById('mainGrid');
    grid.innerHTML = '';

    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        const bookedBadge = item.isBooked ? `
            <div class="booked-badge">
                <i class="fas fa-lock"></i>
                <span>${getBookedRemainingText(item.bookedUntil)}</span>
            </div>` : '';
        card.innerHTML = `
                <button class="fav-btn ${item.fav ? 'active' : ''}" onclick="toggleFavorite(${item.id}, event)">
                    <i class="fas fa-heart"></i>
                </button>
                <div class="card-img-wrapper">
                    <img src="${item.img}" alt="${item.city}" loading="lazy">
                    ${bookedBadge}
                </div>
                <div class="card-info">
                    <h3>
                        ${item.city}, Algeria
                        <span class="rating"><i class="fas fa-star" style="font-size:12px"></i> ${item.rating}</span>
                    </h3>
                    <p>${item.desc}</p>
                    <div class="price-tag">${item.price} DZD <span style="font-weight:400;color:var(--text-color); font-size:14px">night</span></div>
                </div>
            `;
        grid.appendChild(card);
    });
}

// Actions
async function toggleFavorite(id, e) {
    e.stopPropagation();
    const btn = e.currentTarget;

    if (!isLoggedIn) {
        openLoginModal('login');
        return;
    }

    const item = mockStays.find(s => s.id === id);
    const wasFavorite = item.fav;

    try {
        if (wasFavorite) {
            await API.favorites.remove(id);
            item.fav = false;
            showToast('Removed from Favorites');
        } else {
            await API.favorites.add(id);
            item.fav = true;
            showToast('Saved to Favorites');
        }

        // Re-render only if we are in Favorites view, else just toggle class visually
        if (currentView === 'Favorites') {
            handleMenuClick('Favorites');
        } else {
            if (btn) btn.classList.toggle('active');
        }
    } catch (error) {
        showError(error.message || 'Failed to update favorites');
        // Revert the change
        item.fav = wasFavorite;
    }
}

// Login Functions (enhanced)
function openLoginModal(mode = 'login') {
    document.getElementById('loginModal').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
    document.getElementById('profileDropdown').classList.remove('active'); // Close menu

    // Set initial mode and update UI
    isSignUpMode = (mode === 'signup');
    updateModalUI();
}

function toggleAuthMode() {
    isSignUpMode = !isSignUpMode;
    updateModalUI();
}

function updateModalUI() {
    const title = document.getElementById('modalTitle');
    const subtext = document.getElementById('modalSubtext');
    const nameInput = document.getElementById('loginName');
    const confirmInput = document.getElementById('confirmPassword');
    const submitBtn = document.getElementById('mainSubmitBtn');
    const forgotPw = document.getElementById('forgotPassword');
    const googleText = document.getElementById('googleText');
    const fbText = document.getElementById('fbText');
    const footerText = document.getElementById('footerText');
    const switchBtn = document.getElementById('switchBtn');

    if (!title) return;
    if (isSignUpMode) {
        title.innerText = "Sign Up";
        subtext.innerText = "Join us and find your perfect match";
        nameInput.style.display = "block";
        confirmInput.style.display = "block";
        forgotPw.style.display = "none";
        submitBtn.innerText = "Sign Up";
        googleText.innerText = "Sign up with Google";
        fbText.innerText = "Sign up with Facebook";
        footerText.innerText = "Already Have an Account?";
        switchBtn.innerText = "Log in";
    } else {
        title.innerText = "Welcome Back";
        subtext.innerText = "Sign in to continue to your account";
        nameInput.style.display = "none";
        confirmInput.style.display = "none";
        forgotPw.style.display = "block";
        submitBtn.innerText = "Log in";
        googleText.innerText = "Continue with Google";
        fbText.innerText = "Continue with Facebook";
        footerText.innerText = "Don't have an account?";
        switchBtn.innerText = "Sign up";
    }
}

async function performLogin() {
    // Get form values
    const name = document.getElementById('loginName')?.value || '';
    const email = document.getElementById('loginEmail')?.value || '';
    const pass = document.getElementById('loginPassword')?.value || '';

    // Validation
    if (isSignUpMode && (!name || !email || !pass)) {
        showError('Please fill in all fields');
        return;
    }
    if (!email || !pass) {
        showError('Please enter email and password');
        return;
    }

    try {
        showLoading(isSignUpMode ? 'Creating account...' : 'Logging in...');

        let response;
        if (isSignUpMode) {
            // Register
            response = await API.auth.register(name, email, pass);
        } else {
            // Login
            response = await API.auth.login(email, pass);
        }

        hideLoading();

        if (response.success) {
            // Store user data
            isLoggedIn = true;
            const userData = response.data;

            // Visual feedback for login
            const userIcon = document.getElementById('userIcon');
            if (userIcon) {
                userIcon.classList.remove('fa-user-circle');
                userIcon.classList.add('fa-check-circle');
                userIcon.style.color = '#00a8b5';
            }

            // Update profile fields
            updateSidebarProfileUI(userData);

            closeLoginModal();
            showSuccess(isSignUpMode ? 'Account created successfully!' : 'Welcome back!');

            // Reload properties to show user-specific data
            await loadProperties();
        }
    } catch (error) {
        hideLoading();
        showError(error.message || 'Authentication failed');
    }
}

async function performLogout() {
    try {
        await API.auth.logout();

        isLoggedIn = false;
        const userIcon = document.getElementById('userIcon');
        if (userIcon) {
            userIcon.classList.remove('fa-check-circle');
            userIcon.classList.add('fa-user-circle');
            userIcon.style.color = '';
        }
        document.getElementById('profileDropdown')?.classList.remove('active');

        showSuccess('Logged out successfully');
    } catch (error) {
        showError('Logout failed');
    }
}

function updateUserUI() {
    const icon = document.getElementById('userIcon');
    const badge = document.getElementById('userBadge');

    if (isLoggedIn) {
        icon.style.color = 'var(--pink-accent)';
        icon.style.opacity = '1';
        badge.style.display = 'block';
    } else {
        icon.style.color = 'var(--text-color)';
        icon.style.opacity = '0.7';
        badge.style.display = 'none';
    }
}

function updateSidebarProfileUI(userData) {
    const sidebarName = document.getElementById('sidebarName');
    if (sidebarName) sidebarName.innerText = userData.nom;

    const sidebarAvatar = document.getElementById('sidebarAvatar');
    if (sidebarAvatar) {
        if (userData.photo_profil) {
            sidebarAvatar.style.backgroundImage = `url(http://localhost/memoire/${userData.photo_profil})`;
            sidebarAvatar.style.backgroundSize = 'cover';
            sidebarAvatar.style.backgroundPosition = 'center';
            sidebarAvatar.innerText = '';
        } else {
            sidebarAvatar.style.backgroundImage = 'none';
            sidebarAvatar.innerText = userData.nom.charAt(0).toUpperCase();
        }
    }

    // Update join date
    const sidebarJoined = document.getElementById('sidebarJoined');
    if (sidebarJoined && userData.date_inscription) {
        const joinYear = new Date(userData.date_inscription).getFullYear();
        sidebarJoined.innerHTML = `<i class="fas fa-calendar-alt"></i> Joined in ${joinYear}`;
    }
}

// Search Logic
function setActive(section, e) {
    e.stopPropagation();
    closeAllPopovers();
    document.querySelectorAll('.search-section').forEach(s => s.classList.remove('active'));

    document.getElementById('section-' + section).classList.add('active');
    document.getElementById('pop-' + section).classList.add('active');
    document.getElementById('overlay').style.display = 'block';

    if (section === 'dest') {
        const inp = document.getElementById('popoverSearchInput');
        if (inp) inp.focus();
    }
}

function closeAllPopovers() {
    document.querySelectorAll('.popover').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.search-section').forEach(s => s.classList.remove('active'));
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('confirmModal').style.display = 'none';
    document.getElementById('loginModal').style.display = 'none'; // Close login too
    // Close the auth modal (password recovery) if present
    if (document.getElementById('authModal')) document.getElementById('authModal').style.display = 'none';
    document.getElementById('profileDropdown').classList.remove('active');
    document.getElementById('hostWilayaListPopover').style.display = 'none';
}


// Wilaya Logic
function initWilayaList() {
    const list = document.getElementById('wilayaList');
    const hostList = document.getElementById('hostWilayaList');
    const template = (w, isHost = false) => `<div class="wilaya-item" onclick="${isHost ? "selectHostWilaya" : "selectWilaya"}('${w}')"><i class="fas fa-map-marker-alt" style="color:var(--pink-accent)"></i> ${w}</div>`;

    list.innerHTML = wilayas.map(w => template(w, false)).join('');
    hostList.innerHTML = wilayas.map(w => template(w, true)).join('');

    // Add Enter key listener for search input
    const searchInput = document.getElementById('popoverSearchInput');
    if (searchInput) {
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const val = searchInput.value.trim();
                if (!val) return;

                // Try to find a match in the list
                const match = wilayas.find(w => w.toLowerCase() === val.toLowerCase()) ||
                    wilayas.find(w => w.toLowerCase().startsWith(val.toLowerCase()));

                if (match) {
                    selectWilaya(match);
                } else {
                    // No match, just use the typed value
                    document.getElementById('destInput').value = val;
                    // Treat as "Selection Made" for UI flow, but don't commit to bookingSearchData yet
                    // bookingSearchData.location = val; // DECOUPLED
                    setActive('dates', e);
                }
            }
        });
    }
}

function filterWilayas() {
    const input = document.getElementById('popoverSearchInput');
    if (!input) return;
    const val = input.value.toLowerCase();
    const items = document.querySelectorAll('#wilayaList .wilaya-item');
    items.forEach(item => {
        item.style.display = item.innerText.toLowerCase().includes(val) ? 'flex' : 'none';
    });
}

function selectWilaya(name) {
    document.getElementById('destInput').value = name;
    // bookingSearchData.location = name; // DECOUPLED
    setActive('dates', event); // Auto-advance
}

// Guest Logic
function updateGuest(type, delta, e) {
    e.stopPropagation();
    const el = document.getElementById('cnt-' + type);
    let val = parseInt(el.innerText) + delta;
    if (val < 0) val = 0;

    // Validation
    if (type === 'adults' && val > 16) return;
    if (type === 'children' && val > 15) return;
    if (type === 'infants' && val > 5) return;

    el.innerText = val;
    guests[type] = val;

    // bookingSearchData update REMOVED from here to decouple search input from details page
    // It will be committed in handleSearch()

    const total = guests.adults + guests.children;
    // bookingSearchData.guests = total; // DECOUPLED

    document.getElementById('guestInput').value = total > 0 ? `${total} guest${total > 1 ? 's' : ''}` : '';
}

async function handleSearch() {
    closeAllPopovers();
    let dest = document.getElementById('destInput').value.toLowerCase();

    // Fallback: If dest is empty, check if user typed something in the search box but didn't select
    if (!dest) {
        const input = document.getElementById('popoverSearchInput');
        const typed = input ? input.value.trim().toLowerCase() : '';
        if (typed) {
            dest = typed;
            document.getElementById('destInput').value = input.value; // Sync UI
        }
    }

    // COMMIT SEARCH DATA (This transfers draft state to the booking state used by Property Details)
    bookingSearchData.location = document.getElementById('destInput').value;
    bookingSearchData.checkIn = draftDates.checkIn;
    bookingSearchData.checkOut = draftDates.checkOut;
    bookingSearchData.guestCounts = { ...guests, infants: 0 }; // using current guests state
    bookingSearchData.guests = guests.adults + guests.children;

    //Load properties with filters from backend
    const filters = {};
    if (dest) filters.wilaya = dest;
    if (draftDates.checkIn) filters.date_debut = draftDates.checkIn;
    if (draftDates.checkOut) filters.date_fin = draftDates.checkOut;
    if (bookingSearchData.guests > 0) filters.nombre_invites = bookingSearchData.guests;

    await loadProperties(filters);

    document.getElementById('emptyState').style.display = 'none';
    document.getElementById('mainGrid').style.display = 'grid';

    // If no results
    if (mockStays.length === 0) {
        document.getElementById('mainGrid').innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 40px; opacity: 0.7">No stays found matching your criteria.</div>';
    }
}

// Menu Logic
function toggleProfileMenu(e) {
    e.stopPropagation();
    const drop = document.getElementById('profileDropdown');

    // Build menu based on Auth state
    let html = '';
    if (isLoggedIn) {
        html = `
                <div class="dropdown-item" onclick="handleMenuClick('Home')"><i class="fas fa-home"></i> <b>Home</b></div>
                <div class="dropdown-item" onclick="handleMenuClick('Profile')"><i class="fas fa-user-edit"></i> My Profile</div>
                <div class="dropdown-item" onclick="handleMenuClick('Trips')"><i class="fas fa-suitcase"></i> My Trips</div>
                <div class="dropdown-item" onclick="handleMenuClick('Reservations')"><i class="fas fa-clipboard-list"></i> Reservations</div>
                <div class="dropdown-item" onclick="handleMenuClick('Messages')"><i class="fas fa-comment-alt"></i> Messages</div>
                <div class="dropdown-item" onclick="handleMenuClick('Favorites')"><i class="fas fa-heart"></i> Favorites</div>
                <div class="dropdown-item" onclick="handleMenuClick('Help')"><i class="fas fa-question-circle"></i> Help Center</div>
                <div class="dropdown-item logout" onclick="handleMenuClick('Logout')"><i class="fas fa-power-off"></i> Logout</div>
            `;
    } else {
        html = `
                <div class="dropdown-item" onclick="openLoginModal('login')"><b>Log in</b></div>
                <div style="height:1px; background:var(--border-color); margin:8px 0"></div>
                <div class="dropdown-item" onclick="handleMenuClick('Home')"><i class="fas fa-home"></i> Home</div>
                <div class="dropdown-item" onclick="handleMenuClick('Messages')"><i class="fas fa-comment-alt"></i> Messages</div>
                <div class="dropdown-item" onclick="handleMenuClick('Help')"><i class="fas fa-question-circle"></i> Help Center</div>
            `;
    }
    drop.innerHTML = html;
    drop.classList.toggle('active');
}

async function handleMenuClick(view) {
    // Close menu immediately
    document.getElementById('profileDropdown')?.classList.remove('active');

    if ((view === 'Profile' || view === 'Messages' || view === 'Favorites' || view === 'Trips' || view === 'Reservations') && !isLoggedIn) {
        pendingAction = view;
        openLoginModal();
        return;
    }

    if (view === 'Logout') {
        try {
            await API.auth.logout();
            isLoggedIn = false;

            // FIX: Reset user icon class (revert checkmark to user circle)
            const uIcon = document.getElementById('userIcon');
            if (uIcon) {
                uIcon.classList.remove('fa-check-circle');
                uIcon.classList.add('fa-user-circle');
            }

            updateUserUI();
            showToast('Logged out successfully');
            await handleMenuClick('Home'); // Return home
        } catch (error) {
            showError('Logout failed');
        }
        return;
    }

    if (view === 'Login') {
        openLoginModal();
        return;
    }

    currentView = view;
    const home = document.getElementById('homeView');
    const profile = document.getElementById('profileView');
    const messages = document.getElementById('messagesView');
    const empty = document.getElementById('emptyState');
    const grid = document.getElementById('mainGrid');
    const hero = document.getElementById('heroSection');
    const search = document.getElementById('searchWrapper');
    const trips = document.getElementById('tripsView');
    const reservations = document.getElementById('reservationsView');

    // Reset visibility
    home.style.display = 'block';
    profile.style.display = 'none';
    messages.style.display = 'none';
    empty.style.display = 'none';
    grid.style.display = 'grid';
    hero.style.display = 'flex';
    search.style.display = 'block';
    if(trips) trips.style.display = 'none';
    if(reservations) reservations.style.display = 'none';

    // Hide Detail views if open
    const detailsView = document.getElementById('arPropertyModal');
    if (detailsView) detailsView.style.display = 'none';
    const propertyModal = document.getElementById('arPropertyModal');
    if (propertyModal) propertyModal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling

    if (view === 'Profile') {
        home.style.display = 'none';
        profile.style.display = 'block';
    } else if (view === 'Messages') {
        home.style.display = 'none';
        messages.style.display = 'block';
        renderMessages();
    } else if (view === 'Favorites') {
        try {
            const response = await API.favorites.list();
            if (response.success && response.data) {
                const favs = response.data.map(prop => ({
                    id: prop.id,
                    city: prop.wilaya,
                    price: parseFloat(prop.prix_par_nuit).toLocaleString('fr-DZ'),
                    rating: prop.moyenne_note || 0,
                    img: prop.image_principale || 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=600',
                    fav: true,
                    desc: prop.titre || prop.description?.substring(0, 50) || 'Beautiful property',
                    fullData: prop
                }));

                if (favs.length === 0) {
                    grid.style.display = 'none';
                    empty.style.display = 'block';
                    hero.style.display = 'none';
                    search.style.display = 'none';
                } else {
                    renderGrid(favs);
                    hero.style.display = 'none';
                    search.style.display = 'none';
                }
            }
        } catch (error) {
            console.error('Failed to load favorites:', error);
            // Fallback to local filtering if API fails
            const favs = mockStays.filter(s => s.fav);
            if (favs.length === 0) {
                grid.style.display = 'none';
                empty.style.display = 'block';
                hero.style.display = 'none';
                search.style.display = 'none';
            } else {
                renderGrid(favs);
                hero.style.display = 'none';
                search.style.display = 'none';
            }
        }
    } else if (view === 'Trips') {
        home.style.display = 'none';
        hero.style.display = 'none';
        search.style.display = 'none';
        grid.style.display = 'none';
        if(trips) trips.style.display = 'block';
        loadTrips();
    } else if (view === 'Reservations') {
        home.style.display = 'none';
        hero.style.display = 'none';
        search.style.display = 'none';
        grid.style.display = 'none';
        if(reservations) reservations.style.display = 'block';
        loadHostReservations();
    } else if (view === 'Home') {
        renderGrid(mockStays);
    }
}

function renderMessages() {
    const container = document.getElementById('messagesList');
    container.innerHTML = mockMessages.map(msg => `
            <div class="msg-card" onclick="handleMessageClick(${msg.id})">
                <img src="${msg.avatar}" class="msg-avatar">
                <div class="msg-info">
                    <div class="msg-top">
                        <span class="msg-name">${msg.sender}</span>
                        <span class="msg-time">${msg.time}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center">
                        <span class="msg-preview" style="${msg.unread ? 'font-weight:600' : ''}">${msg.text}</span>
                        ${msg.unread ? '<div class="unread-dot"></div>' : ''}
                    </div>
                </div>
            </div>
        `).join('');
}

function handleMessageClick(id) {
    const msg = mockMessages.find(m => m.id === id);
    if (!msg) return;

    // If user is not logged in, open login modal (login mode)
    if (!isLoggedIn) {
        openLoginModal('login');
        return;
    }

    // Otherwise open chat (placeholder behavior)
    showToast('Opened chat with ' + msg.sender);
}

// Profile Sub-views
function openProfileSub(sub) {
    // Hide all sub-views first to allow switching between them (e.g., Host -> All Homes)
    document.querySelectorAll('.sub-view').forEach(v => v.style.display = 'none');
    document.getElementById('profileMain').style.display = 'none';

    document.getElementById('view-' + sub).style.display = 'block';

    if (sub === 'all-homes') {
        renderMyHomes();
        // Ensure host progress is hidden if coming back from host
        const progressCont = document.getElementById('hostProgressContainer');
        if (progressCont) progressCont.style.display = 'none';
    }
}

function closeProfileSub() {
    document.querySelectorAll('.sub-view').forEach(v => v.style.display = 'none');
    document.getElementById('profileMain').style.display = 'block';
}

async function renderMyHomes() {
    const container = document.getElementById('my-homes-list');
    container.innerHTML = '<div style="text-align:center; padding: 40px; opacity: 0.7">Loading your listings...</div>';

    try {
        const response = await API.properties.getMyListings();
        if (response.success && response.data) {
            const myStays = response.data.map(prop => ({
                id: prop.id,
                city: prop.wilaya,
                price: parseFloat(prop.prix_par_nuit).toLocaleString('fr-DZ'),
                rating: prop.moyenne_note || 0,
                img: prop.image_principale || 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=600',
                desc: prop.titre || prop.description?.substring(0, 50) || 'Beautiful property',
                basics: {
                    bedrooms: prop.nombre_chambres,
                    beds: prop.nombre_lits,
                    baths: prop.nombre_salles_bain,
                    guests: prop.nombre_invites
                },
                fullData: prop
            }));

            if (myStays.length === 0) {
                container.innerHTML = `
                    <div style="text-align:center; padding: 60px 40px; opacity: 0.6; border: 1px dashed var(--border-color); border-radius: 24px; background: rgba(255,255,255,0.02)">
                        <i class="fas fa-home" style="font-size: 48px; margin-bottom: 20px; color: var(--pink-accent)"></i>
                        <h3 style="margin-bottom: 10px;">No listings yet</h3>
                        <p style="font-size: 15px;">Ready to share your space? Start by listing your home.</p>
                        <button class="save-btn" style="margin-top: 24px; padding: 12px 24px;" onclick="initAddHome()">List your home</button>
                    </div>
                `;
                return;
            }

            // Header for the list (Desktop only)
            let headerHtml = `
                <div class="listing-row" style="background: transparent; border: none; font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; padding: 0 16px 10px 16px; opacity: 0.6; display: grid;">
                    <div></div>
                    <div>Listing</div>
                    <div>Status</div>
                    <div>Basics</div>
                    <div>Price</div>
                </div>
            `;

            container.innerHTML = headerHtml + myStays.map(item => {
                const basics = item.basics;
                return `
                <div class="listing-row">
                    <img src="${item.img}" class="listing-img-small" alt="${item.city}">
                    <div class="listing-details">
                        <h4>${item.city}</h4>
                        <p>${item.desc.substring(0, 50)}${item.desc.length > 50 ? '...' : ''}</p>
                    </div>
                    <div>
                        <span class="listing-status">Listed</span>
                    </div>
                    <div class="listing-info">
                        ${basics.bedrooms} Br · ${basics.beds} Beds · ${basics.baths} Ba
                    </div>
                    <div class="listing-price">
                        ${item.price} DZD
                    </div>
                    <div class="listing-actions">
                        <button class="action-btn" onclick="editHome(${item.id})" title="Edit Listing"><i class="fas fa-pen"></i></button>
                        <button class="action-btn delete" onclick="deleteHome(${item.id})" title="Remove Listing"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
                `;
            }).join('');
        }
    } catch (error) {
        container.innerHTML = `<div style="text-align:center; padding: 40px; color: #ff5a5f">Failed to load listings: ${error.message}</div>`;
    }
}

// Updated Delete Logic with Custom Modal
function deleteHome(id) {
    deleteTargetId = id;
    document.getElementById('confirmModal').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}

function confirmDelete() {
    if (deleteTargetId !== null) {
        mockStays = mockStays.filter(s => s.id !== deleteTargetId);
        localStorage.setItem('winstay_data', JSON.stringify(mockStays));
        renderMyHomes();
        showToast('Property deleted successfully');
    }
    closeConfirmModal();
}

function closeConfirmModal() {
    document.getElementById('confirmModal').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
    deleteTargetId = null;
}

// ============================================
// NEW & UPDATED: Hosting Flow (Airbnb Style)
// ============================================

// Hosting State
let currentHostStep = 1;
const totalHostSteps = 8;
let hostCategory = '';

function selectHostCategory(el, cat) {
    hostCategory = cat;
    document.querySelectorAll('#hostStep1 .selection-card').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
}

function navigateHostStep(delta) {
    // Validation before going next
    if (delta > 0) {
        if (currentHostStep === 1 && !hostCategory) {
            showToast('Please select a category');
            return;
        }
        if (currentHostStep === 2 && !document.getElementById('hostWilaya').value) {
            showToast('Please select a Wilaya');
            return;
        }
        if (currentHostStep === 6 && hostPhotoData.length === 0) {
            showToast('Please add at least one photo');
            return;
        }
    }

    // Hide current
    document.getElementById(`hostStep${currentHostStep}`).classList.remove('active');

    // Update step
    currentHostStep += delta;

    // Constrain
    if (currentHostStep < 1) currentHostStep = 1;
    if (currentHostStep > totalHostSteps) currentHostStep = totalHostSteps;

    // Show new
    document.getElementById(`hostStep${currentHostStep}`).classList.add('active');

    // Update UI (Progress & Buttons)
    updateHostWizardUI();
}

function updateHostWizardUI() {
    // Progress Bar
    const progress = (currentHostStep / totalHostSteps) * 100;
    const bar = document.getElementById('hostProgressBar');
    if (bar) bar.style.width = `${progress}%`;

    // Buttons
    const backBtn = document.getElementById('hostBackBtn');
    const nextBtn = document.getElementById('hostNextBtn');

    if (backBtn) backBtn.style.visibility = currentHostStep === 1 ? 'hidden' : 'visible';

    if (nextBtn) {
        if (currentHostStep === totalHostSteps) {
            nextBtn.innerText = editingId ? 'Update Listing' : 'Publish Listing';
            nextBtn.onclick = saveHosting;
        } else {
            nextBtn.innerText = 'Next';
            nextBtn.onclick = () => navigateHostStep(1);
        }
    }
}

function initAddHome() {
    editingId = null;
    currentHostStep = 1;
    hostCategory = '';

    // Reset Fields
    document.getElementById('hostWilaya').value = '';
    document.getElementById('hostPrice').value = '';
    document.getElementById('hostDesc').value = '';

    // Reset Basics State
    hostBasics = { guests: 4, bedrooms: 2, beds: 2, baths: 1 };
    updateHostBasicsUI();

    // Reset Amenities
    hostAmenities = [];
    updateHostAmenitiesUI();

    // Reset Highlights
    hostHighlights = [];
    updateHostHighlightsUI();

    // Reset Photos
    hostPhotoData = [];
    const previews = document.getElementById('photoPreviews');
    if (previews) previews.innerHTML = '';

    // Reset Category UI
    document.querySelectorAll('#hostStep1 .selection-card').forEach(c => c.classList.remove('active'));

    // Reset Wizard UI
    document.querySelectorAll('.host-step').forEach(s => s.classList.remove('active'));
    const step1 = document.getElementById('hostStep1');
    if (step1) step1.classList.add('active');

    // Show Progress Container
    const progressCont = document.getElementById('hostProgressContainer');
    if (progressCont) progressCont.style.display = 'block';

    updateHostWizardUI();
    openProfileSub('host');
}

function editHome(id) {
    const item = mockStays.find(s => s.id === id);
    if (!item) return;

    editingId = id;
    currentHostStep = 1;
    hostCategory = item.category || 'House';

    // Populate standard fields
    document.getElementById('hostWilaya').value = item.city;
    document.getElementById('hostPrice').value = item.price.replace(/[^0-9]/g, '');
    document.getElementById('hostDesc').value = item.desc;

    // Populate Basics (from item or default if not exists)
    hostBasics = item.basics || { guests: 4, bedrooms: 2, beds: 2, baths: 1 };
    updateHostBasicsUI();

    // Populate Amenities (from item or default)
    hostAmenities = item.amenities || [];
    updateHostAmenitiesUI();

    // Populate Photos
    hostPhotoData = [];
    if (item.images && item.images.length) {
        item.images.forEach((imgUrl) => hostPhotoData.push({ src: imgUrl, fileName: '' }));
    } else if (item.img) {
        hostPhotoData.push({ src: item.img, fileName: '' });
    }
    renderPhotoPreviews();

    // Populate Category UI
    document.querySelectorAll('#hostStep1 .selection-card').forEach(card => {
        if (card.innerText.includes(hostCategory)) card.classList.add('active');
        else card.classList.remove('active');
    });

    // Reset Wizard UI
    document.querySelectorAll('.host-step').forEach(s => s.classList.remove('active'));
    const step1 = document.getElementById('hostStep1');
    if (step1) step1.classList.add('active');

    // Show Progress Container
    const progressCont = document.getElementById('hostProgressContainer');
    if (progressCont) progressCont.style.display = 'block';

    updateHostWizardUI();
    openProfileSub('host');
}

// UI Updaters for Host Form
function updateHostBasicsUI() {
    document.getElementById('host-guests-val').innerText = hostBasics.guests;
    document.getElementById('host-bedrooms-val').innerText = hostBasics.bedrooms;
    document.getElementById('host-beds-val').innerText = hostBasics.beds;
    document.getElementById('host-baths-val').innerText = hostBasics.baths;
}

function updateHostCounter(key, delta) {
    let val = hostBasics[key] + delta;
    if (val < 0) val = 0; // prevent negative
    if (key === 'guests' && val < 1) val = 1; // min 1 guest
    hostBasics[key] = val;
    updateHostBasicsUI();
}

function updateHostAmenitiesUI() {
    // Updated for card-based UI
    const cards = document.querySelectorAll('#hostStep4 .selection-card');
    cards.forEach(card => {
        const key = card.getAttribute('onclick').match(/'([^']+)'/)[1];
        if (hostAmenities.includes(key)) card.classList.add('active');
        else card.classList.remove('active');
    });
}

function toggleAmenity(el, key) {
    if (hostAmenities.includes(key)) {
        hostAmenities = hostAmenities.filter(k => k !== key);
        el.classList.remove('active');
    } else {
        hostAmenities.push(key);
        el.classList.add('active');
    }
}

function updateHostHighlightsUI() {
    const cards = document.querySelectorAll('#hostStep5 .selection-card');
    cards.forEach(card => {
        const key = card.getAttribute('onclick').match(/'([^']+)'/)[1];
        if (hostHighlights.includes(key)) card.classList.add('active');
        else card.classList.remove('active');
    });
}

function toggleHighlight(el, key) {
    if (hostHighlights.includes(key)) {
        hostHighlights = hostHighlights.filter(k => k !== key);
        el.classList.remove('active');
    } else {
        // Airbnb usually allows up to 2 highlights
        if (hostHighlights.length >= 2) {
            const first = hostHighlights.shift();
            const firstEl = document.querySelector(`#hostStep5 .selection-card[onclick*="'${first}'"]`);
            if (firstEl) firstEl.classList.remove('active');
        }
        hostHighlights.push(key);
        el.classList.add('active');
    }
}


async function saveHosting() {
    const wilaya = document.getElementById('hostWilaya').value;
    const priceStr = document.getElementById('hostPrice').value;
    const desc = document.getElementById('hostDesc').value;
    const title = desc.split('.')[0]; // Use first sentence as title if not provided

    if (!wilaya || !priceStr) {
        showToast('Please fill in required fields');
        return;
    }

    const price = parseInt(priceStr);

    try {
        showLoading(editingId ? 'Updating property...' : 'Publishing property...');

        const propertyData = {
            titre: title || 'Beautiful Home in ' + wilaya,
            description: desc,
            wilaya: wilaya,
            prix_par_nuit: price,
            nombre_invites: hostBasics.guests,
            nombre_chambres: hostBasics.bedrooms,
            nombre_lits: hostBasics.beds,
            nombre_salles_bain: hostBasics.baths,
            categorie: hostCategory || 'House',
            espaces: hostAmenities, // Assuming espaces maps to amenities for now
            highlights: hostHighlights
        };

        let response;
        if (editingId) {
            response = await API.properties.update(editingId, propertyData);
        } else {
            response = await API.properties.create(propertyData);
        }

        if (response.success) {
            const logementId = response.data.id;

            // Upload images if any new ones
            const newFiles = hostPhotoData
                .filter(p => p.file) // Only those with actual File objects
                .map(p => p.file);

            if (newFiles.length > 0) {
                await API.properties.uploadImages(logementId, newFiles);
            }

            hideLoading();
            showSuccess(editingId ? 'Property updated successfully!' : 'Listing published successfully!');

            // Reload properties to reflect changes
            await loadProperties();

            // Hide Progress
            const progressCont = document.getElementById('hostProgressContainer');
            if (progressCont) progressCont.style.display = 'none';

            // Return to "All the home" view
            openProfileSub('all-homes');
        }
    } catch (error) {
        hideLoading();
        showError(error.message || 'Failed to save property');
    }
}

async function savePersonalInfo() {
    const nom = document.getElementById('inputName').value;
    const email = document.getElementById('inputEmail').value;

    if (!nom || !email) {
        showError('Please fill in all fields');
        return;
    }

    try {
        showLoading('Updating profile...');
        const updates = { nom, email };
        await API.users.updateProfile(updates);
        hideLoading();

        // Update UI
        document.getElementById('sidebarName').innerText = nom;
        document.getElementById('sidebarAvatar').innerText = nom.charAt(0).toUpperCase();
        showSuccess('Profile updated successfully!');
        closeProfileSub();
    } catch (error) {
        hideLoading();
        showError(error.message || 'Failed to update profile');
    }
}

async function saveSecurity() {
    const newPass = document.getElementById('inputNewPass').value;

    if (!newPass) {
        showError('Please enter new password');
        return;
    }

    if (newPass.length < 6) {
        showError('Password must be at least 6 characters');
        return;
    }

    try {
        showLoading('Updating password...');
        await API.users.updateProfile({ mot_de_passe: newPass });
        hideLoading();

        // Clear fields
        document.getElementById('inputCurrentPass').value = '';
        document.getElementById('inputNewPass').value = '';

        showSuccess('Password updated successfully!');
        closeProfileSub();
    } catch (error) {
        hideLoading();
        showError(error.message || 'Failed to update password');
    }
}

// Hosting Logic
function toggleHostWilayaList(e) {
    e.stopPropagation();
    document.getElementById('hostWilayaListPopover').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}

function filterHostWilayas() {
    const val = document.getElementById('hostWilaya').value.toLowerCase();
    const items = document.querySelectorAll('#hostWilayaList .wilaya-item');
    items.forEach(item => {
        item.style.display = item.innerText.toLowerCase().includes(val) ? 'flex' : 'none';
    });
}

function selectHostWilaya(name) {
    document.getElementById('hostWilaya').value = name;
    document.getElementById('hostWilayaListPopover').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
}

// NEW: Profile Picture Upload Logic
function triggerProfileUpload() {
    document.getElementById('profilePicUpload').click();
}

async function handleProfilePic(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            showError('File size must be less than 5MB');
            return;
        }

        // Validate file type
        if (!file.type.startsWith('image/')) {
            showError('Please select an image file');
            return;
        }

        try {
            showLoading('Uploading photo...');
            const response = await API.users.uploadPhoto(file);
            hideLoading();

            if (response.success) {
                // Update UI with uploaded photo
                const photoUrl = response.data.photo_profil;
                const el = document.getElementById('sidebarAvatar');
                if (photoUrl) {
                    el.style.backgroundImage = `url(http://localhost/memoire/${photoUrl})`;
                    el.style.backgroundSize = 'cover';
                    el.style.backgroundPosition = 'center';
                    el.innerText = ''; // Hide the letter
                }
                showSuccess('Profile picture updated!');
            }
        } catch (error) {
            hideLoading();
            showError(error.message || 'Failed to upload photo');
        }
    }
}

// Hosting photo upload handlers
function handlePhotoUpload(input) {
    if (!input || !input.files) return;
    const files = Array.from(input.files);
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = function (e) {
            hostPhotoData.push({
                src: e.target.result,
                fileName: file.name,
                file: file // Store the actual File object for upload
            });
            renderPhotoPreviews();
        };
        reader.readAsDataURL(file);
    });
    // reset input so same file can be reselected later
    input.value = '';
}

function renderPhotoPreviews() {
    const container = document.getElementById('photoPreviews');
    if (!container) return;
    container.innerHTML = hostPhotoData.map((p, idx) => `
            <div style="position:relative; width:110px; height:80px; border-radius:8px; overflow:hidden; border:1px solid var(--border-color); background:#f3f3f3">
                <img src="${p.src}" style="width:100%; height:100%; object-fit:cover; display:block;">
                <button onclick="removePhoto(${idx})" style="position:absolute; top:6px; right:6px; background:rgba(0,0,0,0.5); color:white; border:none; border-radius:6px; padding:4px 6px; cursor:pointer">✕</button>
            </div>
        `).join('');
}

function removePhoto(index) {
    if (index < 0 || index >= hostPhotoData.length) return;
    hostPhotoData.splice(index, 1);
    renderPhotoPreviews();
}

// Close login modal with optional fade and redirect
function closeLoginModal(redirect = false) {
    const modal = document.getElementById('loginModal');
    const overlay = document.getElementById('overlay');
    if (!modal) return;

    try {
        if (overlay) overlay.style.display = 'block';
        modal.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
        if (overlay) overlay.style.transition = 'opacity 0.45s ease';

        modal.style.opacity = '1';
        if (overlay) overlay.style.opacity = '1';

        requestAnimationFrame(() => {
            modal.style.opacity = '0';
            modal.style.transform = 'translate(-50%, -45%) scale(0.98)';
            if (overlay) overlay.style.opacity = '0';
        });

        setTimeout(() => {
            modal.style.display = 'none';
            if (overlay) overlay.style.display = 'none';
            modal.style.transition = '';
            modal.style.opacity = '';
            modal.style.transform = 'translate(-50%, -50%)'; // FIX: Restore centering position
            if (overlay) overlay.style.transition = '';

            if (redirect) {
                if (pendingAction === 'Profile' || pendingAction === 'Messages') {
                    const act = pendingAction;
                    pendingAction = null;
                    handleMenuClick(act);
                    return;
                }
                window.location.href = 'index.php';
            }
        }, 480);
    } catch (e) {
        modal.style.display = 'none';
        if (overlay) overlay.style.display = 'none';
        if (redirect) window.location.href = 'index.php';
    }
}

// --- Auth modal (recovery flow) helpers ---
let authCurrentView = 'main';
let isSignUpModeAuth = true;

function openAuthModal(mode = 'main') {
    const lm = document.getElementById('loginModal');
    if (lm) lm.style.display = 'none';

    const am = document.getElementById('authModal');
    if (!am) return;
    am.style.display = 'block';
    document.getElementById('overlay').style.display = 'block';

    if (mode === 'recovery') {
        showAuthView('recovery');
    } else {
        // If mode is main, we should probably just show the login modal instead?
        // But if we must use this modal for some reason:
        showAuthView('main');
    }
}

function showAuthView(view) {
    authCurrentView = view;
    const views = ['main', 'recovery', 'verification', 'reset'];
    views.forEach(v => {
        const el = document.getElementById('auth-view-' + v);
        if (el) el.style.display = (v === view) ? 'block' : 'none';
    });

    const header = document.getElementById('modalHeaderLabel');
    if (header) {
        if (view === 'main') header.innerText = 'Create Account';
        else if (view === 'recovery') header.innerText = 'Reset Password';
        else if (view === 'verification') header.innerText = 'Verification';
        else if (view === 'reset') header.innerText = 'Update Password';
    }
}

function handleAuthBack() {
    if (authCurrentView === 'main') {
        // creating account flow inside auth modal -> go back to initial option or closure
        document.getElementById('authModal').style.display = 'none';
        openLoginModal('signup'); // Re-open main signup modal
    } else if (authCurrentView === 'recovery') {
        // Recover password flow -> Go back to Login
        document.getElementById('authModal').style.display = 'none';
        openLoginModal('login'); // Re-open main login modal
    } else if (authCurrentView === 'verification') {
        showAuthView('recovery');
    } else if (authCurrentView === 'reset') {
        showAuthView('verification');
    }
}

function toggleAuthModeAuth() {
    isSignUpModeAuth = !isSignUpModeAuth;
    const title = document.getElementById('authModalTitle');
    const sub = document.getElementById('authModalSub');
    const submit = document.getElementById('authSubmitBtn');
    const switchBtn = document.getElementById('authSwitchBtn');

    if (isSignUpModeAuth) {
        if (title) title.innerText = 'Create Account';
        if (sub) sub.innerText = 'Join us and find your perfect match';
        document.getElementById('regName').style.display = 'block';
        document.getElementById('regConfirm').style.display = 'block';
        if (submit) submit.innerText = 'Create Account';
        if (switchBtn) switchBtn.innerText = 'sign in';
    } else {
        if (title) title.innerText = 'WELCOME BACK';
        if (sub) sub.innerText = 'Sign in to continue to your account';
        document.getElementById('regName').style.display = 'none';
        document.getElementById('regConfirm').style.display = 'none';
        if (submit) submit.innerText = 'Sign In';
        if (switchBtn) switchBtn.innerText = 'sign up';
    }
    showAuthView('main');
}

function performAuthLogin() {
    isLoggedIn = true;
    updateUserUI();
    document.getElementById('authModal').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
    if (pendingAction) { const a = pendingAction; pendingAction = null; handleMenuClick(a); }
}

function finishPasswordReset() {
    showToast('Password updated successfully');
    showAuthView('main');
}

// wire the small forgot-password link in the login modal to open auth recovery
document.addEventListener('DOMContentLoaded', () => {
    const fp = document.getElementById('forgotPassword');
    if (fp) fp.onclick = () => { openAuthModal('recovery'); };
});

function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toastMsg').innerText = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}


// --- Listing Details Logic ---
let currentDetailId = null;

function openListingDetails(id) {
    const item = mockStays.find(s => s.id === id);
    if (!item) return;
    currentDetailId = id;

    // Populate Info
    document.getElementById('detTitle').innerText = item.desc;
    document.getElementById('detCity').innerText = item.city + ", Algeria";
    document.getElementById('detRating').innerHTML = `<i class="fas fa-star" style="font-size:12px"></i> ${item.rating}`;
    document.getElementById('detPrice').innerText = item.price;
    document.getElementById('detDesc').innerText = item.desc + ". This property offers a unique experience. (Placeholder description to show layout)";

    // Heart State
    const heart = document.getElementById('detailsHeart');
    if (item.fav) { heart.classList.remove('far'); heart.classList.add('fas'); heart.style.color = '#ff5a5f'; }
    else { heart.classList.remove('fas'); heart.classList.add('far'); heart.style.color = 'inherit'; }

    // Populate Gallery
    const gallery = document.getElementById('detGallery');
    let images = item.images || [];
    if (images.length === 0) images = [item.img, item.img, item.img, item.img, item.img];
    while (images.length < 5) images.push(item.img); // Ensure at least 5

    gallery.innerHTML = `
                <div class="main-img"><img src="${images[0]}" onclick="viewImageFull(this.src)"></div>
                <div><img src="${images[1]}" onclick="viewImageFull(this.src)"></div>
                <div><img src="${images[2]}" onclick="viewImageFull(this.src)"></div>
                <div><img src="${images[3]}" onclick="viewImageFull(this.src)"></div>
                <div><img src="${images[4]}" onclick="viewImageFull(this.src)"></div>
                <button class="show-photos-btn" onclick="alert('Gallery View coming soon')"><i class="fas fa-th"></i> Show all photos</button>
            `;

    // Check if Mine (Show Edit Bar)
    const oldBar = document.getElementById('editFloatingBar');
    if (oldBar) oldBar.remove();

    if (item.isMine) {
        const bar = document.createElement('div');
        bar.id = 'editFloatingBar';
        bar.className = 'edit-floating-bar';
        bar.innerHTML = `
                    <div>
                        <strong>This is your listing.</strong>
                        <span style="opacity:0.7; font-size:14px; margin-left:8px;">Make changes instantly.</span>
                    </div>
                    <button class="save-btn" style="padding: 10px 24px" onclick="editHome(${item.id}); closeListingDetails();">Edit Listing</button>
                `;
        document.getElementById('arPropertyModal').appendChild(bar);
    }

    document.getElementById('arPropertyModal').style.display = 'block';

    // --- AMENITIES LOGIC ---
    // 1. Get active amenities from item.fullData (from API) or items.amenities (if local/mock)
    let activeKeys = [];
    if (item.fullData && item.fullData.espaces) {
        // API format: objects with type_espace
        activeKeys = item.fullData.espaces.map(e => e.type_espace);
    } else if (item.amenities) {
        // Local mock format: array of strings
        activeKeys = item.amenities;
    }

    // Populate Basics for Sidebar
    const guestsEl = document.getElementById('detGuests');
    const roomsEl = document.getElementById('detRooms');
    const bedsEl = document.getElementById('detBeds');
    const bathsEl = document.getElementById('detBaths');

    // Determine basics source
    const basics = item.basics || (item.fullData ? {
        guests: item.fullData.nombre_invites,
        bedrooms: item.fullData.nombre_chambres,
        beds: item.fullData.nombre_lits,
        baths: item.fullData.nombre_salles_bain
    } : null);

    if (basics) {
        if (guestsEl) guestsEl.innerText = `${basics.guests} guest${basics.guests > 1 ? 's' : ''}`;
        if (roomsEl) roomsEl.innerText = `${basics.bedrooms} bedroom${basics.bedrooms > 1 ? 's' : ''}`;
        if (bedsEl) bedsEl.innerText = `${basics.beds} bed${basics.beds > 1 ? 's' : ''}`;
        if (bathsEl) bathsEl.innerText = `${basics.baths} bath${basics.baths > 1 ? 's' : ''}`;
    }

    // 2. Render Preview (first 10 active)
    const amenityGrid = document.querySelector('.amenities-section .amenity-grid');
    if (amenityGrid) {
        const activeList = AMENITIES_MASTER_LIST.filter(a => activeKeys.includes(a.key));
        const previewList = activeList.slice(0, 10);

        amenityGrid.innerHTML = previewList.map(a => `
            <div class="amenity-item"><i class="${a.icon}"></i> ${a.label}</div>
        `).join('');
    }

    const modalGrid = document.querySelector('#arAmenitiesModal .grid') || document.querySelector('#arAmenitiesModal > div > div:nth-child(2)');
    // Note: The modal structure in HTML might be nested.
    // Let's re-target the grid container inside the modal more robustly.
    // The HTML showed: <div style="display:grid; gap:40px;"> ... categories ... </div>
    // We will replace that entire content with a flat list or categorized list.
    // For simplicity and user request, we can use a simpler grid for now, or just inject into the existing container if it has an ID.
    // The existing modal has categories. It's better to clear it and just show a nice list or trying to keep categories is harder without mapping.
    // Let's replace the inner HTML of the scrollable container.

    const modalContainer = document.querySelector('#arAmenitiesModal > div'); // The white box
    if (modalContainer) {
        const headerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; padding-bottom:24px; border-bottom:1px solid var(--border-color);">
                <h2 style="font-size:24px; margin:0;">What this place offers</h2>
                <button onclick="document.getElementById('arAmenitiesModal').style.display='none'" style="background:none; border:none; font-size:24px; cursor:pointer;">✕</button>
            </div>
        `;

        // Group by category
        const categories = {};
        AMENITIES_MASTER_LIST.forEach(item => {
            if (!categories[item.category]) categories[item.category] = [];
            categories[item.category].push(item);
        });

        let gridsHTML = '<div style="display:grid; gap:40px;">';

        for (const [catName, items] of Object.entries(categories)) {
            gridsHTML += `
                <div>
                    <h3 style="font-size:20px; font-weight:600; margin-bottom:20px; color:var(--text-color);">${catName}</h3>
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
            `;

            items.forEach(a => {
                const isActive = activeKeys.includes(a.key);
                const style = isActive ? '' : 'text-decoration: line-through; opacity: 0.5;';
                const iconStyle = isActive ? 'color: var(--text-color);' : 'color: #ccc;';

                gridsHTML += `
                    <div style="display:flex; align-items:center; gap:16px; padding:16px 0; border-bottom:1px solid var(--border-color); ${style}">
                        <i class="${a.icon}" style="width:28px; font-size:22px; ${iconStyle}"></i>
                        <span style="color:var(--text-color);">${a.label}</span>
                    </div>
                `;
            });

            gridsHTML += `
                    </div>
                </div>
            `;
        }

        gridsHTML += '</div>';

        modalContainer.innerHTML = headerHTML + gridsHTML;
    }

    document.body.style.overflow = 'hidden';
}

requestAnimationFrame(() => { console.log('Details logic loaded'); });

function closeListingDetails() {
    document.getElementById('arPropertyModal').style.display = 'none';
    document.body.style.overflow = '';
}

async function toggleLikeDetails() {
    if (currentDetailId) {
        if (!isLoggedIn) {
            closeListingDetails();
            closeArModal();
            openLoginModal('login');
            return;
        }

        const item = mockStays.find(s => s.id === currentDetailId);
        if (item) {
            const wasFavorite = item.fav;
            try {
                if (wasFavorite) {
                    await API.favorites.remove(currentDetailId);
                    item.fav = false;
                    showToast('Removed from Favorites');
                } else {
                    await API.favorites.add(currentDetailId);
                    item.fav = true;
                    showToast('Saved to Favorites');
                }

                // Update UI elements
                const heart = document.getElementById('detailsHeart');
                if (item.fav) {
                    heart.classList.remove('far');
                    heart.classList.add('fas');
                    heart.style.color = '#ff5a5f';
                } else {
                    heart.classList.remove('fas');
                    heart.classList.add('far');
                    heart.style.color = 'inherit';
                }

                // Update Grid UI if visible
                const gridBtn = document.querySelector(`.card button[onclick*="${currentDetailId}"]`);
                if (gridBtn) {
                    if (item.fav) gridBtn.classList.add('active');
                    else gridBtn.classList.remove('active');
                }

            } catch (error) {
                showError(error.message || 'Failed to update favorites');
                item.fav = wasFavorite;
            }
        }
    }
}

function shareListing() {
    showToast('Link copied to clipboard!');
}

function viewImageFull(src) {
    // Placeholder
}
// Event Delegation for Image Clicks using existing mainGrid
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('mainGrid');
    if (grid) {
        grid.addEventListener('click', function (e) {
            // Check if click is on card image or wrapper
            const imgWrapper = e.target.closest('.card-img-wrapper');
            if (imgWrapper) {
                e.stopPropagation(); // Stop bubbling to prevent other clicks
                // Find the card element to get the ID
                const card = imgWrapper.closest('.card');
                // We need the ID. We can extract it from the Favorite button onclick attribute
                const btn = card.querySelector('.fav-btn');
                if (btn) {
                    const onclickStr = btn.getAttribute('onclick');
                    const match = onclickStr.match(/(\d+)/);
                    if (match && match[1]) {
                        openArModal(parseInt(match[1]));
                    }
                }
            }
        });
    }
});

async function openArModal(id) {
    currentDetailId = id;

    // Show Loading or Skeleton
    showLoading('Loading property details...');

    try {
        // Fetch full details from API
        const response = await API.properties.get(id);
        if (!response.success || !response.data) {
            throw new Error(response.message || 'Failed to load property details');
        }

        const stay = {
            ...response.data,
            // Adapter for existing logic
            id: response.data.id,
            city: response.data.wilaya,
            price: parseFloat(response.data.prix_par_nuit).toLocaleString('fr-DZ'),
            rating: response.data.moyenne_note || 0,
            img: response.data.image_principale || 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=600',
            fav: response.data.is_favorited || false,
            desc: response.data.titre || response.data.description?.substring(0, 50) || 'Beautiful property',
            isMine: response.data.is_mine || false,
            // Amenities from API
            amenities: response.data.espaces ? response.data.espaces.map(e => e.type_espace) : [],
            fullData: response.data,
            // Map basics for UI
            basics: {
                guests: response.data.nombre_invites,
                bedrooms: response.data.nombre_chambres,
                beds: response.data.nombre_lits,
                baths: response.data.nombre_salles_bain
            }
        };

        // Update local cache so it can be used for booking later
        const stayIndex = mockStays.findIndex(s => s.id == stay.id);
        if (stayIndex > -1) {
            mockStays[stayIndex] = stay;
        } else {
            mockStays.push(stay);
        }

        // Hide Loading
        hideLoading();

        // Populate Main Data

        // Populate Images
        const images = (response.data.images && response.data.images.length > 0)
            ? response.data.images.map(img => img.url_image)
            : [stay.img]; // Fallback to main image

        // Ensure we have enough images for the grid by repeating if necessary (or leave as is if design supports it)
        // For this specific 5-image grid, we will fill with available, then cycle
        const getImg = (idx) => images[idx % images.length];

        const img1 = getImageSrc(getImg(0));
        const img2 = getImageSrc(getImg(1));
        const img3 = getImageSrc(getImg(2));
        const img4 = getImageSrc(getImg(3));
        const img5 = getImageSrc(getImg(4));

        function getImageSrc(src) {
            // If it's a local upload (starts with 'uploads/'), prepend base path
            if (src && !src.startsWith('http') && !src.startsWith('data:')) {
                return `http://localhost/memoire/${src}`;
            }
            return src;
        }

        document.getElementById('arImgMain').src = img1;
        document.getElementById('arImg2').src = img2;
        document.getElementById('arImg3').src = img3;
        document.getElementById('arImg4').src = img4;
        document.getElementById('arImg5').src = img5;

        document.getElementById('arTitle').innerText = stay.isMine ? stay.desc : `Entire apartment in ${stay.city}, Algeria`;
        document.getElementById('arCity').innerText = stay.city;
        if (document.getElementById('arCityMap')) document.getElementById('arCityMap').innerText = stay.city;

        // Description
        const descEl = document.getElementById('arDesc');
        if (descEl) {
            descEl.innerText = stay.desc;
            descEl.classList.remove('expanded'); // Reset expansion
            // Only show 'show more' if description is long enough (simple check)
            const showMoreBtn = document.querySelector('.show-more-link');
            if (showMoreBtn) showMoreBtn.style.display = stay.desc.length > 150 ? 'flex' : 'none';
        }

        // Updated Map Src
        const mapFrame = document.getElementById('googleMapFrame');
        if (mapFrame) {
            mapFrame.src = `https://maps.google.com/maps?q=${stay.city},Algeria&t=&z=13&ie=UTF8&iwloc=&output=embed`;
        }

        document.getElementById('arRatingMain').innerText = stay.rating;
        if (document.getElementById('arRatingReviews')) document.getElementById('arRatingReviews').innerText = stay.rating;

        // Price Populating & Store for Booking Calculations
        // Robust parsing: remove all non-digits (handles spaces, commas, dots)
        const priceCleaned = stay.price.toString().replace(/\D/g, '');
        const priceNum = parseInt(priceCleaned) || 0;
        currentPropertyPrice = priceNum; // Store globally for booking calculations

        // Check if we have search data (user came from search)
        const hasSearchData = bookingSearchData.checkIn && bookingSearchData.checkOut;

        // Update date displays
        const checkInEl = document.getElementById('arCheckIn');
        const checkOutEl = document.getElementById('arCheckOut');

        if (hasSearchData) {
            // Use search data
            if (checkInEl) {
                checkInEl.innerText = bookingSearchData.checkIn;
                checkInEl.style.opacity = '1';
            }
            if (checkOutEl) {
                checkOutEl.innerText = bookingSearchData.checkOut;
                checkOutEl.style.opacity = '1';
            }

            // Update guest counts from search
            if (bookingSearchData.guestCounts) {
                guestCounts.adults = bookingSearchData.guestCounts.adults || 1;
                guestCounts.children = bookingSearchData.guestCounts.children || 0;

                // Update UI
                document.getElementById('adultsCount').innerText = guestCounts.adults;
                document.getElementById('childrenCount').innerText = guestCounts.children;
                updateGuestPreviewText();
            }

            // Show price details and calculate
            const priceSection = document.getElementById('priceDetailsSection');
            if (priceSection) {
                priceSection.style.display = 'block';
            }
            updateBookingCalculation();
        } else {
            // No search data - show placeholders
            if (checkInEl) {
                checkInEl.innerText = 'Add date';
                checkInEl.style.opacity = '0.5';
            }
            if (checkOutEl) {
                checkOutEl.innerText = 'Add date';
                checkOutEl.style.opacity = '0.5';
            }

            // Reset guest counts to default
            guestCounts.adults = 1;
            guestCounts.children = 0;
            guestCounts.infants = 0;
            document.getElementById('adultsCount').innerText = 1;

            // Refresh Flatpickr if they exist with search dates
            if (checkInPicker && bookingSearchData.checkIn) {
                checkInPicker.setDate(bookingSearchData.checkIn);
            }
            if (checkOutPicker && bookingSearchData.checkOut) {
                checkOutPicker.setDate(bookingSearchData.checkOut);
            }
            document.getElementById('childrenCount').innerText = 0;
            updateGuestPreviewText();

            // Hide price details
            const priceSection = document.getElementById('priceDetailsSection');
            if (priceSection) {
                priceSection.style.display = 'none';
            }
        }

        // Host Info
        let hostName = "Host";
        let hostImg = "https://i.pravatar.cc/150?u=host";

        if (stay.fullData) {
            hostName = stay.fullData.proprietaire_nom || "Host";
            if (stay.fullData.proprietaire_photo) {
                hostImg = stay.fullData.proprietaire_photo.startsWith('http')
                    ? stay.fullData.proprietaire_photo
                    : `http://localhost/memoire/${stay.fullData.proprietaire_photo}`;
            }
        } else if (stay.isMine) {
            const sidebarName = document.getElementById('sidebarName');
            hostName = sidebarName ? sidebarName.innerText : "You";
            // Try to get avatar from sidebar background image
            const sidebarAvatar = document.getElementById('sidebarAvatar');
            if (sidebarAvatar) {
                const style = window.getComputedStyle(sidebarAvatar);
                const bg = style.backgroundImage;
                if (bg && bg !== 'none') {
                    hostImg = bg.slice(5, -2); // url("...") -> ...
                }
            }
            if (!hostImg) hostImg = "https://i.pravatar.cc/150?u=me";
        }

        if (document.getElementById('arHostImg')) document.getElementById('arHostImg').src = hostImg;
        document.getElementById('arHostName').innerText = hostName;
        if (document.getElementById('arHostNameLarge')) document.getElementById('arHostNameLarge').innerText = hostName;
        if (document.getElementById('arHostImgLarge')) document.getElementById('arHostImgLarge').src = hostImg;

        // Dynamic Host Stats based on owner ID for consistency
        const ownerId = stay.fullData ? stay.fullData.proprietaire_id : id;
        const hostReviews = (ownerId * 7) % 50 + 5;
        const hostRating = (4.5 + (ownerId % 5) * 0.1).toFixed(2);
        const hostYears = (ownerId % 10) + 1;

        if (document.getElementById('arHostReviewsCount')) document.getElementById('arHostReviewsCount').innerText = hostReviews;
        if (document.getElementById('arHostRatingStats')) document.getElementById('arHostRatingStats').innerText = hostRating + ' ★';
        if (document.getElementById('arHostYearsStats')) document.getElementById('arHostYearsStats').innerText = hostYears;
        if (document.getElementById('arHostReviewsHeader')) document.getElementById('arHostReviewsHeader').innerText = `${hostReviews} Reviews`;
        if (document.getElementById('arHostTenure')) document.getElementById('arHostTenure').innerText = `${hostYears} year${hostYears > 1 ? 's' : ''} of hosting`;

        // Dynamic Bio
        const bios = [
            "Hello! I am a professional host who loves welcoming guests from all over the world. I always strive to provide a unique and comfortable stay experience. My apartment is clean and equipped with everything you need for a great stay.",
            "Welcome to my home! I've been hosting for several years and enjoy meeting new people. I'm happy to provide local tips and ensure your stay in Algeria is memorable.",
            "I'm an avid traveler and I know what a traveler needs. My place is designed to be a home away from home. Clean, central, and very quiet. Looking forward to hosting you!",
            "Peace be upon you! I offer authentic Algerian hospitality. My property is close to major attractions but maintains a private, serene atmosphere. Let me know if you have any questions!"
        ];
        if (document.getElementById('arHostBio')) document.getElementById('arHostBio').innerText = bios[ownerId % bios.length];

        // Contact Button Link
        const contactBtn = document.getElementById('arContactHostBtn');
        if (contactBtn) {
            contactBtn.onclick = () => {
                closeArModal();
                openHostMessages(hostName);
            };
        }

        // Amenities Logic - Render Modal Payload using AMENITIES_MASTER_LIST
        // This replaces the old selector based logic which depended on hardcoded HTML in index.php
        // Amenities Logic - Render Modal Payload using AMENITIES_MASTER_LIST with Categories
        let amenities = stay.amenities || [];

        const modalBody = document.querySelector('#arAmenitiesModal > div');
        if (modalBody) {
            const headerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; padding-bottom:24px; border-bottom:1px solid var(--border-color);">
                    <h2 style="font-size:24px; margin:0;">What this place offers</h2>
                    <button onclick="document.getElementById('arAmenitiesModal').style.display='none'" style="background:none; border:none; font-size:24px; cursor:pointer;">✕</button>
                </div>
            `;

            // Group by category
            const categories = {};
            AMENITIES_MASTER_LIST.forEach(item => {
                if (!categories[item.category]) categories[item.category] = [];
                categories[item.category].push(item);
            });

            let gridsHTML = '<div style="display:grid; gap:40px;">';

            for (const [catName, items] of Object.entries(categories)) {
                gridsHTML += `
                    <div>
                        <h3 style="font-size:20px; font-weight:600; margin-bottom:20px; color:var(--text-color);">${catName}</h3>
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
                `;

                items.forEach(a => {
                    const isActive = amenities.includes(a.key);
                    const style = isActive ? '' : 'text-decoration: line-through; opacity: 0.5;';
                    const iconStyle = isActive ? 'color: var(--text-color);' : 'color: #ccc;';

                    gridsHTML += `
                        <div style="display:flex; align-items:center; gap:16px; padding:16px 0; border-bottom:1px solid var(--border-color); ${style}">
                            <i class="${a.icon}" style="width:28px; font-size:22px; ${iconStyle}"></i>
                            <span style="color:var(--text-color);">${a.label}</span>
                        </div>
                    `;
                });

                gridsHTML += `
                        </div>
                    </div>
                `;
            }

            gridsHTML += '</div>'; // Close main gap wrapper

            modalBody.innerHTML = headerHTML + gridsHTML;
        }

        // 5. Populate Amenities Preview (Icons on main details page)
        const amenityGrid = document.getElementById('arAmenityGrid');
        if (amenityGrid) {
            const activeList = AMENITIES_MASTER_LIST.filter(a => amenities.includes(a.key));
            const previewList = activeList.slice(0, 6); // Just 6 for preview
            amenityGrid.innerHTML = previewList.map(a => `
                <div class="amenity-item"><i class="${a.icon}"></i> ${a.label}</div>
            `).join('');
        }

        // Populate Basics (Guests, Bedrooms, etc.)
        if (stay.basics) {
            document.getElementById('arGuests').innerText = `${stay.basics.guests} guest${stay.basics.guests > 1 ? 's' : ''}`;
            document.getElementById('arBedrooms').innerText = `${stay.basics.bedrooms} bedroom${stay.basics.bedrooms > 1 ? 's' : ''}`;
            document.getElementById('arBeds').innerText = `${stay.basics.beds} bed${stay.basics.beds > 1 ? 's' : ''}`;
            document.getElementById('arBaths').innerText = `${stay.basics.baths} bath${stay.basics.baths > 1 ? 's' : ''}`;
        }

        // Populate Highlights
        const highlightsCont = document.getElementById('arHighlightsContainer');
        if (highlightsCont) {
            highlightsCont.innerHTML = '';
            const highlights = stay.highlights || [];
            if (highlights.length > 0) {
                highlights.forEach(hKey => {
                    const h = highlightsMap[hKey];
                    if (h) {
                        highlightsCont.innerHTML += `
                        <div class="feature-row">
                            <div class="feature-icon"><i class="${h.icon}"></i></div>
                            <div class="feature-content">
                                <h3>${h.label}</h3>
                                <p>${h.desc}</p>
                            </div>
                        </div>
                    `;
                    }
                });
            } else {
                // Fallback for older listings: Show standard checking highlight
                highlightsCont.innerHTML = `
                <div class="feature-row">
                    <div class="feature-icon"><i class="fas fa-key"></i></div>
                    <div class="feature-content">
                        <h3>Great check-in experience</h3>
                        <p>Guests who stayed here recently loved the seamless start to their trip.</p>
                    </div>
                </div>
            `;
            }
        }

        // Update Amenities Preview (Top 10)
        const previewGrid = document.querySelector('.amenity-grid');
        if (previewGrid) {
            previewGrid.innerHTML = '';
            // Filter master list to get objects for active amenities
            const activeAmenities = AMENITIES_MASTER_LIST.filter(a => amenities.includes(a.key));

            activeAmenities.slice(0, 10).forEach(a => {
                previewGrid.innerHTML += `<div class="amenity-item"><i class="${a.icon}"></i> ${a.label}</div>`;
            });
        }

        // Booked status banner & reserve button state
        const isBooked = !!parseInt(response.data.is_booked);
        const bookedUntil = response.data.booked_until || null;

        // Remove any old booked banner
        const oldBookedBanner = document.getElementById('arBookedBanner');
        if (oldBookedBanner) oldBookedBanner.remove();

        const reserveBtn = document.getElementById('btnReserve');
        if (isBooked) {
            // Show banner
            const banner = document.createElement('div');
            banner.id = 'arBookedBanner';
            banner.className = 'booked-banner';
            const untilFormatted = bookedUntil
                ? new Date(bookedUntil).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
                : null;
            banner.innerHTML = `
                <i class="fas fa-lock"></i>
                <div>
                    <strong>This property is currently booked</strong>
                    ${untilFormatted ? `<span>Unavailable until ${untilFormatted} · ${getBookedRemainingText(bookedUntil)}</span>` : ''}
                </div>
            `;
            // Insert after the reserve button
            if (reserveBtn && reserveBtn.parentNode) {
                // insertAfter implementation
                reserveBtn.parentNode.insertBefore(banner, reserveBtn.nextSibling);
                // Add some margin adjust
                banner.style.marginTop = '15px';
            } else {
                const modalContent = document.getElementById('arPropertyModal')?.querySelector('.modal-content-wrapper');
                if (modalContent) {
                    modalContent.prepend(banner);
                }
            }

            // Disable reserve button
            if (reserveBtn) {
                reserveBtn.disabled = true;
                reserveBtn.innerText = 'Not available';
                reserveBtn.style.background = '#ccc';
                reserveBtn.style.cursor = 'not-allowed';
            }
        } else {
            // Restore reserve button
            if (reserveBtn) {
                reserveBtn.disabled = stay.isMine;
                reserveBtn.innerText = stay.isMine ? 'Your listing' : 'Check availability';
                reserveBtn.style.background = '';
                reserveBtn.style.cursor = stay.isMine ? 'not-allowed' : 'pointer';
            }
        }

        // Show Modal
        const modal = document.getElementById('arPropertyModal');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

    } catch (error) {
        hideLoading();
        showError('Could not load property details: ' + error.message);
    }
}

function closeArModal() {
    const modal = document.getElementById('arPropertyModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

/* --- New Interactions --- */

// function saveListing() { ... } // REMOVED redundant function

function shareListing() {
    navigator.clipboard.writeText(window.location.href);
    showToast('Link copied to clipboard');
}

// Translation Effect
document.querySelector('.translate-link').addEventListener('click', function () {
    const text = this.innerText;
    if (text.includes('Original')) {
        this.innerText = 'Translating...';
        setTimeout(() => {
            this.innerText = 'Show machine translation';
            document.getElementById('arDesc').innerText = "Welcome to your perfect getaway! Our cozy and stylish apartment blends modern comfort with family-friendly warmth. Featuring stunning views and a location close to all attractions. Enjoy peace and relaxation in our carefully designed space.";
        }, 1000);
    } else {
        this.innerText = 'Show original text';
        document.getElementById('arDesc').innerText = "Welcome to your perfect getaway! Our cozy and stylish apartment blends modern comfort with family-friendly warmth. Featuring stunning views and a location close to all attractions. Enjoy peace and relaxation in our carefully designed space.";
    }
});

// Show Full Description
document.querySelector('.show-more-link').addEventListener('click', function () {
    const desc = document.getElementById('arDesc');
    if (!desc.classList.contains('expanded')) {
        desc.innerText += " \n\nThe apartment includes a fully equipped kitchen and two spacious bedrooms with luxury linens. High-speed Wi-Fi and a smart TV with a Netflix subscription are available. The neighborhood is very quiet and safe.";
        desc.classList.add('expanded');
        this.style.display = 'none'; // Hide button after expand
    }
});

// Show All Photos
document.querySelector('.show-photos-btn').addEventListener('click', function () {
    showToast('Photo gallery will open (Preview)');
});

// Amenities Button - OPEN MODAL
document.querySelectorAll('.btn-outline').forEach(btn => {
    if (btn.innerText.includes('amenities')) {
        btn.onclick = function () {
            document.getElementById('arAmenitiesModal').style.display = 'flex';
        }
    }
    if (btn.innerText.includes('reviews')) {
        btn.onclick = function () {
            document.getElementById('arReviewsModal').style.display = 'flex';
        }
    }
});

// ========================================
// NEW BOOKING SYSTEM FUNCTIONS
// ========================================

// Guest Counter State
let guestCounts = {
    adults: 1,
    children: 0
};

// Toggle Guest Counter Dropdown
document.addEventListener('DOMContentLoaded', function () {
    const trigger = document.getElementById('guestsDropdownTrigger');
    const dropdown = document.getElementById('guestCounterDropdown');

    if (trigger && dropdown) {
        trigger.addEventListener('click', function (e) {
            e.stopPropagation();
            dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function (e) {
            if (!trigger.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.style.display = 'none';
            }
        });
    }
});

// Update Guest Count
function updateGuestCount(type, delta) {
    const currentCount = guestCounts[type];
    const newCount = currentCount + delta;

    // Validation
    if (type === 'adults' && newCount < 1) return; // Minimum 1 adult
    if (newCount < 0) return; // No negative numbers
    if (type === 'adults' && newCount > 16) return; // Maximum 16 adults
    if (type === 'children' && newCount > 15) return; // Maximum 15 children

    guestCounts[type] = newCount;

    // Update UI
    const countEl = document.getElementById(type + 'Count');
    if (countEl) countEl.innerText = newCount;
    updateGuestPreviewText();
    updateBookingCalculation();
}

// Update Guest Preview Text (English)
function updateGuestPreviewText() {
    const total = guestCounts.adults + guestCounts.children;
    let text = '';

    if (total === 1) {
        text = '1 guest';
    } else if (total > 1) {
        text = total + ' guests';
    } else {
        text = '0 guests';
    }

    document.getElementById('arGuestCountPreview').innerText = text;

    // Update search data
    bookingSearchData.guests = total;
}

// Initialize Date Pickers using Flatpickr
let checkInPicker, checkOutPicker;

document.addEventListener('DOMContentLoaded', function () {
    const checkInInput = document.getElementById('checkInInput');
    const checkOutInput = document.getElementById('checkOutInput');

    if (checkInInput && typeof flatpickr !== 'undefined') {
        checkInPicker = flatpickr(checkInInput, {
            dateFormat: "Y/m/d",
            minDate: "today",
            defaultDate: bookingSearchData.checkIn || null,
            onChange: function (selectedDates, dateStr) {
                if (selectedDates.length > 0) {
                    bookingSearchData.checkIn = dateStr;
                    const checkInEl = document.getElementById('arCheckIn');
                    checkInEl.innerText = dateStr;
                    checkInEl.style.opacity = '1';

                    // Update checkout minimum date
                    if (checkOutPicker) {
                        const nextDay = new Date(selectedDates[0]);
                        nextDay.setDate(nextDay.getDate() + 1);
                        checkOutPicker.set('minDate', nextDay);
                    }

                    updateBookingCalculation();
                }
            }
        });
    }

    if (checkOutInput && typeof flatpickr !== 'undefined') {
        checkOutPicker = flatpickr(checkOutInput, {
            dateFormat: "Y/m/d",
            minDate: "today",
            defaultDate: bookingSearchData.checkOut || null,
            onChange: function (selectedDates, dateStr) {
                if (selectedDates.length > 0) {
                    bookingSearchData.checkOut = dateStr;
                    const checkOutEl = document.getElementById('arCheckOut');
                    checkOutEl.innerText = dateStr;
                    checkOutEl.style.opacity = '1';
                    updateBookingCalculation();
                }
            }
        });
    }
});

// Calculate Number of Nights
function calculateNights(checkIn, checkOut) {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Update Booking Calculation
function updateBookingCalculation() {
    if (!bookingSearchData.checkIn || !bookingSearchData.checkOut) {
        // Just update UI with 1 night preview or 0
        const nights = 1;
        const pricePerNight = currentPropertyPrice || 0;
        updateBookingUI(nights, pricePerNight);
        return;
    }

    const nights = calculateNights(bookingSearchData.checkIn, bookingSearchData.checkOut);
    if (nights <= 0) return;

    const pricePerNight = currentPropertyPrice || 0;
    updateBookingUI(nights, pricePerNight);
}

// Update Booking UI with Calculations
function updateBookingUI(nights, pricePerNight) {
    // Robust parsing: remove anything that isn't a digit
    if (typeof pricePerNight === 'string') {
        pricePerNight = parseInt(pricePerNight.replace(/\D/g, '')) || 0;
    } else if (typeof pricePerNight === 'number') {
        // Ensure it's an integer
        pricePerNight = Math.floor(pricePerNight);
    }

    const subtotal = pricePerNight * nights;
    const total = subtotal;

    // Show price details section if dates are selected
    const priceSection = document.getElementById('priceDetailsSection');
    if (priceSection && nights > 0 && bookingSearchData.checkIn && bookingSearchData.checkOut) {
        priceSection.style.display = 'block';
    }

    // Update breakdown elements
    const calcLabelEl = document.getElementById('arCalcLabel');
    if (calcLabelEl) calcLabelEl.innerText = `${pricePerNight.toLocaleString()} DZD × ${nights} ${nights === 1 ? 'night' : 'nights'}`;

    const subtotalEl = document.getElementById('arCalcSubtotal');
    if (subtotalEl) subtotalEl.innerText = `${subtotal.toLocaleString()} DZD`;

    const totalEl = document.getElementById('arCalcTotal');
    if (totalEl) totalEl.innerText = `${total.toLocaleString()} DZD`;
}

async function initiateBooking() {
    if (!isLoggedIn) {
        closeArModal();
        openLoginModal('login');
        showToast('Login required to reserve');
        return;
    }

    // Get current booking data
    if (!bookingSearchData.checkIn || !bookingSearchData.checkOut) {
        showError('Please select check-in and check-out dates');
        return;
    }

    if (!currentDetailId) {
        showError('Missing property information');
        return;
    }

    // Find property to get its ID
    const property = mockStays.find(s => s.id == currentDetailId);
    if (!property || !property.fullData || !property.fullData.annonce_id) {
        showError('Property is not available for booking');
        return;
    }

    const guestsCount = (bookingSearchData.guestCounts.adults || 1) + (bookingSearchData.guestCounts.children || 0);

    const btn = document.getElementById('btnReserve');
    if (btn) {
        btn.innerText = 'Processing...';
        btn.disabled = true;
    }

    try {
        const response = await API.reservations.create({
            annonce_id: property.fullData.annonce_id,
            date_arrivee: bookingSearchData.checkIn.replace(/\//g, '-'),
            date_depart: bookingSearchData.checkOut.replace(/\//g, '-'),
            nombre_invites: guestsCount
        });

        if (response.success) {
            showSuccess('Reservation request sent successfully!');
            setTimeout(() => {
                closeArModal();
                handleMenuClick('Trips');
            }, 1500);
        }
    } catch (error) {
        showError(error.message || 'Failed to create reservation');
    } finally {
        if (btn) {
            btn.innerText = 'Check availability';
            btn.disabled = false;
        }
    }
}

async function loadTrips() {
    const list = document.getElementById('tripsList');
    if (!list) return;
    list.innerHTML = '<div style="text-align:center; padding: 40px;">Loading your trips...</div>';

    try {
        const response = await API.reservations.list('guest');
        if (response.success && response.data && response.data.length > 0) {
            list.innerHTML = response.data.map(trip => `
                <div style="border: 1px solid var(--border-color); border-radius: 12px; padding: 20px; display: flex; gap: 20px; background: var(--bg-color);">
                    <img src="${trip.logement_image || 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=600'}" style="width: 150px; height: 100px; object-fit: cover; border-radius: 8px;">
                    <div style="flex-grow: 1;">
                        <h3 style="margin: 0 0 10px 0;">${trip.logement_titre || 'Property'}</h3>
                        <p style="margin: 0 0 5px 0; color: #717171;">
                            <i class="far fa-calendar-alt"></i> ${trip.date_arrivee} to ${trip.date_depart}
                        </p>
                        <p style="margin: 0 0 10px 0; color: #717171;">
                            <i class="fas fa-users"></i> ${trip.nombre_invites} guest(s)
                        </p>
                        <span style="padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600; 
                            background: ${trip.statut === 'en_attente' ? '#fff3cd' : (trip.statut === 'confirmee' ? '#d4edda' : '#f8d7da')};
                            color: ${trip.statut === 'en_attente' ? '#856404' : (trip.statut === 'confirmee' ? '#155724' : '#721c24')};">
                            ${trip.statut.replace('_', ' ').toUpperCase()}
                        </span>
                    </div>
                    ${trip.statut === 'en_attente' ? `
                    <div style="display: flex; flex-direction: column; justify-content: flex-end;">
                        <button onclick="handleReservationAction(${trip.id}, 'annuler')" style="padding: 8px 16px; border-radius: 8px; border: 1px solid #ff5a5f; color: #ff5a5f; background: transparent; cursor: pointer;">Cancel Request</button>
                    </div>` : ''}
                </div>
            `).join('');
        } else {
            list.innerHTML = `
                <div style="text-align:center; padding: 40px;">
                    <i class="fas fa-suitcase" style="font-size: 48px; color: var(--border-color); margin-bottom: 20px;"></i>
                    <h3>No trips booked... yet!</h3>
                    <p style="color: #717171;">Time to dust off your bags and start planning your next adventure.</p>
                    <button onclick="handleMenuClick('Home')" class="save-btn" style="margin-top: 20px;">Start searching</button>
                </div>
            `;
        }
    } catch (error) {
        list.innerHTML = `<div style="text-align:center; color: #ff5a5f; padding: 40px;">Error loading trips: ${error.message}</div>`;
    }
}

async function loadHostReservations() {
    const list = document.getElementById('reservationsList');
    if (!list) return;
    list.innerHTML = '<div style="text-align:center; padding: 40px;">Loading requests...</div>';

    try {
        const response = await API.reservations.list('host');
        if (response.success && response.data && response.data.length > 0) {
            list.innerHTML = response.data.map(res => `
                <div style="border: 1px solid var(--border-color); border-radius: 12px; padding: 20px; display: flex; gap: 20px; background: var(--bg-color);">
                    <img src="${res.client_photo ? (res.client_photo.startsWith('http') ? res.client_photo : 'http://localhost/memoire/' + res.client_photo) : 'https://i.pravatar.cc/150?u=' + res.client_id}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 50%;">
                    <div style="flex-grow: 1;">
                        <h3 style="margin: 0 0 5px 0;">Request from ${res.client_nom || 'Guest'}</h3>
                        <p style="margin: 0 0 5px 0; font-weight: 600;">Property: ${res.logement_titre || 'Your listing'}</p>
                        <p style="margin: 0 0 5px 0; color: #717171;">
                            <i class="far fa-calendar-alt"></i> ${res.date_arrivee} to ${res.date_depart}
                        </p>
                        <p style="margin: 0 0 10px 0; color: #717171;">
                            <i class="fas fa-users"></i> ${res.nombre_invites} guest(s)
                        </p>
                        <span style="padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600; 
                            background: ${res.statut === 'en_attente' ? '#fff3cd' : (res.statut === 'confirmee' ? '#d4edda' : '#f8d7da')};
                            color: ${res.statut === 'en_attente' ? '#856404' : (res.statut === 'confirmee' ? '#155724' : '#721c24')};">
                            ${res.statut.replace('_', ' ').toUpperCase()}
                        </span>
                    </div>
                    ${res.statut === 'en_attente' ? `
                    <div style="display: flex; flex-direction: column; gap: 10px; justify-content: center;">
                        <button onclick="handleReservationAction(${res.id}, 'confirmer')" style="padding: 8px 16px; border-radius: 8px; border: none; color: white; background: #008a05; cursor: pointer; font-weight: 600;">Accept</button>
                        <button onclick="handleReservationAction(${res.id}, 'refuser')" style="padding: 8px 16px; border-radius: 8px; border: 1px solid #ff5a5f; color: #ff5a5f; background: transparent; cursor: pointer;">Reject</button>
                    </div>` : ''}
                </div>
            `).join('');
        } else {
            list.innerHTML = `
                <div style="text-align:center; padding: 40px;">
                    <i class="fas fa-clipboard-list" style="font-size: 48px; color: var(--border-color); margin-bottom: 20px;"></i>
                    <h3>No reservation requests</h3>
                    <p style="color: #717171;">When guests request to book your properties, they will appear here.</p>
                </div>
            `;
        }
    } catch (error) {
        list.innerHTML = `<div style="text-align:center; color: #ff5a5f; padding: 40px;">Error loading reservations: ${error.message}</div>`;
    }
}

async function handleReservationAction(id, action) {
    try {
        let response;
        if (action === 'annuler') {
            response = await API.reservations.cancel(id);
            if (response.success) {
                showSuccess('Reservation cancelled successfully');
                loadTrips(); // Refresh trips list
            }
        } else {
            // confirmer or refuser
            const statusMap = { 'confirmer': 'confirmee', 'refuser': 'annulee' };
            const status = statusMap[action];
            response = await API.reservations.updateStatus(id, status);
            if (response.success) {
                showSuccess(`Reservation ${status} successfully`);
                loadHostReservations(); // Refresh host list
            }
        }
    } catch (error) {
        showError(error.message || 'Action failed');
    }
}

// Dates/Guests interactions
document.querySelectorAll('.b-date-input, .b-guests').forEach(el => {
    el.addEventListener('click', () => {
        el.style.background = '#f7f7f7';
        setTimeout(() => el.style.background = 'transparent', 300);
    });
});

// Guest Favorite Link
document.querySelector('.guest-favorite-card').addEventListener('click', () => {
    showToast('This home is in the top 10%');
});

// Close when clicking outside content
document.getElementById('arPropertyModal').addEventListener('click', function (e) {
    if (e.target === this) closeArModal();
});
renderMessagesList();
