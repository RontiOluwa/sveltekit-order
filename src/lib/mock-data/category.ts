import coffee from '$lib/assets/icon/coffee.png'
import beer from '$lib/assets/icon/beer.png';
import cake from '$lib/assets/icon/cake-slice.png';
import flame from '$lib/assets/icon/flame.png';
import sun from '$lib/assets/icon/sun.png';

import type { Category } from '$lib/types/category'

const category: Category[] = [
    {
        id: 1,
        name: "Cakes and Sweets",
        color: "#9A5B36",
        icon: cake,
    },
    {
        id: 2,
        name: "Breakfast",
        color: "#A08F23",
        icon: sun,
    },
    {
        id: 3,
        name: "Tea, Chai & Infusion",
        color: "#297A32",
        icon: coffee,
    },
    {
        id: 4,
        name: "Hot Drinks",
        color: "#C73434",
        icon: flame,
    },
    {
        id: 5,
        name: "Bear and Wine",
        color: "#4D5BC5",
        icon: beer,
    }
]

export default category
