<!DOCTYPE html>
<html lang="en" dir="ltr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>WINSTAY | Premium Stays in Algeria</title>

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;600&family=Montserrat:wght@200;400;600;700&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">

    <link rel="stylesheet" href="css/style.css">
</head>

<body data-theme="dark">

    <div class="overlay" id="overlay" onclick="closeAllPopovers()"></div>

    <!-- LOGIN MODAL -->
    <div id="loginModal" class="auth-modal"
        style="display:none; position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); z-index:5000; text-align:center;">
        <div onclick="closeLoginModal()"
            style="position:absolute; top:15px; right:20px; cursor:pointer; opacity:0.6; font-size:18px;"><i
                class="fas fa-times"></i></div>

        <div class="logo"
            style="margin-bottom:20px; font-size:24px; font-weight:800; color:var(--pink-accent); letter-spacing:3px; text-transform:uppercase;">
            WINSTAY
        </div>
        <div style="margin-bottom:10px; color:rgba(224, 247, 250, 0.8);"><i class="fas fa-user-circle"
                style="font-size:40px;"></i></div>
        <h2 id="modalTitle"
            style="margin-bottom:5px; font-family:'Montserrat', sans-serif; font-size:20px; font-weight:800; text-transform:uppercase; letter-spacing:1px; color:#fff;">
            Welcome Back</h2>
        <p id="modalSubtext" style="color:var(--text-color); opacity:0.6; font-size:12px; margin-bottom:15px;">Sign in
            to continue to your account</p>

        <input type="text" id="loginName" class="auth-input" placeholder="Full Name"
            style="display:none; margin-bottom:10px;">
        <input type="email" id="loginEmail" class="auth-input" placeholder="Email Address" style="margin-bottom:10px;">
        <div style="position:relative; margin-bottom:10px;">
            <input type="password" id="loginPassword" class="auth-input" placeholder="Password">
            <span onclick="togglePasswordVisibility('loginPassword')"
                style="position:absolute; right:15px; top:12px; cursor:pointer; opacity:0.5;"><i
                    class="fas fa-eye"></i></span>
        </div>
        <input type="password" id="confirmPassword" class="auth-input" placeholder="Confirm Password"
            style="display:none; margin-bottom:15px;">

        <div id="forgotPassword" style="text-align:right; margin-bottom:15px;">
            <a href="javascript:void(0)" onclick="openForgotPassword()"
                style="color:var(--pink-accent); font-size:12px; text-decoration:none;">Forgot password?</a>
        </div>

        <button onclick="performLogin()" id="mainSubmitBtn" class="premium-btn"
            style="width:100%; margin-bottom:15px;">Log in</button>
        <div style="margin:15px 0; color:rgba(255,255,255,0.2); font-size:11px;">or</div>
        <button class="social-btn"
            style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(255,255,255,0.1); background:rgba(255,255,255,0.05); color:var(--text-color); margin-bottom:8px; display:flex; align-items:center; justify-content:center; gap:8px;">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="14"
                alt="Google Logo"> <span id="googleText" style="font-size:12px;">Continue with Google</span>
        </button>
        <button class="social-btn"
            style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(255,255,255,0.1); background:rgba(255,255,255,0.05); color:var(--text-color); display:flex; align-items:center; justify-content:center; gap:8px;">
            <i class="fab fa-facebook" style="color:#1877f2; font-size:14px;"></i> <span id="fbText"
                style="font-size:12px;">Continue with Facebook</span>
        </button>
        <p style="margin-top:25px; font-size:13px; color:rgba(255,255,255,0.6);">
            <span id="footerText">Don't have an account?</span>
            <span id="switchBtn" onclick="toggleAuthMode()"
                style="color:var(--pink-accent); cursor:pointer; font-weight:700;">Sign up</span>
        </p>
    </div>

    <!-- CONFIRMATION MODAL -->
    <div id="confirmModal" class="auth-modal"
        style="display:none; position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); padding:24px; width:95%; max-width:320px; z-index:5100; text-align:center;">
        <i class="fas fa-exclamation-triangle" style="font-size: 40px; color: #ff5a5f; margin-bottom: 15px;"></i>
        <h3 style="margin:0 0 10px; font-family:'Cormorant Garamond', serif; font-size:24px;">Delete this home?</h3>
        <p style="opacity:0.7; margin:0 0 25px; font-size:14px;">This action cannot be undone.</p>
        <div style="display:flex; gap:12px; justify-content:center;">
            <button onclick="closeConfirmModal()"
                style="flex:1; padding:12px; border-radius:12px; border:1px solid var(--border-color); background:transparent; color:var(--text-color); cursor:pointer;">Cancel</button>
            <button onclick="confirmDelete()"
                style="flex:1; padding:12px; border-radius:12px; border:none; background:#ff5a5f; color:white; cursor:pointer; font-weight:600;">Delete</button>
        </div>
    </div>

    <!-- AUTH MODAL (Recovery/Verification/Reset + Main Auth View) -->
    <div id="authModal" class="auth-modal"
        style="display:none; position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); z-index:5100; text-align:center;">
        <div onclick="closeAllPopovers()" style="position:absolute; top:15px; right:20px; cursor:pointer; opacity:0.6;">
            <i class="fas fa-times"></i>
        </div>

        <!-- Main Auth View (Alternative Signup/Login - Hidden by default but required by JS) -->
        <div id="auth-view-main" style="display:none;">
            <div class="logo"
                style="margin-bottom:20px; font-size:24px; font-weight:800; color:var(--pink-accent); letter-spacing:3px; text-transform:uppercase;">
                WINSTAY
            </div>
            <div style="margin-bottom:10px; color:rgba(224, 247, 250, 0.8);"><i class="fas fa-user-plus"
                    style="font-size:40px;"></i></div>
            <h2 id="authModalTitle"
                style="font-family:'Montserrat', sans-serif; font-size:20px; font-weight:800; text-transform:uppercase; letter-spacing:1px; color:#fff;">
                Create Account</h2>
            <p id="authModalSub" style="color:var(--text-color); opacity:0.6; font-size:12px; margin-bottom:15px;">Join
                us and find your perfect match</p>

            <input id="regName" class="auth-input" placeholder="Enter your Full Name"
                style="margin-bottom:10px; display:block;">
            <input id="regEmail" class="auth-input" placeholder="Enter your Email"
                style="margin-bottom:10px; display:block;">
            <input id="regPass" type="password" class="auth-input" placeholder="Password"
                style="margin-bottom:10px; display:block;">
            <input id="regConfirm" type="password" class="auth-input" placeholder="Confirm your password"
                style="margin-bottom:10px; display:block;">

            <button onclick="performAuthLogin()" id="authSubmitBtn" class="premium-btn"
                style="width:100%; margin-top:5px; padding:10px;">Create Account</button>
            <div style="margin:10px 0; color:rgba(255,255,255,0.2); font-size:10px;">or</div>
            <button
                style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(255,255,255,0.1); background:transparent; color:var(--text-color); display:flex; align-items:center; justify-content:center; gap:8px;">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="14"> <span
                    id="googleLabelSmall" style="font-size:12px;">Continue with Google</span>
            </button>

            <p style="margin-top:14px; font-size:13px; color:rgba(255,255,255,0.6);">Already Have an Account? <span
                    onclick="toggleAuthModeAuth()" id="authSwitchBtn"
                    style="color:var(--pink-accent); cursor:pointer; font-weight:700;">sign in</span></p>
        </div>

        <!-- Recovery View -->
        <div id="auth-view-recovery">
            <div style="margin-bottom:15px;"><i class="fas fa-lock"
                    style="font-size:50px; color: var(--pink-accent);"></i></div>
            <h2
                style="font-family:'Montserrat', sans-serif; font-size:24px; font-weight:800; text-transform:uppercase; letter-spacing:1.5px; margin-bottom:10px; color:#fff;">
                Recover Password</h2>
            <p style="color:var(--text-color); opacity:0.7; font-size:13px; margin-bottom:20px;">Enter your email
                address, we will send you a link to reset your password</p>
            <input id="recoveryEmail" class="auth-input" placeholder="Enter your email"
                style="width:100%; margin-bottom:20px; display:block;">
            <button onclick="showAuthView('verification')" class="premium-btn" style="width:100%;">Send Reset
                link</button>
            <p style="margin-top:20px; font-size:13px;">Remember your password? <span onclick="handleAuthBack()"
                    style="color:var(--pink-accent); cursor:pointer; font-weight:700">Log In</span></p>
        </div>

        <!-- Verification View -->
        <div id="auth-view-verification" style="display:none;">
            <div style="margin-bottom:15px;"><i class="fas fa-envelope-open-text"
                    style="font-size:40px; color: var(--pink-accent);"></i></div>
            <h2
                style="font-family:'Montserrat', sans-serif; font-size:24px; font-weight:800; text-transform:uppercase; letter-spacing:1.5px; margin-bottom:10px; color:#fff;">
                Verification</h2>
            <p style="color:var(--text-color); opacity:0.6; font-size:13px; margin-bottom:15px;">Enter verification
                code<br><small>We've sent a 6-digit code to your email</small></p>
            <div style="display:flex; justify-content:center; gap:8px; margin-bottom:25px;">
                <input class="auth-input otp-box" maxlength="1"
                    style="width:40px; height:40px; text-align:center; padding:0 !important; border-radius:8px !important;">
                <input class="auth-input otp-box" maxlength="1"
                    style="width:40px; height:40px; text-align:center; padding:0 !important; border-radius:8px !important;">
                <input class="auth-input otp-box" maxlength="1"
                    style="width:40px; height:40px; text-align:center; padding:0 !important; border-radius:8px !important;">
                <input class="auth-input otp-box" maxlength="1"
                    style="width:40px; height:40px; text-align:center; padding:0 !important; border-radius:8px !important;">
                <input class="auth-input otp-box" maxlength="1"
                    style="width:40px; height:40px; text-align:center; padding:0 !important; border-radius:8px !important;">
                <input class="auth-input otp-box" maxlength="1"
                    style="width:40px; height:40px; text-align:center; padding:0 !important; border-radius:8px !important;">
            </div>
            <button onclick="showAuthView('reset')" class="premium-btn" style="width:100%;">Verify Code</button>
            <p style="margin-top:20px; font-size:13px; color:rgba(255,255,255,0.6);">Didn't receive the code? <span
                    style="color:var(--pink-accent); cursor:pointer; font-weight:bold;">Resend Code</span></p>
            <p style="margin-top:12px; font-size:12px; color:rgba(255,255,255,0.5);">Code expires in <span
                    style="color:var(--pink-accent);">05:00</span></p>
        </div>

        <div id="auth-view-reset" style="display:none;">
            <h2
                style="font-family:'Montserrat', sans-serif; font-size:24px; font-weight:800; text-transform:uppercase; letter-spacing:1.5px; margin-bottom:10px; color:#fff;">
                Update Password</h2>
            <p style="color:var(--text-color); opacity:0.7; font-size:13px; margin-bottom:20px;">Set New
                Password<br><small>Please create a new password for your account</small></p>
            <input type="password" id="newPass" class="auth-input" placeholder="Enter your Password"
                style="width:100%; margin-bottom:15px; display:block;">
            <input type="password" id="newPassConfirm" class="auth-input" placeholder="Confirm your Password"
                style="width:100%; margin-bottom:15px; display:block;">
            <div style="text-align:left; font-size:12px; color:rgba(255,255,255,0.6); margin:15px 0;">
                <p><i class="fas fa-check-circle" style="color:var(--pink-accent)"></i> At least 8 characters</p>
                <p><i class="fas fa-check-circle" style="color:var(--pink-accent)"></i> At least one special character
                </p>
            </div>
            <button onclick="handleAuthBack()" class="premium-btn" style="width:100%;">Update Password</button>
        </div>
    </div>

    <div class="toast" id="toast">
        <i class="fas fa-check-circle"></i>
        <span id="toastMsg">Changes saved successfully</span>
    </div>

    <nav class="navbar" id="nav">
        <div class="logo" onclick="handleMenuClick('Home')">WINSTAY</div>
        <div style="display:flex; gap:20px; align-items:center">
            <span onclick="toggleTheme()" style="cursor:pointer; font-size: 1.2rem; opacity: 0.8;"><i
                    class="fas fa-adjust"></i></span>
            <div class="user-menu-container">
                <div class="user-trigger" onclick="toggleProfileMenu(event)">
                    <i class="fas fa-bars"></i>
                    <i class="fas fa-user-circle" id="userIcon"
                        style="font-size: 28px; color: var(--text-color); opacity: 0.7;"></i>
                    <div id="userBadge"
                        style="display:none; position:absolute; top:0; right:0; width:10px; height:10px; background:var(--primary-color); border-radius:50%;">
                    </div>
                </div>
                <div class="profile-dropdown" id="profileDropdown">
                    <div class="dropdown-item" onclick="handleMenuClick('Home')"><i class="fas fa-home"></i> <b>Home</b>
                    </div>
                    <div class="dropdown-item" onclick="handleMenuClick('Listings')"><i class="fas fa-list-ul"></i> My
                        Listings</div>
                    <div class="dropdown-item" onclick="handleMenuClick('Profile')"><i class="fas fa-user-edit"></i>
                        Profile Settings</div>
                    <div class="dropdown-item" onclick="handleMenuClick('Favorites')"><i class="fas fa-heart"></i>
                        Favorites</div>
                    <div class="dropdown-item" onclick="handleMenuClick('Help')"><i class="fas fa-question-circle"></i>
                        Help Center</div>
                    <div class="dropdown-item logout" onclick="handleMenuClick('Logout')"><i
                            class="fas fa-power-off"></i> Logout</div>
                </div>
            </div>
        </div>
    </nav>

    <!-- Home View Sections -->
    <div id="homeView">
        <section class="hero" id="heroSection">
            <div style="text-align: center; margin-bottom: 20px;" data-aos="fade-down">
                <h2 id="heroTitle"
                    style="font-family: 'Cormorant Garamond'; font-size: 3rem; margin: 0; font-weight: 600;">Explore
                    Dzayer</h2>
                <p id="heroSub" style="opacity: 0.6; letter-spacing: 1px; font-weight: 200;">Discover luxury stays
                    across 58 wilayas</p>
            </div>
        </section>

        <div class="search-wrapper" id="searchWrapper">
            <div class="search-container" id="searchBar" data-aos="zoom-in" data-aos-delay="200">
                <div class="search-section" id="section-dest" onclick="setActive('dest', event)">
                    <label>Where</label>
                    <input type="text" id="destInput" placeholder="Explore destinations" readonly>
                    <div class="popover" id="pop-dest">
                        <input type="text" class="wilaya-search" id="popoverSearchInput" placeholder="Search wilaya..."
                            onclick="event.stopPropagation()" onkeyup="filterWilayas()">
                        <div class="wilaya-list" id="wilayaList"></div>
                    </div>
                </div>
                <div class="divider"></div>
                <div class="search-section" id="section-dates" onclick="setActive('dates', event)">
                    <label>When</label>
                    <input type="text" id="dateInput" placeholder="Add dates" readonly>
                    <div class="popover" id="pop-dates" style="min-width: 320px;">
                        <input type="text" id="agendaInput" style="display:none">
                    </div>
                </div>
                <div class="divider"></div>
                <div class="search-section" id="section-guests" onclick="setActive('guests', event)">
                    <label>Who</label>
                    <input type="text" id="guestInput" placeholder="Add guests" readonly>
                    <div class="popover" id="pop-guests" style="right:0; left:auto; min-width: 320px;">
                        <div class="guest-row"
                            style="display:flex; justify-content:space-between; align-items:center; padding:15px 0; border-bottom:1px solid var(--border-color)">
                            <div><b>Adults</b><br><small style="opacity:0.6">Ages 13+</small></div>
                            <div style="display:flex; align-items:center; gap:15px">
                                <button class="btn-round" onclick="updateGuest('adults', -1, event)"
                                    style="width:32px; height:32px; border-radius:50%; border:1px solid var(--border-color); background:none; color:var(--text-color); cursor:pointer">-</button>
                                <span id="cnt-adults">0</span>
                                <button class="btn-round" onclick="updateGuest('adults', 1, event)"
                                    style="width:32px; height:32px; border-radius:50%; border:1px solid var(--border-color); background:none; color:var(--text-color); cursor:pointer">+</button>
                            </div>
                        </div>
                        <div class="guest-row"
                            style="display:flex; justify-content:space-between; align-items:center; padding:15px 0">
                            <div><b>Children</b><br><small style="opacity:0.6">Ages 2–12</small></div>
                            <div style="display:flex; align-items:center; gap:15px">
                                <button class="btn-round" onclick="updateGuest('children', -1, event)"
                                    style="width:32px; height:32px; border-radius:50%; border:1px solid var(--border-color); background:none; color:var(--text-color); cursor:pointer">-</button>
                                <span id="cnt-children">0</span>
                                <button class="btn-round" onclick="updateGuest('children', 1, event)"
                                    style="width:32px; height:32px; border-radius:50%; border:1px solid var(--border-color); background:none; color:var(--text-color); cursor:pointer">+</button>
                            </div>
                        </div>
                    </div>
                </div>
                <button class="search-btn" onclick="handleSearch()"><i class="fas fa-search"></i></button>
            </div>
        </div>

        <div id="emptyState">
            <i class="far fa-heart"
                style="font-size: 4rem; color: var(--primary-color); opacity: 0.3; margin-bottom: 20px; display: block;"></i>
            <h2>No Favorites Yet</h2>
            <p>Tap the heart on any property to save it here.</p>
            <button class="save-btn" onclick="handleMenuClick('Home')" style="margin-top:20px">Explore Stays</button>
        </div>

        <main>
            <div class="grid" id="mainGrid"></div>
        </main>
    </div>

    <!-- ================= MESSAGES VIEW ================= -->
    <div id="messagesView">
        <div class="messages-container"
            style="display: flex; height: calc(100vh - 80px); background: var(--menu-bg); color: inherit; border-top: 1px solid var(--border-color);">

            <div
                style="width: 350px; border-right: 1px solid var(--border-color); display: flex; flex-direction: column;">
                <div style="padding: 20px; border-bottom: 1px solid var(--border-color);">
                    <h2 style="margin: 0; font-size: 24px;">Messages</h2>
                    <div
                        style="margin-top: 15px; background: #ede7e7; border-radius: 10px; padding: 8px 15px; display: flex; align-items: center; gap: 10px;">
                        <i class="fas fa-search" style="color: #888;"></i>
                        <input type="text" placeholder="Search messages"
                            style="border: none; background: transparent; outline: none; width: 100%;">
                    </div>
                </div>

                <div style="overflow-y: auto; flex-grow: 1;" id="messagesList">
                    <!-- Messages injected via JS (list) -->
                </div>
            </div>

            <div style="flex-grow: 1; display: flex; flex-direction: column; background: #f7f9fb;">
                <div
                    style="padding: 15px 25px; background: var(--menu-bg); border-bottom: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between;">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <img id="activeChatAvatar" src="https://i.pravatar.cc/150?u=host"
                            style="width: 40px; height: 40px; border-radius: 50%;">
                        <div>
                            <h4 id="activeChatName" style="margin: 0;">Select a chat</h4>
                            <span id="activeChatStatus"
                                style="font-size: 12px; color: var(--primary-color);">Offline</span>
                        </div>
                    </div>
                    <div style="display: flex; gap: 20px; color: #888; cursor: pointer;">
                        <i class="fas fa-phone"></i>
                        <i class="fas fa-video"></i>
                        <i class="fas fa-info-circle"></i>
                    </div>
                </div>

                <div id="chatBox"
                    style="flex-grow: 1; padding: 25px; overflow-y: auto; display: flex; flex-direction: column; gap: 15px;">
                    <!-- Chat messages go here -->
                </div>

                <div
                    style="padding: 20px; background: var(--menu-bg); border-top: 1px solid var(--border-color); display: flex; align-items: center; gap: 15px;">
                    <i class="far fa-smile" style="font-size: 22px; color: #888; cursor: pointer;"></i>
                    <i class="fas fa-paperclip" style="font-size: 20px; color: #888; cursor: pointer;"></i>
                    <input type="text" id="msgInput" placeholder="Type a message..."
                        style="flex-grow: 1; padding: 12px 20px; border-radius: 25px; border: 1px solid #eee; background: #f9f9f9; outline: none;">
                    <div id="sendBtn"
                        style="width: 45px; height: 45px; border-radius: 50%; background: var(--primary-color); color: white; display: flex; align-items: center; justify-content: center; cursor: pointer;">
                        <i class="fas fa-paper-plane"></i>
                    </div>
                </div>
            </div>
        </div>



    </div>

    <!-- ================= MY TRIPS VIEW ================= -->
    <div id="tripsView" style="display: none; padding: 40px; max-width: 1200px; margin: 0 auto;">
        <h1 style="font-family: 'Cormorant Garamond', serif; font-size: 3rem; margin-bottom: 30px;">My Trips</h1>
        <div id="tripsList" style="display: grid; gap: 20px;">
            <!-- Trips injected via JS -->
        </div>
    </div>

    <!-- ================= HOST RESERVATIONS VIEW ================= -->
    <div id="reservationsView" style="display: none; padding: 40px; max-width: 1200px; margin: 0 auto;">
        <h1 style="font-family: 'Cormorant Garamond', serif; font-size: 3rem; margin-bottom: 30px;">Reservations (Host)</h1>
        <div id="reservationsList" style="display: grid; gap: 20px;">
            <!-- Reservations injected via JS -->
        </div>
    </div>

    <!-- ================= MY PROFILE VIEW ================= -->
    <div id="profileView">
        <div class="profile-layout">

            <!-- SIDEBAR -->
            <div class="profile-sidebar">
                <div class="profile-avatar" id="sidebarAvatar" onclick="triggerProfileUpload()">J</div>
                <input type="file" id="profilePicUpload" accept="image/*" style="display:none"
                    onchange="handleProfilePic(this)">
                <h2 id="sidebarName">John Doe</h2>
                <p style="opacity:0.6">Guest</p>

                <div class="sidebar-stats">
                    <div class="stat-row"><i class="fas fa-check-circle"></i> Identity verified</div>
                    <div class="stat-row"><i class="fas fa-shield-alt"></i> Secure account</div>
                    <div class="stat-row" id="sidebarJoined"><i class="fas fa-calendar-alt"></i> Joined in 2024</div>
                </div>
            </div>

            <!-- CONTENT -->
            <div class="profile-content">

                <!-- MAIN -->
                <div id="profileMain">
                    <h1>About you</h1>
                    <p style="opacity:0.7">Manage your personal information and hosting settings.</p>

                    <div class="profile-section">
                        <h3>Account settings</h3>

                        <div class="info-card" onclick="openProfileSub('personal')">
                            <div class="info-text">
                                <b>Personal info</b>
                                <span>Your name and contact details</span>
                            </div>
                            <i class="fas fa-chevron-right"></i>
                        </div>

                        <div class="info-card" onclick="openProfileSub('security')">
                            <div class="info-text">
                                <b>Login & security</b>
                                <span>Password and account safety</span>
                            </div>
                            <i class="fas fa-chevron-right"></i>
                        </div>

                        <div class="info-card" onclick="openProfileSub('all-homes')">
                            <div class="info-text">
                                <b>All the home</b>
                                <span>Manage your listed properties</span>
                            </div>
                            <i class="fas fa-chevron-right"></i>
                        </div>

                        <div class="info-card" onclick="openProfileSub('payments')">
                            <div class="info-text">
                                <b>Payments</b>
                                <span>Manage your payouts</span>
                            </div>
                            <i class="fas fa-chevron-right"></i>
                        </div>
                    </div>
                </div>

                <!-- PERSONAL INFO -->
                <div id="view-personal" class="sub-view">
                    <div class="back-link" onclick="closeProfileSub()">← Back</div>
                    <h1>Personal Info</h1>

                    <div class="settings-input-group">
                        <label>Full name</label>
                        <input type="text" id="inputName" value="John Doe">
                    </div>

                    <div class="settings-input-group">
                        <label>Email</label>
                        <input type="email" id="inputEmail" value="john@mail.com">
                    </div>

                    <button class="save-btn" onclick="savePersonalInfo()">Save changes</button>
                </div>

                <!-- SECURITY -->
                <div id="view-security" class="sub-view">
                    <div class="back-link" onclick="closeProfileSub()">← Back</div>
                    <h1>Login & Security</h1>

                    <div class="settings-input-group">
                        <label>Current password</label>
                        <input type="password" id="inputCurrentPass">
                    </div>

                    <div class="settings-input-group">
                        <label>New password</label>
                        <input type="password" id="inputNewPass">
                    </div>

                    <button class="save-btn" onclick="saveSecurity()">Update password</button>
                </div>

                <!-- ADD YOUR HOME (Airbnb Style Multi-Step Overhaul) -->
                <div id="view-host" class="sub-view">
                    <div class="step-progress-container" id="hostProgressContainer">
                        <div class="step-progress-bar" id="hostProgressBar"></div>
                    </div>

                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:40px;">
                        <button class="close-btn-simple" onclick="openProfileSub('all-homes')">✕</button>
                        <span
                            style="font-size:12px; font-weight:700; letter-spacing:1px; color:var(--primary-color)">STEP-BY-STEP
                            HOSTING</span>
                    </div>

                    <!-- STEP 1: Category Selection -->
                    <div class="host-step active" id="hostStep1">
                        <div class="host-step-header">
                            <h1>What type of place is this?</h1>
                            <p>Choose the category that best describes your home.</p>
                        </div>
                        <div class="selection-grid">
                            <div class="selection-card" onclick="selectHostCategory(this, 'House')">
                                <i class="fas fa-home"></i>
                                <span>House</span>
                            </div>
                            <div class="selection-card" onclick="selectHostCategory(this, 'Apartment')">
                                <i class="fas fa-building"></i>
                                <span>Apartment</span>
                            </div>
                            <div class="selection-card" onclick="selectHostCategory(this, 'Guesthouse')">
                                <i class="fas fa-hotel"></i>
                                <span>Guesthouse</span>
                            </div>
                            <div class="selection-card" onclick="selectHostCategory(this, 'Hotel')">
                                <i class="fas fa-bed"></i>
                                <span>Hotel</span>
                            </div>
                            <div class="selection-card" onclick="selectHostCategory(this, 'Cabin')">
                                <i class="fas fa-mountain"></i>
                                <span>Cabin</span>
                            </div>
                            <div class="selection-card" onclick="selectHostCategory(this, 'Villa')">
                                <i class="fas fa-swimming-pool"></i>
                                <span>Villa</span>
                            </div>
                        </div>
                    </div>

                    <!-- STEP 2: Location -->
                    <div class="host-step" id="hostStep2">
                        <div class="host-step-header">
                            <h1>Where's your place located?</h1>
                            <p>Your address is only shared with guests after they've booked.</p>
                        </div>
                        <div class="host-section">
                            <div class="settings-input-group" style="position:relative; margin-bottom: 0;">
                                <i class="fas fa-map-marker-alt"
                                    style="position:absolute; left:18px; top:16px; color:var(--primary-color); z-index: 10;"></i>
                                <input type="text" id="hostWilaya" placeholder="Search Wilaya (e.g. Oran)"
                                    onkeyup="filterHostWilayas()" onclick="toggleHostWilayaList(event)"
                                    autocomplete="off" style="padding-left: 45px; height: 50px; font-size: 15px;">
                                <div class="popover" id="hostWilayaListPopover"
                                    style="width: 100%; top: calc(100% + 5px); box-sizing: border-box; min-width: auto; max-height: 200px; display: none;">
                                    <div class="wilaya-list" id="hostWilayaList"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- STEP 3: Basics -->
                    <div class="host-step" id="hostStep3">
                        <div class="host-step-header">
                            <h1>Share some basics about your place</h1>
                            <p>You'll add more details later, like bed types.</p>
                        </div>
                        <div class="host-section">
                            <div class="host-counter-row">
                                <h4>Guests</h4>
                                <div class="premium-counter">
                                    <button class="premium-counter-btn"
                                        onclick="updateHostCounter('guests', -1)">-</button>
                                    <span id="host-guests-val">4</span>
                                    <button class="premium-counter-btn"
                                        onclick="updateHostCounter('guests', 1)">+</button>
                                </div>
                            </div>
                            <div class="host-counter-row">
                                <h4>Bedrooms</h4>
                                <div class="premium-counter">
                                    <button class="premium-counter-btn"
                                        onclick="updateHostCounter('bedrooms', -1)">-</button>
                                    <span id="host-bedrooms-val">2</span>
                                    <button class="premium-counter-btn"
                                        onclick="updateHostCounter('bedrooms', 1)">+</button>
                                </div>
                            </div>
                            <div class="host-counter-row">
                                <h4>Beds</h4>
                                <div class="premium-counter">
                                    <button class="premium-counter-btn"
                                        onclick="updateHostCounter('beds', -1)">-</button>
                                    <span id="host-beds-val">2</span>
                                    <button class="premium-counter-btn"
                                        onclick="updateHostCounter('beds', 1)">+</button>
                                </div>
                            </div>
                            <div class="host-counter-row" style="border-bottom:none">
                                <h4>Bathrooms</h4>
                                <div class="premium-counter">
                                    <button class="premium-counter-btn"
                                        onclick="updateHostCounter('baths', -1)">-</button>
                                    <span id="host-baths-val">1</span>
                                    <button class="premium-counter-btn"
                                        onclick="updateHostCounter('baths', 1)">+</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- STEP 4: Amenities -->
                    <div class="host-step" id="hostStep4">
                        <div class="host-step-header">
                            <h1>Tell guests what your place has to offer</h1>
                            <p>You can add more amenities after you publish your listing.</p>
                        </div>
                        <div class="selection-grid" style="display:flex; flex-wrap:wrap; gap:12px;">
                            <!-- Top 25 Essential Amenities -->
                            <div class="selection-card" onclick="toggleAmenity(this, 'wifi')"><i
                                    class="fas fa-wifi"></i><span>Wifi</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'kitchen')"><i
                                    class="fas fa-utensils"></i><span>Kitchen</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'ac')"><i
                                    class="fas fa-snowflake"></i><span>Air conditioning</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'parking')"><i
                                    class="fas fa-car"></i><span>Free parking</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'workspace')"><i
                                    class="fas fa-laptop"></i><span>Workspace</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'tv')"><i
                                    class="fas fa-tv"></i><span>TV / Netflix</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'washer')"><i
                                    class="fas fa-soap"></i><span>Washer</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'dryer')"><i
                                    class="fas fa-tshirt"></i><span>Dryer</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'iron')"><i
                                    class="fas fa-hand-holding-heart"></i><span>Iron</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'hair-dryer')"><i
                                    class="fas fa-wind"></i><span>Hair dryer</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'shampoo')"><i
                                    class="fas fa-pump-soap"></i><span>Shampoo</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'hangers')"><i
                                    class="fas fa-tshirt"></i><span>Hangers</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'heating')"><i
                                    class="fas fa-fire-alt"></i><span>Heating</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'smoke-alarm')"><i
                                    class="fas fa-bell"></i><span>Smoke alarm</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'co-alarm')"><i
                                    class="fas fa-biohazard"></i><span>CO alarm</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'self-checkin')"><i
                                    class="fas fa-key"></i><span>Self check-in</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'refrigerator')"><i
                                    class="fas fa-temperature-low"></i><span>Refrigerator</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'microwave')"><i
                                    class="fas fa-bolt"></i><span>Microwave</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'stove')"><i
                                    class="fas fa-fire-burner"></i><span>Stove</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'coffee')"><i
                                    class="fas fa-coffee"></i><span>Coffee maker</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'dishes')"><i
                                    class="fas fa-glass-martini"></i><span>Dishes</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'garden')"><i
                                    class="fas fa-tree"></i><span>Garden</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'patio')"><i
                                    class="fas fa-columns"></i><span>Patio / Balcony</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'linens')"><i
                                    class="fas fa-bed"></i><span>Bed linens</span></div>
                            <div class="selection-card" onclick="toggleAmenity(this, 'pillows')"><i
                                    class="fas fa-couch"></i><span>Extra pillows</span></div>
                        </div>
                    </div>

                     <!-- STEP 5: Highlights (NEW from image 2) -->
                    <div class="host-step" id="hostStep5">
                        <div class="host-step-header">
                            <h1>Next, let's describe your place</h1>
                            <p>Choose two main features that best represent your property.</p>
                        </div>
                        <div class="selection-grid"
                            style="display:flex; flex-wrap:wrap; gap:12px; justify-content:center;">
                            <div class="selection-card" onclick="toggleHighlight(this, 'quiet')">
                                <i class="fas fa-volume-mute"></i><span>Quiet</span>
                            </div>
                            <div class="selection-card" onclick="toggleHighlight(this, 'family')">
                                <i class="fas fa-baby"></i><span>Family-friendly</span>
                            </div>
                            <div class="selection-card" onclick="toggleHighlight(this, 'distinctive')">
                                <i class="fas fa-lighthouse"></i><span>Distinctive</span>
                            </div>
                            <div class="selection-card" onclick="toggleHighlight(this, 'elegant')">
                                <i class="fas fa-couch"></i><span>Elegant</span>
                            </div>
                            <div class="selection-card" onclick="toggleHighlight(this, 'spacious')">
                                <i class="fas fa-arrows-alt-h"></i><span>Spacious</span>
                            </div>
                            <div class="selection-card" onclick="toggleHighlight(this, 'central')">
                                <i class="fas fa-map-marker-alt"></i><span>Central</span>
                            </div>
                        </div>
                    </div>

                    <!-- STEP 6: Photos -->
                    <div class="host-step" id="hostStep6">
                        <div class="host-step-header">
                            <h1>Add some photos of your place</h1>
                            <p>You'll need at least 1 photo to get started.</p>
                        </div>
                        <div class="host-section">
                            <div class="photo-upload-area" onclick="document.getElementById('hostPhotoInput').click()"
                                style="background:rgba(255,255,255,0.02); border:1px dashed var(--border-color); border-radius: 16px; height:220px; display:flex; flex-direction:column; justify-content:center; align-items:center; cursor:pointer;">
                                <i class="fas fa-images"
                                    style="font-size: 48px; margin-bottom: 20px; color: var(--primary-color);"></i>
                                <span style="font-weight:600; font-size:16px; text-decoration:underline;">Upload from
                                    your device</span>
                            </div>
                            <input type="file" id="hostPhotoInput" multiple accept="image/*" style="display: none;"
                                onchange="handlePhotoUpload(this)">
                            <div id="photoPreviews"
                                style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 16px; margin-top: 24px;">
                            </div>
                        </div>
                    </div>

                    <!-- STEP 7: Description -->
                    <div class="host-step" id="hostStep7">
                        <div class="host-step-header">
                            <h1>Now, let's describe your place</h1>
                            <p>Keep it short and sweet. You can always edit it later.</p>
                        </div>
                        <div class="host-section">
                            <textarea id="hostDesc"
                                placeholder="Create a description that shares what makes your place special."
                                style="width:100%; padding:24px; border-radius:16px; border:1px solid var(--border-color); background:rgba(255,255,255,0.03); color:var(--text-color); min-height:180px; resize:vertical; font-family:inherit; font-size: 16px; line-height: 1.6; outline:none; box-sizing: border-box;"></textarea>
                        </div>
                    </div>

                    <!-- STEP 8: Price -->
                    <div class="host-step" id="hostStep8">
                        <div class="host-step-header">
                            <h1>Finally, set your price</h1>
                            <p>You can change it at any time.</p>
                        </div>
                        <div class="host-section" style="text-align: center;">
                            <div
                                style="display:inline-flex; align-items:center; background:rgba(255,255,255,0.03); padding:40px; border:1px solid var(--border-color); border-radius:24px; width: 100%; justify-content: center;">
                                <span
                                    style="font-size:48px; font-weight:700; margin-right:15px; opacity: 0.8;">DZD</span>
                                <input type="number" id="hostPrice" placeholder="15000"
                                    style="font-size:64px; font-weight:700; width:300px; border:none; background:transparent; color:var(--text-color); outline:none; text-align:left;">
                            </div>
                            <p style="margin-top: 20px; opacity: 0.6;">Guest price (including taxes and fees) is usually
                                14% higher.</p>
                        </div>
                    </div>

                    <!-- Fixed Footer Navigation -->
                    <div class="host-footer">
                        <button class="btn-back" id="hostBackBtn" onclick="navigateHostStep(-1)"
                            style="visibility: hidden;">Back</button>
                        <button class="save-btn" id="hostNextBtn" onclick="navigateHostStep(1)"
                            style="padding: 14px 40px; border-radius: 12px; font-size: 16px;">Next</button>
                    </div>
                </div>

                <!-- ALL HOMES VIEW -->
                <div id="view-all-homes" class="sub-view">
                    <div class="back-link" onclick="closeProfileSub()">← Back</div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 30px">
                        <div>
                            <h1 style="font-size: 32px;">My Listings</h1>
                            <p style="opacity:0.7;">Create and manage your listed properties with ease.</p>
                        </div>
                        <button class="save-btn" style="padding: 12px 24px; font-size:14px; border-radius: 8px;"
                            onclick="initAddHome()">+ Create New Listing</button>
                    </div>

                    <div id="my-homes-list">
                        <!-- Dynamic List will appear here -->
                    </div>
                </div>

                <!-- PAYMENTS -->
                <div id="view-payments" class="sub-view">
                    <div class="back-link" onclick="closeProfileSub()">← Back</div>
                    <h1>Payments</h1>

                    <div class="info-card">
                        <div class="info-text">
                            <b>Dhahabia Card</b>
                            <span>**** **** **** 1234</span>
                        </div>
                        <span style="color:var(--primary-color)">Active</span>
                    </div>

                    <button class="save-btn" onclick="showToast('Payment method updated!')" style="margin-top:20px">Add
                        payment method</button>
                </div>

            </div>
        </div>
    </div>


    <footer>
        <div class="footer-grid">
            <div class="footer-col">
                <h4>Support</h4>
                <ul>
                    <li><a href="#">Help Center</a></li>

                    <li><a href="#">Anti-discrimination</a></li>
                    <li><a href="#">Disability support</a></li>
                    <li><a href="#">Cancellation options</a></li>
                    <li><a href="#">Report neighborhood concern</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Hosting</h4>
                <ul>
                    <li><a href="#">List your home</a></li>
                    <li><a href="#">AirCover for Hosts</a></li>
                    <li><a href="#">Hosting resources</a></li>
                    <li><a href="#">Community forum</a></li>
                    <li><a href="#">Hosting responsibly</a></li>
                    <li><a href="#">Algeria hosting laws</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>WINSTAY</h4>
                <ul>
                    <li><a href="#">Newsroom</a></li>
                    <li><a href="#">New features</a></li>
                    <li><a href="#">Careers</a></li>
                    <li><a href="#">Investors</a></li>
                    <li><a href="#">Gift cards</a></li>
                    <li><a href="#">WINSTAY.org emergency stays</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <div>
                <span>© 2024 WINSTAY, Inc.</span>
                <ul class="footer-links" style="display: inline-flex; margin-left: 20px;">
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Terms</a></li>
                    <li><a href="#">Sitemap</a></li>
                </ul>
            </div>
            <div class="footer-social">
                <a href="#"><i class="fab fa-facebook-f"></i></a>
                <a href="#"><i class="fab fa-twitter"></i></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
            </div>
        </div>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/flatpickr"></script>
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>

    <!-- ========================================== -->
    <!-- NEW: PROPERTY DETAILS MODAL (ARABIC)       -->
    <!-- ========================================== -->


    <div class="property-modal" id="arPropertyModal" style="display: none;">
        <div class="modal-content-wrapper">

            <!-- Top Actions -->
            <div class="modal-top-bar">
                <button class="close-btn-simple" onclick="closeArModal()">✕</button>
                <div class="modal-actions">
                    <div class="action-link" onclick="shareListing()"><i class="fas fa-share-square"></i> Share</div>
                    <div class="action-link" onclick="toggleLikeDetails()"><i id="detailsHeart"
                            class="far fa-heart"></i> Save</div>
                </div>
            </div>

            <!-- Title -->
            <div class="listing-title-section">
                <h1 id="arTitle"></h1>
            </div>

            <!-- Gallery -->
            <div class="modal-gallery-grid">
                <div class="gallery-item gallery-main"><img id="arImgMain" src=""></div>
                <div class="gallery-item gallery-sub-top"><img id="arImg2" src=""></div>
                <div class="gallery-item gallery-sub-bot"><img id="arImg3" src=""></div>
                <div class="gallery-item gallery-end-top"><img id="arImg4" src=""></div>
                <div class="gallery-item gallery-end-bot"><img id="arImg5" src="">
                    <button class="show-photos-btn"><i class="fas fa-th"></i> Show all photos</button>
                </div>
            </div>

            <div class="modal-body">
                <!-- Details Column -->
                <div class="details-col">

                    <div class="listing-subtitle">
                        <span><span id="arCity"></span></span>
                        <span id="arGuests"></span>
                        <span id="arBedrooms"></span>
                        <span id="arBeds"></span>
                        <span id="arBaths"></span>
                    </div>

                    <!-- Guest Favorite Badge -->
                    <div class="guest-favorite-card">
                        <div class="badge-right">
                            <h3><span id="arRatingMain"></span> ★</h3>
                            <a href="#">Guest favorite</a>
                        </div>
                        <div class="badge-middle">
                            <h2 style="font-family: 'Cormorant Garamond'; font-size: 16px; font-weight:700">
                                Guest<br>Favorite</h2>

                        </div>
                        <div class="badge-left">
                            <h3>13</h3>
                            <div class="stars" style="text-decoration: underline; font-weight: 600;">Reviews</div>
                        </div>
                    </div>

                    <!-- Host Mini -->
                    <div class="host-mini-row">
                        <img src="" class="host-avatar" id="arHostImg">
                        <div class="host-info-text">
                            <h3>Host: <span id="arHostName"></span></h3>
                            <p id="arHostTenure"></p>
                        </div>
                    </div>

                    <!-- Highlights Container (Dynamic) -->
                    <div id="arHighlightsContainer">
                        <!-- Example static one to be replaced by JS -->
                        <div class="feature-row">
                            <div class="feature-icon"><i class="fas fa-key"></i></div>
                            <div class="feature-content">
                                <h3>Great check-in experience</h3>
                                <p>Guests who stayed here recently loved the seamless start to their trip.</p>
                            </div>
                        </div>
                    </div>


                    <!-- Static Features (Standard) -->
                    <div class="feature-row">
                        <div class="feature-icon"><i class="far fa-calendar-alt"></i></div>
                        <div class="feature-content">
                            <h3>Free cancellation before Dec 25</h3>
                            <p>Get a full refund if you change your mind.</p>
                        </div>
                    </div>

                    <!-- Translation Banner -->
                    <div class="translation-banner">
                        <div class="translation-text">Some info has been translated automatically.</div>
                        <div class="translate-link">Show original text</div>
                    </div>

                    <!-- Description -->
                    <div class="description-section">
                        <p id="arDesc" class="description-text">
                        </p>
                        <div class="show-more-link">Show more <i class="fas fa-chevron-left"
                                style="font-size:12px; transform: rotate(-90deg);"></i></div>
                    </div>

                    <!-- Amenities -->
                    <div class="amenities-section">
                        <h2>What this place offers</h2>
                        <div class="amenity-grid">
                            <div class="amenity-item"><i class="fas fa-wifi"></i> Wifi</div>
                            <div class="amenity-item"><i class="fas fa-utensils"></i> Kitchen</div>
                            <div class="amenity-item"><i class="fas fa-car"></i> Free parking on premises</div>
                            <div class="amenity-item"><i class="fas fa-tshirt"></i> Free dryer – In unit</div>
                            <div class="amenity-item"><i class="fas fa-columns"></i> Private patio or balcony</div>
                            <div class="amenity-item"><i class="fas fa-horse-head"></i> Children’s books and toys</div>
                            <div class="amenity-item"><i class="fas fa-elevator"></i> Elevator</div>
                            <div class="amenity-item"><i class="fas fa-slash"></i> Free washer – In unit</div>
                            <div class="amenity-item"><i class="far fa-snowflake"></i> Air conditioning</div>
                            <div class="amenity-item"><i class="fas fa-baby-carriage"></i> Crib</div>
                        </div>
                        <button class="btn-outline"
                            onclick="document.getElementById('arAmenitiesModal').style.display='flex'">Show all
                            amenities</button>
                    </div>

                    <!-- REVIEWS AND LOCATION REMOVED FROM HERE -->

                    <!-- Reviews Section -->
                    <div class="reviews-section" style="padding: 32px 0; border-top: 1px solid var(--border-color);">
                        <h2
                            style="font-size: 22px; font-weight: 600; margin-bottom: 25px; display:flex; align-items:center; gap:8px">
                            14 reviews
                        </h2>
                        <!-- Review Stats Grid -->
                        <div class="review-stats-grid"
                            style="display:grid; grid-template-columns: 1fr 1fr; gap: 15px 40px; margin-bottom:30px; font-size:14px">
                            <div class="stat-row"
                                style="display:flex; justify-content:space-between; align-items:center">
                                <span>Cleanliness</span>
                                <div style="display:flex; align-items:center; gap:8px; width:50%">
                                    <div style="height:4px; background:#222; width:95%; border-radius:2px"></div>
                                    <span>4.9</span>
                                </div>
                            </div>
                            <div class="stat-row"
                                style="display:flex; justify-content:space-between; align-items:center">
                                <span>Accuracy</span>
                                <div style="display:flex; align-items:center; gap:8px; width:50%">
                                    <div style="height:4px; background:#222; width:98%; border-radius:2px"></div>
                                    <span>5.0</span>
                                </div>
                            </div>
                            <div class="stat-row"
                                style="display:flex; justify-content:space-between; align-items:center">
                                <span>Communication</span>
                                <div style="display:flex; align-items:center; gap:8px; width:50%">
                                    <div style="height:4px; background:#222; width:100%; border-radius:2px"></div>
                                    <span>5.0</span>
                                </div>
                            </div>
                            <div class="stat-row"
                                style="display:flex; justify-content:space-between; align-items:center">
                                <span>Location</span>
                                <div style="display:flex; align-items:center; gap:8px; width:50%">
                                    <div style="height:4px; background:#222; width:90%; border-radius:2px"></div>
                                    <span>4.8</span>
                                </div>
                            </div>
                        </div>

                        <!-- Individual Reviews -->
                        <div class="reviews-grid" style="display:grid; grid-template-columns: 1fr 1fr; gap: 30px;">
                            <!-- Reviews will be injected here -->
                        </div>
                        <button class="btn-outline" style="margin-top:24px"
                            onclick="document.getElementById('arReviewsModal').style.display='flex'">Show all 14
                            reviews</button>
                    </div>


                </div>

                <!-- Sticky Booking Card -->
                <div class="booking-sidebar">
                    <div class="booking-card">
                        <!-- Title -->
                        <h3 style="font-size: 18px; font-weight: 600; margin: 0 0 20px 0; color: var(--text-color);">Add
                            dates for prices</h3>

                        <!-- Dates Row (Side by Side) -->
                        <div
                            style="display: grid; grid-template-columns: 1fr 1fr; gap: 0; border: 1px solid var(--border-color); border-radius: 12px; margin-bottom: 12px; overflow: hidden;">
                            <div class="b-date-input editable-date" id="checkInInput"
                                style="padding: 12px 16px; cursor: pointer; border-right: 1px solid var(--border-color); border-radius: 0;">
                                <div
                                    style="font-size: 10px; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; color: var(--text-color); opacity: 0.7;">
                                    CHECK-IN</div>
                                <div id="arCheckIn" style="font-size: 14px; color: var(--text-color); opacity: 0.5;">Add
                                    date</div>
                            </div>
                            <div class="b-date-input editable-date" id="checkOutInput"
                                style="padding: 12px 16px; cursor: pointer; border-radius: 0;">
                                <div
                                    style="font-size: 10px; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; color: var(--text-color); opacity: 0.7;">
                                    CHECKOUT</div>
                                <div id="arCheckOut" style="font-size: 14px; color: var(--text-color); opacity: 0.5;">
                                    Add date</div>
                            </div>
                        </div>

                        <!-- Guests Row -->
                        <div id="guestsDropdownTrigger"
                            style="border: 1px solid var(--border-color); border-radius: 12px; padding: 12px 16px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                            <div>
                                <div
                                    style="font-size: 10px; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; color: var(--text-color); opacity: 0.7;">
                                    GUESTS</div>
                                <div id="arGuestCountPreview" style="font-size: 14px; color: var(--text-color);">1 guest
                                </div>
                            </div>
                            <i class="fas fa-chevron-down"
                                style="font-size: 12px; color: var(--text-color); opacity: 0.7;"></i>
                        </div>

                        <!-- Guest Counter Dropdown (Hidden by default) -->
                        <div id="guestCounterDropdown"
                            style="display: none; padding: 20px; border: 1px solid var(--border-color); border-radius: 12px; margin-bottom: 16px; background: var(--menu-bg);">
                            <div
                                style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <div style="font-weight: 600; margin-bottom: 4px;">Adults</div>
                                    <div style="font-size: 13px; color: #717171;">Age 13+</div>
                                </div>
                                <div style="display: flex; align-items: center; gap: 12px;">
                                    <button onclick="updateGuestCount('adults', -1)"
                                        style="width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border-color); background: transparent; cursor: pointer; font-size: 18px; color: var(--text-color);">−</button>
                                    <span id="adultsCount"
                                        style="min-width: 20px; text-align: center; font-weight: 600; color: var(--text-color);">1</span>
                                    <button onclick="updateGuestCount('adults', 1)"
                                        style="width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border-color); background: transparent; cursor: pointer; font-size: 18px; color: var(--text-color);">+</button>
                                </div>
                            </div>
                            <div
                                style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <div style="font-weight: 600; margin-bottom: 4px;">Children</div>
                                    <div style="font-size: 13px; color: #717171;">Ages 2-12</div>
                                </div>
                                <div style="display: flex; align-items: center; gap: 12px;">
                                    <button onclick="updateGuestCount('children', -1)"
                                        style="width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border-color); background: transparent; cursor: pointer; font-size: 18px; color: var(--text-color);">−</button>
                                    <span id="childrenCount"
                                        style="min-width: 20px; text-align: center; font-weight: 600; color: var(--text-color);">0</span>
                                    <button onclick="updateGuestCount('children', 1)"
                                        style="width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border-color); background: transparent; cursor: pointer; font-size: 18px; color: var(--text-color);">+</button>
                                </div>
                            </div>
                        </div>

                        <!-- Check Availability Button -->
                        <button class="reserve-btn-new" id="btnReserve" onclick="initiateBooking()"
                            style="width: 100%; padding: 16px; background: linear-gradient(135deg, #e91e63 0%, #d81b60 100%); color: white; border: none; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.3s ease; box-shadow: 0 4px 12px rgba(233, 30, 99, 0.3); margin-top: 20px;">
                            Check availability
                        </button>

                        <!-- Price Details Section -->
                        <div id="priceDetailsSection"
                            style="display: none; margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--border-color);">
                            <div
                                style="margin-bottom: 12px; display: flex; justify-content: space-between; font-size: 14px;">
                                <span id="arCalcLabel">14,000 DZD × 1 night</span>
                                <span id="arCalcSubtotal">14,000 DZD</span>
                            </div>
                            <div
                                style="margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; font-weight: 700; font-size: 18px; color: var(--text-color);">
                                <span>Total</span>
                                <span id="arCalcTotal">17,500 DZD</span>
                            </div>
                        </div>


                        <!-- Report listing link -->

                        <!-- Report listing link -->
                        <div style="margin-top:20px; text-align:center; opacity:0.7; font-size:14px;">
                            <i class="fas fa-flag"></i> Report this listing
                        </div>
                    </div>
                </div> <!-- End booking-sidebar -->
            </div> <!-- End modal-body -->

            <!-- Map Section Full Width -->
            <div style="padding: 0 40px; margin-bottom: 60px;">
                <div class="location-section" style="padding: 48px 0; border-top: 1px solid var(--border-color);">
                    <h2 style="font-size: 24px; font-weight: 600; margin-bottom: 24px;">Where you’ll be</h2>
                    <h3 style="margin-bottom:24px; font-size:18px"><span id="arCityMap">Algiers</span>, Algeria</h3>
                    <div class="map-placeholder"
                        style="width:100%; height:500px; background:#e0e0e0; border-radius:12px; position:relative; overflow:hidden">
                        <iframe id="googleMapFrame" width="100%" height="100%" frameborder="0" style="border:0" src=""
                            allowfullscreen>
                        </iframe>
                    </div>
                    <p style="opacity:0.7; font-size:16px; margin-top:16px">Exact location provided after booking.
                    </p>
                </div>
            </div> <!-- End Map Section -->

            <!-- Host Information Section (Airbnb Style) -->
            <div class="host-info-section" style="padding: 48px 0; border-top: 1px solid var(--border-color);">
                <h2 style="font-size: 24px; font-weight: 600; margin-bottom: 32px;">Meet your Host</h2>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: start;">
                    <!-- Host Profile Card -->
                    <div class="host-profile-card"
                        style="background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 24px; padding: 32px; text-align: center; box-shadow: 0 6px 16px rgba(0,0,0,0.12);">
                        <img id="arHostImgLarge" src="https://i.pravatar.cc/150?u=host"
                            style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; margin: 0 auto 20px; display: block; border: 3px solid var(--primary-color);">

                        <h3 style="font-size: 32px; font-weight: 600; margin-bottom: 8px;" id="arHostNameLarge">
                            </h3>
                        <p style="font-size: 16px; opacity: 0.7; margin-bottom: 24px;">Host</p>

                        <!-- Host Stats -->
                        <div
                            style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; padding: 24px 0; border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); margin-bottom: 24px;">
                            <div>
                                <div style="font-size: 20px; font-weight: 600;" id="arHostReviewsCount"></div>
                                <div style="font-size: 12px; opacity: 0.7;">Reviews</div>
                            </div>
                            <div
                                style="border-right: 1px solid var(--border-color); border-left: 1px solid var(--border-color);">
                                <div style="font-size: 20px; font-weight: 600;" id="arHostRatingStats"></div>
                                <div style="font-size: 12px; opacity: 0.7;">Rating</div>
                            </div>
                            <div>
                                <div style="font-size: 20px; font-weight: 600;" id="arHostYearsStats"></div>
                                <div style="font-size: 12px; opacity: 0.7;">Years hosting</div>
                            </div>
                        </div>

                        <!-- Verification Badge -->
                        <div
                            style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 16px;">
                            <i class="fas fa-shield-alt" style="color: var(--primary-color); font-size: 18px;"></i>
                            <span style="font-size: 14px; font-weight: 600;">Identity Verified</span>
                        </div>
                    </div>

                    <!-- Host Details -->
                    <div class="host-details" style="display: flex; flex-direction: column; gap: 24px;">
                        <!-- Host Info Items -->
                        <div style="display: flex; gap: 16px; align-items: start;">
                            <i class="fas fa-star"
                                style="font-size: 24px; color: var(--primary-color); margin-top: 4px;"></i>
                            <div>
                                <h4 style="font-size: 18px; font-weight: 600; margin-bottom: 8px;"
                                    id="arHostReviewsHeader">
                                    </h4>
                                <p style="opacity: 0.8; line-height: 1.6;">All reviews are from verified guests.
                                </p>
                            </div>
                        </div>

                        <div style="display: flex; gap: 16px; align-items: start;">
                            <i class="fas fa-medal"
                                style="font-size: 24px; color: var(--primary-color); margin-top: 4px;"></i>
                            <div>
                                <h4 style="font-size: 18px; font-weight: 600; margin-bottom: 8px;">Superhost
                                </h4>
                                <p style="opacity: 0.8; line-height: 1.6;">Superhosts are experienced, highly
                                    rated
                                    hosts.</p>
                            </div>
                        </div>

                        <div style="display: flex; gap: 16px; align-items: start;">
                            <i class="fas fa-comment-dots"
                                style="font-size: 24px; color: var(--primary-color); margin-top: 4px;"></i>
                            <div>
                                <h4 style="font-size: 18px; font-weight: 600; margin-bottom: 8px;">Response
                                    rate:
                                    100%
                                </h4>
                                <p style="opacity: 0.8; line-height: 1.6;">Usually responds within an hour.</p>
                            </div>
                        </div>

                        <!-- Host Bio -->
                        <div style="margin-top: 8px;">
                            <p style="font-size: 16px; line-height: 1.8; opacity: 0.9;" id="arHostBio">
                            </p>
                        </div>

                        <!-- Contact Button -->
                        <button id="arContactHostBtn"
                            style="background: transparent; border: 2px solid var(--text-color); color: var(--text-color); padding: 14px 24px; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; transition: 0.2s; margin-top: 16px; width: fit-content;">
                            Contact Host
                        </button>
                    </div>
                </div>
            </div>

            <div style="padding: 0 40px; margin-bottom: 48px;">
                <div
                    style="padding: 24px; background: rgba(225, 157, 164, 0.05); border-radius: 16px; border: 1px solid var(--border-color); display: flex; align-items: center; gap: 24px;">
                    <i class="fas fa-shield-alt" style="font-size: 32px; color: var(--primary-color);"></i>
                    <div>
                        <h4 style="font-size: 18px; font-weight: 600; margin-bottom: 8px;">WINSTAY Payment Protection
                        </h4>
                        <p style="font-size: 14px; opacity: 0.8; margin: 0;">To protect your payment, never transfer
                            money outside of WINSTAY.</p>
                    </div>
                </div>
            </div>







        </div> <!-- End modal-content-wrapper -->
    </div> <!-- End arPropertyModal -->


    <!-- Sub-Modals (Moved to Body Root for proper centering) -->

    <!-- Amenities Sub-Modal -->
    <div id="arAmenitiesModal" class="sub-modal"
        style="display:none; position:fixed; top:0; left:0; right:0; bottom:0; padding:20px; background:rgba(0,0,0,0.6); z-index:20000; align-items:center; justify-content:center; direction:ltr; backdrop-filter: blur(4px);">
        <div
            style="background:var(--bg-color); width:95%; max-width:780px; max-height:85vh; overflow-y:auto; border-radius:12px; padding:32px; box-shadow:0 8px 28px rgba(0,0,0,0.28); position:relative;">
            <!-- Content injected via JS -->
        </div>

        <!-- Reviews Sub-Modal -->
        <div id="arReviewsModal" class="sub-modal"
            style="display:none; position:fixed; top:0; left:0; right:0; bottom:0; padding:20px; background:rgba(0,0,0,0.6); z-index:20000; align-items:center; justify-content:center; direction:ltr; backdrop-filter: blur(4px);">
            <div
                style="background:var(--bg-color); width:95%; max-width:780px; max-height:85vh; overflow-y:auto; border-radius:12px; padding:32px; box-shadow:0 8px 28px rgba(0,0,0,0.28); position:relative;">
                <!-- Header -->
                <div
                    style="display:flex; justify-content:space-between; align-items:center; margin-bottom:40px; padding-bottom:24px; border-bottom:1px solid var(--border-color);">
                    <h2 style="font-size:28px; font-weight:700; margin:0; color:var(--text-color);" id="arReviewsHeader">
                        Reviews</h2>
                    <button onclick="document.getElementById('arReviewsModal').style.display='none'"
                        style="background:none; border:none; font-size:28px; cursor:pointer; color:var(--text-color); padding:8px; border-radius:50%; transition:0.2s;">✕</button>
                </div>

                <!-- Reviews Grid -->
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:40px;">
                    <div style="padding-bottom:30px; border-bottom:1px solid var(--border-color);">
                        <div style="display:flex; gap:12px; margin-bottom:16px;">
                            <img src="https://i.pravatar.cc/100?u=10"
                                style="width:48px; height:48px; border-radius:50%; object-fit:cover;">
                            <div>
                                <h4 style="margin:0; font-size:16px; font-weight:600; color:var(--text-color);">Sarah
                                </h4>
                                <div style="color:#717171; font-size:14px;">October 2024</div>
                            </div>
                        </div>
                        <p style="line-height:1.6; color:var(--text-color); opacity:0.9;">The place was absolutely
                            wonderful. We enjoyed every moment. Cleanliness was excellent and the host was very helpful.
                        </p>
                    </div>
                    <div style="padding-bottom:30px; border-bottom:1px solid var(--border-color);">
                        <div style="display:flex; gap:12px; margin-bottom:16px;">
                            <img src="https://i.pravatar.cc/100?u=11"
                                style="width:48px; height:48px; border-radius:50%; object-fit:cover;">
                            <div>
                                <h4 style="margin:0; font-size:16px; font-weight:600; color:var(--text-color);">Mehdi
                                </h4>
                                <div style="color:#717171; font-size:14px;">January 2024</div>
                            </div>
                        </div>
                        <p style="line-height:1.6; color:var(--text-color); opacity:0.9;">Very high standards. The
                            decoration is elegant and the location is close to everything. I will definitely come back.
                        </p>
                    </div>
                    <div style="padding-bottom:30px; border-bottom:1px solid var(--border-color);">
                        <div style="display:flex; gap:12px; margin-bottom:16px;">
                            <img src="https://i.pravatar.cc/100?u=12"
                                style="width:48px; height:48px; border-radius:50%; object-fit:cover;">
                            <div>
                                <h4 style="margin:0; font-size:16px; font-weight:600; color:var(--text-color);">Ania
                                </h4>
                                <div style="color:#717171; font-size:14px;">December 2023</div>
                            </div>
                        </div>
                        <p style="line-height:1.6; color:var(--text-color); opacity:0.9;">Great hospitality and very
                            quiet place. Perfect for a family vacation.</p>
                    </div>
                    <div style="padding-bottom:30px; border-bottom:1px solid var(--border-color);">
                        <div style="display:flex; gap:12px; margin-bottom:16px;">
                            <img src="https://i.pravatar.cc/100?u=120"
                                style="width:48px; height:48px; border-radius:50%; object-fit:cover;">
                            <div>
                                <h4 style="margin:0; font-size:16px; font-weight:600; color:var(--text-color);">Karim
                                </h4>
                                <div style="color:#717171; font-size:14px;">November 2023</div>
                            </div>
                        </div>
                        <p style="line-height:1.6; color:var(--text-color); opacity:0.9;">The apartment is very clean
                            and the view is spectacular. Everything was as described.</p>
                    </div>
                    <div style="padding-bottom:30px; border-bottom:1px solid var(--border-color);">
                        <div style="display:flex; gap:12px; margin-bottom:16px;">
                            <img src="https://i.pravatar.cc/100?u=140"
                                style="width:48px; height:48px; border-radius:50%; object-fit:cover;">
                            <div>
                                <h4 style="margin:0; font-size:16px; font-weight:600; color:var(--text-color);">Hamza
                                </h4>
                                <div style="color:#717171; font-size:14px;">September 2023</div>
                            </div>
                        </div>
                        <p style="line-height:1.6; color:var(--text-color); opacity:0.9;">Excellent apartment by all
                            standards! Cleanliness, location, and facilities are all wonderful. Professional host.
                            Highly recommended!</p>
                    </div>
                </div>
            </div>
        </div>

        <script src="js/api.js"></script>
        <script src="js/script.js"></script>
</body>

</html>