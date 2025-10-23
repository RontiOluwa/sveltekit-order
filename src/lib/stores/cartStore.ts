import { writable } from 'svelte/store';
import type { Cart } from '$lib/types/carts';

// Initial data
const initial: Cart[] = [
];

// Create the store
const createCartStore = () => {
    const { subscribe, set, update } = writable<Cart[]>(initial);

    return {
        subscribe,

        // Add a new user
        addOrder: (cart: Cart) => {
            update((orders) => {
                return [...orders, cart];
            });
        },

        // Update an existing user
        updateOrder: (id: number) => {
            update(orders => {
                return orders
                    .map(orders =>
                        orders.id === id ? { ...orders, quantity: orders.quantity + 1, total: (orders.quantity + 1) * orders.price } : orders
                    )
                    .filter(item => item.quantity > 0);
            });
        },

        // Reset to initial state
        reset: () => set(initial)
    };
};

export const cartStore = createCartStore();