export const shopPhone = '01806671927';

export const categories = [
    'All Products',
    'Tyres',
    'Batteries',
    'Engine Oil',
    'Spare Parts',
    'Accessories',
]

const productImages = {
    Tyres: [
        '/assets/products/tyre-1.svg',
        '/assets/products/tyre-2.svg',
        '/assets/products/tyre-3.svg',
        '/assets/products/tyre-4.svg',
        '/assets/products/tyre-5.svg',
        '/assets/products/tyre-6.svg',
        '/assets/products/tyre-7.svg',
        '/assets/products/tyre-8.svg',
        '/assets/products/tyre-9.svg',
        '/assets/products/tyre-10.svg',
    ],
    Batteries: [
        '/assets/products/battery-1.svg',
        '/assets/products/battery-2.svg',
        '/assets/products/battery-3.svg',
        '/assets/products/battery-4.svg',
        '/assets/products/battery-5.svg',
        '/assets/products/battery-6.svg',
        '/assets/products/battery-7.svg',
        '/assets/products/battery-8.svg',
        '/assets/products/battery-9.svg',
        '/assets/products/battery-10.svg',
    ],
    'Engine Oil': [
        '/assets/products/oil-1.svg',
        '/assets/products/oil-2.svg',
        '/assets/products/oil-3.svg',
        '/assets/products/oil-4.svg',
        '/assets/products/oil-5.svg',
        '/assets/products/oil-6.svg',
        '/assets/products/oil-7.svg',
        '/assets/products/oil-8.svg',
        '/assets/products/oil-9.svg',
        '/assets/products/oil-10.svg',
    ],
    'Spare Parts': [
        '/assets/products/spare-1.svg',
        '/assets/products/spare-2.svg',
        '/assets/products/spare-3.svg',
        '/assets/products/spare-4.svg',
        '/assets/products/spare-5.svg',
        '/assets/products/spare-6.svg',
        '/assets/products/spare-7.svg',
        '/assets/products/spare-8.svg',
        '/assets/products/spare-9.svg',
        '/assets/products/spare-10.svg',
    ],
    Accessories: [
        '/assets/products/accessory-1.svg',
        '/assets/products/accessory-2.svg',
        '/assets/products/accessory-3.svg',
        '/assets/products/accessory-4.svg',
        '/assets/products/accessory-5.svg',
        '/assets/products/accessory-6.svg',
        '/assets/products/accessory-7.svg',
        '/assets/products/accessory-8.svg',
        '/assets/products/accessory-9.svg',
        '/assets/products/accessory-10.svg',
    ],
}

const tyreNames = [
    'All-Season Pro',
    'RoadMaster Grip',
    'CityDrive Plus',
    'TrailEdge X',
    'PowerRide Max',
    'LongRun Sport',
    'Urban Flex',
    'Highway Force',
    'GripTech Elite',
    'MegaTraction R',
]

const batteryNames = [
    'PowerStart 12V',
    'TorqueCell Gold',
    'DriveStrong Plus',
    'StartPro Max',
    'LongLife 45Ah',
    'Ignition X',
    'RapidCharge 35',
    'UltimateVolt 12',
    'AutoPulse 55',
    'EnergyMax Pro',
]

const oilNames = [
    'Premium 5W-30',
    'MotorGuard 10W-40',
    'TurboFlow 5W-40',
    'EngineCare 20W-50',
    'SynForce 5W-30',
    'PowerBlend 10W-30',
    'DriveShield 5W-40',
    'LongRun 15W-40',
    'Performance Plus',
    'Protective Lite',
]

const spareNames = [
    'Brake Pad Set',
    'Air Filter Kit',
    'Carburetor Unit',
    'Headlight Assembly',
    'Spark Plug Set',
    'Timing Belt Kit',
    'Suspension Arm',
    'Alternator Unit',
    'Radiator Hose',
    'Starter Motor',
]

const accessoryNames = [
    'Seat Cover Set',
    'Steering Wheel Cover',
    'Floor Mat Bundle',
    'Car Wash Kit',
    'USB Charger',
    'LED Headlight',
    'Dashboard Organizer',
    'Mirror Cleaning Kit',
    'Portable Air Pump',
    'Tool Kit Pro',
]

const brandMap = {
    Tyres: ['Hankook', 'Bridgestone', 'Michelin', 'Continental', 'Apollo', 'Yokohama', 'GT Radial', 'Dunlop', 'Kumho', 'Maxxis'],
    Batteries: ['Exide', 'Racer', 'Vision', 'Volt', 'Mitsubishi', 'Power Master', 'Titan', 'Global', 'Bahr', 'Duralast'],
    'Engine Oil': ['Castrol', 'Mobil', 'Shell', 'Total', 'Valvoline', 'Lukoil', 'Petronas', 'Gulf', 'Chevron', 'Bardahl'],
    'Spare Parts': ['Bosch', 'NGK', 'Mando', 'Sakura', 'Faw', 'Napa', 'Aisin', 'KYB', 'TRW', 'Denso'],
    Accessories: ['AutoCare', 'DrivePlus', 'FlexLine', 'UrbanGear', 'RoadMate', 'Spark', 'AutoBox', 'EliteAuto', 'MirrorPro', 'CabinLux'],
}

const priceMap = {
    Tyres: [8500, 9200, 7800, 10500, 9900, 8700, 7600, 11200, 8900, 9800],
    Batteries: [6400, 7200, 6800, 8300, 7600, 7900, 7100, 8700, 8100, 9300],
    'Engine Oil': [1200, 1600, 1900, 2200, 1700, 2100, 2600, 1800, 2300, 1500],
    'Spare Parts': [1400, 2100, 2600, 3100, 1700, 3400, 2900, 4200, 2200, 3600],
    Accessories: [950, 1300, 1500, 1800, 1200, 2200, 1100, 1400, 1700, 2000],
}

const categoryProductMap = {
    Tyres: tyreNames,
    Batteries: batteryNames,
    'Engine Oil': oilNames,
    'Spare Parts': spareNames,
    Accessories: accessoryNames,
}

export const products = Object.entries(categoryProductMap).flatMap(([category, names]) =>
    names.map((name, index) => ({
        id: `${category}-${index + 1}`,
        name,
        brand: brandMap[category][index],
        category,
        price: priceMap[category][index],
        image: productImages[category][index],
    })),
)
