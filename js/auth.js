// Authentication Module for Fashion Hub - Backend Integration
console.log('auth.js loaded successfully');

const AuthManager = {
    token: localStorage.getItem('token'),
    user: JSON.parse(localStorage.getItem('userData') || '{}'),

    // Register new user
    async register(userData) {
        try {
            const response = await fetch('http://localhost:8000/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            const data = await response.json();

            if (!response.ok) {
                return { success: false, message: data.message || 'Registration failed' };
            }
            
            return { success: true, message: 'Account created successfully! Please login.' };
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, message: 'Registration failed - Network error' };
        }
    },

    // Login user
    async login(email, password) {
        try {
            const response = await fetch('http://localhost:8000/api/signin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                return { success: false, message: data.message || 'Login failed' };
            }

            if (data.success && data.token) {
                // Store token and user data
                this.token = data.token;
                localStorage.setItem('token', this.token);
                localStorage.setItem('isLoggedIn', 'true');
                
                this.user = {
                    fullName: data.user.fullName,
                    email: data.user.email,
                    phoneNumber: data.user.phoneNumber,
                    role: data.user.role,
                    id: data.user.id
                };
                localStorage.setItem('userData', JSON.stringify(this.user));
                
                return { success: true, user: this.user };
            } else {
                return { success: false, message: 'Invalid response from server' };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'Login failed - Network error' };
        }
    },

    // Logout user
    logout() {
        this.token = null;
        this.user = {};
        localStorage.removeItem('token');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userData');
        window.location.href = 'login.html';
    },

    // Check if user is authenticated
    isAuthenticated() {
        return !!this.token && localStorage.getItem('isLoggedIn') === 'true';
    },

    // Get current user
    getCurrentUser() {
        return this.user;
    },

    // Get user role
    getUserRole() {
        return this.user.role || 'guest';
    },

    // Check if user has specific role
    hasRole(role) {
        return this.getUserRole() === role;
    },

    // Get authorization header
    getAuthHeader() {
        return this.token ? `Bearer ${this.token}` : '';
    },

    // Make authenticated API calls
    async authenticatedFetch(url, options = {}) {
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': this.getAuthHeader(),
                ...options.headers
            }
        };

        const response = await fetch(url, { ...defaultOptions, ...options });
        return response;
    }
};

// Export singleton instance
const auth = Object.create(AuthManager);
window.auth = auth;
export default auth;