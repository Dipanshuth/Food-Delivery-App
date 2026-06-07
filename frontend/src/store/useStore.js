import { create } from 'zustand';

const useStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  cart: [],

  login: (userData, token) => {
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
    set({ user: userData, token });
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    set({ user: null, token: null, cart: [] });
  },

  addToCart: (item, quantity = 1, specialInstructions = '') => set((state) => {
    const existing = state.cart.find(c => c.item.id === item.id && c.specialInstructions === specialInstructions);
    if (existing) {
      return {
        cart: state.cart.map(c => c === existing ? { ...c, quantity: c.quantity + quantity } : c)
      };
    }
    return { cart: [...state.cart, { item, quantity, specialInstructions }] };
  }),

  removeFromCart: (itemId, specialInstructions = '') => set((state) => ({
    cart: state.cart.filter(c => !(c.item.id === itemId && c.specialInstructions === specialInstructions))
  })),

  clearCart: () => set({ cart: [] })
}));

export default useStore;
