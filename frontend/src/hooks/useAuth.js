import { create } from 'zustand';

// Initialize from localStorage
const initializeAuth = () => {
  try {
    if (typeof window === 'undefined') {
      return {
        user: null,
        token: null,
        isAuthenticated: false,
      };
    }

    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');

    return {
      user: userStr ? JSON.parse(userStr) : null,
      token: token || null,
      isAuthenticated: !!token,
    };
  } catch (error) {
    console.error('Error initializing auth:', error);
    return {
      user: null,
      token: null,
      isAuthenticated: false,
    };
  }
};

const useAuth = create((set) => {
  const initialState = initializeAuth();

  return {
    user: initialState.user,
    token: initialState.token,
    isAuthenticated: initialState.isAuthenticated,

    login: async (email, password) => {
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `Login failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data));
        set({
          user: data,
          token: data.token,
          isAuthenticated: true,
        });
        return data;
      } catch (error) {
        console.error('Login error:', error);
        throw error;
      }
    },

    register: async (email, username, password, firstName, lastName) => {
      try {
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            username,
            password,
            firstName,
            lastName,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `Registration failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data));
        set({
          user: data,
          token: data.token,
          isAuthenticated: true,
        });
        return data;
      } catch (error) {
        console.error('Registration error:', error);
        throw error;
      }
    },

    logout: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      set({
        user: null,
        token: null,
        isAuthenticated: false,
      });
    },

    setUser: (user) => set({ user }),

    initializeFromStorage: () => {
      try {
        if (typeof window === 'undefined') return;

        const initialState = initializeAuth();
        set({
          user: initialState.user,
          token: initialState.token,
          isAuthenticated: initialState.isAuthenticated,
        });
      } catch (error) {
        console.error('Error initializing from storage:', error);
      }
    },
  };
});

export default useAuth;
