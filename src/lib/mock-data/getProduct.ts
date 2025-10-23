// Import Images
import coffee from '$lib/assets/products/coffee.jpg';
import espresso from '$lib/assets/products/espresso.jpg';
import cappuccino from '$lib/assets/products/capuccino.jpg';
import Cappuccino from '$lib/assets/products/capuccino-2.jpg';
import latte from '$lib/assets/products/latte.jpg';
import iceCoffee from '$lib/assets/products/ice_coffee.jpg';
import caramelCroquant from '$lib/assets/products/caremel-croquant.jpg';

// Import Types
import type { Product } from '$lib/types/products'

const products: Product[] = [
    // List of Breakfast
    {
        id: 1,
        image: coffee,
        name: "Coffee",
        cost: 3.5,
        category: 2

    },
    {
        id: 2,
        image: espresso,
        name: "Espresso",
        cost: 2.7,
        category: 2

    },


    // List of Cakes and Sweets
    {
        id: 3,
        image: cappuccino,
        name: "Cappuccino",
        cost: 3.45,
        category: 1

    },
    {
        id: 4,
        image: latte,
        name: "Latte",
        cost: 3.5,
        category: 1

    },




    // List of Tea, Chai & Infusion
    {
        id: 5,
        image: caramelCroquant,
        name: "Caramel Croquant",
        cost: 5.8,
        category: 3

    },
    {
        id: 6,
        image: Cappuccino,
        name: "Cappuccino",
        cost: 4.8,
        category: 3

    },




    // List of Hot Drinks
    {
        id: 7,
        image: iceCoffee,
        name: "Ice Coffee",
        cost: 4.7,
        category: 4

    },
    {
        id: 8,
        image: coffee,
        name: "Coffee",
        cost: 3.5,
        category: 4

    },
    {
        id: 9,
        image: espresso,
        name: "Espresso",
        cost: 2.7,
        category: 4

    },


    // List of Breakfast
    {
        id: 10,
        image: cappuccino,
        name: "Cappuccino",
        cost: 3.45,
        category: 5

    },
    {
        id: 11,
        image: latte,
        name: "Latte",
        cost: 3.5,
        category: 5

    },
    {
        id: 7,
        image: iceCoffee,
        name: "Ice Coffee",
        cost: 4.7,
        category: 5

    },
]

export default products;