# Session Management in LMS

This document explains the session management features implemented in the Learning Management System.

## Features

### 1. Session Creation
- **Normal Session**: 24 hours duration
- **Remember Me**: 30 days duration
- Sessions are created when users log in successfully

### 2. Session Validation
- Automatic session expiration checking
- Real-time session validity verification
- Automatic logout when session expires

### 3. Session Extension
- **Auto-extension**: Sessions are automatically extended by 1 hour when users are active
- **Manual extension**: Users can click to extend their session
- **Activity-based**: Sessions extend based on user activity (mouse, keyboard, touch)

### 4. Session Monitoring
- **Real-time monitoring**: Session status is checked every 5 minutes
- **Warning system**: Users are warned when session is about to expire (1 hour remaining)
- **Visual indicators**: Session info and warnings are displayed in the UI

## How It Works

### Login Process
1. User enters credentials and clicks "Sign In"
2. If "Remember Me" is checked, session lasts 30 days
3. If not checked, session lasts 24 hours
4. Session data is stored in localStorage

### Session Data Structure
```javascript
{
  user: { /* user object */ },
  loginTime: timestamp,
  rememberMe: boolean,
  expirationTime: timestamp
}
```

### Session Validation
- Sessions are validated on every page load
- Invalid sessions automatically redirect to login page
- Session data is cleared when invalid

### Session Extension
- Sessions extend automatically during user activity
- Users can manually extend by clicking the warning banner
- Extension adds 1 hour to current session

## Files Modified

### 1. `session.js` (New)
- Centralized session management utility
- Handles all session-related operations
- Provides clean API for session management

### 2. `login.html`
- Updated to use session manager
- Enhanced session creation with expiration times
- Improved session validation on page load

### 3. `index.html`
- Added session monitoring and auto-extension
- Implemented session warning system
- Enhanced logout functionality

## Usage

### For Users
1. **Login**: Enter credentials and optionally check "Remember Me"
2. **Session Info**: View session expiration time in the header
3. **Session Warning**: Click warning banner to extend session
4. **Logout**: Click logout button to end session

### For Developers
```javascript
// Check if user is logged in
if (sessionManager.isLoggedIn()) {
    // User has valid session
}

// Get current user
const user = sessionManager.getCurrentUser();

// Extend session
sessionManager.extendSession();

// Clear session (logout)
sessionManager.clearSession();
```

## Security Features

1. **Session Expiration**: All sessions have a maximum lifetime
2. **Automatic Cleanup**: Expired sessions are automatically cleared
3. **Activity Monitoring**: Sessions extend only with user activity
4. **Secure Storage**: Session data is stored in localStorage (client-side)

## Browser Compatibility

- Works in all modern browsers that support localStorage
- Graceful degradation for older browsers
- No server-side dependencies

## Future Enhancements

1. **Server-side Sessions**: Implement server-side session validation
2. **JWT Tokens**: Use JWT for more secure session management
3. **Session Analytics**: Track session usage patterns
4. **Multi-device Sessions**: Allow sessions across multiple devices
