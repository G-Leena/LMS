// Session Management Utility
class SessionManager {
    constructor() {
        this.SESSION_KEY = 'sessionData';
        this.USER_KEY = 'currentUser';
        this.LOGIN_KEY = 'isLoggedIn';
        this.DEFAULT_SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours
        this.REMEMBER_ME_DURATION = 30 * 24 * 60 * 60 * 1000; // 30 days
        this.EXTENSION_DURATION = 60 * 60 * 1000; // 1 hour
    }

    // Create a new session
    createSession(user, rememberMe = false) {
        const sessionData = {
            user: user,
            loginTime: new Date().getTime(),
            rememberMe: rememberMe,
            expirationTime: new Date().getTime() + (rememberMe ? this.REMEMBER_ME_DURATION : this.DEFAULT_SESSION_DURATION)
        };

        localStorage.setItem(this.USER_KEY, JSON.stringify(user));
        localStorage.setItem(this.LOGIN_KEY, 'true');
        localStorage.setItem(this.SESSION_KEY, JSON.stringify(sessionData));

        return sessionData;
    }

    // Check if session is valid
    isSessionValid() {
        const sessionData = this.getSessionData();
        if (!sessionData || !sessionData.expirationTime) {
            return false;
        }

        const currentTime = new Date().getTime();
        return currentTime < sessionData.expirationTime;
    }

    // Get current session data
    getSessionData() {
        try {
            return JSON.parse(localStorage.getItem(this.SESSION_KEY) || '{}');
        } catch (error) {
            console.error('Error parsing session data:', error);
            return {};
        }
    }

    // Get current user
    getCurrentUser() {
        try {
            return JSON.parse(localStorage.getItem(this.USER_KEY) || '{}');
        } catch (error) {
            console.error('Error parsing user data:', error);
            return {};
        }
    }

    // Extend session
    extendSession() {
        const sessionData = this.getSessionData();
        if (sessionData.expirationTime) {
            sessionData.expirationTime = new Date().getTime() + this.EXTENSION_DURATION;
            localStorage.setItem(this.SESSION_KEY, JSON.stringify(sessionData));
            return true;
        }
        return false;
    }

    // Get time remaining in session (in hours)
    getTimeRemaining() {
        const sessionData = this.getSessionData();
        if (!sessionData.expirationTime) {
            return 0;
        }

        const currentTime = new Date().getTime();
        const timeLeft = sessionData.expirationTime - currentTime;
        return Math.max(0, Math.floor(timeLeft / (1000 * 60 * 60)));
    }

    // Clear session
    clearSession() {
        localStorage.removeItem(this.USER_KEY);
        localStorage.removeItem(this.LOGIN_KEY);
        localStorage.removeItem(this.SESSION_KEY);
    }

    // Check if user is logged in
    isLoggedIn() {
        return localStorage.getItem(this.LOGIN_KEY) === 'true' && this.isSessionValid();
    }

    // Get session info for display
    getSessionInfo() {
        const sessionData = this.getSessionData();
        const user = this.getCurrentUser();
        const timeRemaining = this.getTimeRemaining();

        return {
            user: user,
            loginTime: sessionData.loginTime ? new Date(sessionData.loginTime) : null,
            expirationTime: sessionData.expirationTime ? new Date(sessionData.expirationTime) : null,
            timeRemaining: timeRemaining,
            rememberMe: sessionData.rememberMe || false,
            isValid: this.isSessionValid()
        };
    }

    // Validate and refresh session if needed
    validateSession() {
        if (!this.isLoggedIn()) {
            this.clearSession();
            return false;
        }

        // Auto-extend session if less than 1 hour remaining
        if (this.getTimeRemaining() <= 1) {
            this.extendSession();
        }

        return true;
    }
}

// Create global instance
const sessionManager = new SessionManager();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SessionManager;
}
