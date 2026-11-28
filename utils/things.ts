export type Thing = {
    name: string
    brand: string
    /** Optional short aside, shown after the brand: "NOTHING · DAILY DRIVER". */
    note?: string
    /** Transparent cut-out image under /public (png/webp/svg). */
    image: string
    /** Intrinsic image size — used for aspect ratio. */
    width: number
    height: number
    /** Drawn height on the shelf in px (relative size between objects). Default 170. */
    size?: number
    /** Width of the floor shadow as % of the object width. Default 82. */
    ground?: number
}

/** Things I use. Add new entries here. */
export const things: Thing[] = [
    {
        name: 'Phone (2a)',
        brand: 'Nothing',
        note: 'daily driver',
        image: '/things/nothing-phone-2a.webp',
        width: 634,
        height: 844,
        size: 180,
    },
    {
        name: 'MacBook Pro (M2 Pro)',
        brand: 'Apple',
        image: '/things/macbook-m2.webp',
        width: 724,
        height: 570,
        size: 160,
        ground: 92,
    },
    {
        name: 'Pavilion 14',
        brand: 'HP',
        note: "2023 · now my sister's",
        image: '/things/hp-pavilion-14.webp',
        width: 800,
        height: 623,
        size: 150,
        ground: 95,
    },
    {
        name: 'Race Plane',
        brand: 'LEGO',
        note: 'from the Light Speed event',
        image: '/things/lego-race-plane.webp',
        width: 412,
        height: 402,
        size: 160,
        ground: 70,
    },
    {
        name: 'Lightwind R78',
        brand: 'Puma',
        image: '/things/puma-sneakers.webp',
        width: 738,
        height: 900,
        size: 175,
        ground: 90,
    },
    {
        name: 'Athleisure Sports Shoes',
        brand: 'Red Tape',
        image: '/things/redtape-running-shoes.webp',
        width: 414,
        height: 209,
        size: 110,
        ground: 94,
    },
    {
        name: '27" Monitor',
        brand: 'LG',
        note: '27MK600M',
        image: '/things/lg-27mk600m.webp',
        width: 800,
        height: 620,
        size: 160,
        ground: 50,
    },
    {
        name: 'Airdopes',
        brand: 'boAt',
        image: '/things/boat-airdopes.webp',
        width: 816,
        height: 680,
        size: 95,
        ground: 92,
    },
    {
        name: 'Backpack',
        brand: 'adidas',
        image: '/things/adidas-backpack.webp',
        width: 679,
        height: 900,
        size: 170,
        ground: 80,
    },
    {
        name: 'Ninja',
        brand: 'Fire-Boltt',
        image: '/things/fire-boltt-ninja.webp',
        width: 659,
        height: 760,
        size: 140,
        ground: 85,
    },
    {
        name: 'Merch',
        brand: 'Sarvam',
        note: 'sweatshirt + 3 tees',
        image: '/things/sarvam-merch.webp',
        width: 889,
        height: 717,
        size: 160,
        ground: 95,
    },
    {
        name: 'Keychains',
        brand: 'Keycaps + crochet bird',
        image: '/things/keychains.webp',
        width: 948,
        height: 438,
        size: 115,
        ground: 90,
    },
]

/** Things I want. Same shape, rendered on a separate shelf. */
export const wishlist: Thing[] = [
    {
        name: 'iPhone 17 Pro',
        brand: 'Apple',
        note: 'deep blue',
        image: '/things/iphone-17-pro.webp',
        width: 433,
        height: 900,
        size: 175,
    },
    {
        name: 'Fitbit Air',
        brand: 'Google',
        image: '/things/fitbit-air.webp',
        width: 418,
        height: 580,
        size: 130,
        ground: 80,
    },
    {
        name: 'Watch Series 11',
        brand: 'Apple',
        image: '/things/apple-watch-series-11.webp',
        width: 675,
        height: 800,
        size: 140,
        ground: 80,
    },
    {
        name: 'Ray-Ban Meta (Gen 2)',
        brand: 'Meta',
        image: '/things/ray-ban-meta-gen-2.webp',
        width: 299,
        height: 98,
        size: 60,
        ground: 90,
    },
    {
        name: 'Mini 4 Pro',
        brand: 'DJI',
        image: '/things/dji-mini-4-pro.webp',
        width: 800,
        height: 477,
        size: 110,
        ground: 80,
    },
    {
        name: 'AirPods Max 2',
        brand: 'Apple',
        note: 'midnight',
        image: '/things/airpods-max-2.webp',
        width: 624,
        height: 691,
        size: 150,
        ground: 80,
    },
    {
        name: 'PS5',
        brand: 'Sony',
        image: '/things/ps5.webp',
        width: 699,
        height: 800,
        size: 175,
        ground: 95,
    },
    {
        name: 'DDJ-FLX4',
        brand: 'Pioneer DJ',
        image: '/things/pioneer-ddj-flx4.webp',
        width: 900,
        height: 537,
        size: 115,
        ground: 95,
    },
    {
        name: 'Thar',
        brand: 'Mahindra',
        image: '/things/mahindra-thar.webp',
        width: 651,
        height: 367,
        size: 125,
        ground: 95,
    },
]
