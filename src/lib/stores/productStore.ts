import { writable } from 'svelte/store';
import products from '$lib/mock-data/getProduct'
import type { Product } from '$lib/types/products';

const createProductStore = () => {
    const { subscribe, set } = writable<Product[]>(products);

    return {
        subscribe,

        // Reset to initial state
        reset: () => set(products)
    };
};

export const productsStore = createProductStore();