export const generateOrderId = () =>
    Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;

export const formatPrice = (price: number) =>
    `€${price.toFixed(2)}`;

export const getBackgroundColor = (id: number) => {
    const colorMap = [
        'bg-(--color-dark-brown)',
        'bg-(--color-dark-lemon)',
        'bg-(--color-dark-green)',
        'bg-(--color-dark-red)',
        'bg-(--color-dark-purple)'
    ];
    return colorMap[id - 1] || '';
};