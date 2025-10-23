import { writable } from 'svelte/store';
import category from '$lib/mock-data/category'
import type { Category } from '$lib/types/category';

const createCategoryStore = () => {
    const { subscribe, set } = writable<Category[]>(category);

    return {
        subscribe,

        // Reset to initial state
        reset: () => set(category)
    };
};

export const categoryStore = createCategoryStore();