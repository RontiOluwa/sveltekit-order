import { writable } from 'svelte/store';
import type { Cart } from '$lib/types/index';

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
                const index = orders.findIndex(o => o.id === id);
                if (index === -1) return orders;

                const updated = [...orders];
                const order = updated[index];
                updated[index] = {
                    ...order,
                    quantity: order.quantity + 1,
                    total: (order.quantity + 1) * order.price
                };
                return updated;
            });
        },

        // Reset to initial state
        reset: () => set(initial)
    };
};

export const cartStore = createCartStore();