// API Module for Fashion Hub - Backend Integration
const APIManager = {
    // Base URL for backend API
    baseURL: 'http://localhost:8000/api',

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            }
        };

        // Add auth token if available
        const token = localStorage.getItem('token');
        if (token) {
            defaultOptions.headers.Authorization = `Bearer ${token}`;
        }

        try {
            const response = await fetch(url, { ...defaultOptions, ...options });
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`API Error (${endpoint}):`, error);
            throw error;
        }
    },

    // Product management
    async getProducts() {
        try {
            const products = await this.request('/products');
            return products.map(product => ({
                id: product.id,
                name: product.name,
                category: product.category || 'shirts',
                price: product.price,
                image: product.image || "👔",
                description: product.description || "Fashion item"
            }));
        } catch (error) {
            console.error('Error fetching products:', error);
            return [];
        }
    },

    async getProductById(id) {
        try {
            return await this.request(`/products/${id}`);
        } catch (error) {
            console.error('Error fetching product:', error);
            return null;
        }
    },

    async createProduct(productData) {
        try {
            return await this.request('/products', {
                method: 'POST',
                body: JSON.stringify(productData)
            });
        } catch (error) {
            console.error('Error creating product:', error);
            throw error;
        }
    },

    async updateProduct(id, productData) {
        try {
            return await this.request(`/products/${id}`, {
                method: 'PUT',
                body: JSON.stringify(productData)
            });
        } catch (error) {
            console.error('Error updating product:', error);
            throw error;
        }
    },

    async deleteProduct(id) {
        try {
            return await this.request(`/products/${id}`, {
                method: 'DELETE'
            });
        } catch (error) {
            console.error('Error deleting product:', error);
            throw error;
        }
    },

    // Order management
    async createOrder(orderData) {
        try {
            return await this.request('/requests', {
                method: 'POST',
                body: JSON.stringify(orderData)
            });
        } catch (error) {
            console.error('Error creating order:', error);
            throw error;
        }
    },

    async getUserOrders() {
        try {
            return await this.request('/requests');
        } catch (error) {
            console.error('Error fetching user orders:', error);
            return [];
        }
    },

    async getSellerOrders() {
        try {
            return await this.request('/requests/seller');
        } catch (error) {
            console.error('Error fetching seller orders:', error);
            return [];
        }
    },

    // User API calls
    async getUserProfile() {
        try {
            return await this.request('/users/profile');
        } catch (error) {
            console.error('Error fetching user profile:', error);
            return auth.getCurrentUser();
        }
    },

    async updateUserProfile(profileData) {
        try {
            return await this.request('/users/profile', {
                method: 'PUT',
                body: JSON.stringify(profileData)
            });
        } catch (error) {
            console.error('Error updating profile:', error);
            throw error;
        }
    }
}

// Export singleton instance
const api = new APIManager();
export default api;