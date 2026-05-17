/**
 * V2G Data Utilities (Content Strategist requirement)
 * Compatible vehicles database and V2G economics calculations
 */

// Types
export interface V2GVehicle {
    id: string;
    make: string;
    model: string;
    year: string;
    batteryCapacity: number; // kWh
    usableCapacity: number; // kWh (typically 85-90% of total)
    v2gStandard: "CCS" | "CHAdeMO" | "Proprietary" | "None";
    v2gStatus: "Available" | "Planned" | "V2L Only" | "Not Supported";
    maxDischargeRate: number; // kW
    image?: string;
    notes?: string;
}

export interface V2GScenario {
    vehicleBattery: number; // kWh
    homeUsage: number; // kWh/day
    gridPeakRate: number; // $/kWh
    gridOffPeakRate: number; // $/kWh
    peakHours: number; // hours per day
    cyclesPerYear: number;
}

export interface V2GEconomics {
    annualSavings: number;
    peakShavingValue: number;
    gridServicesRevenue: number;
    batteryDegradationCost: number;
    netAnnualBenefit: number;
    paybackYears: number;
}

// Compatible Vehicles Database
export const V2G_VEHICLES: V2GVehicle[] = [
    {
        id: "f150-lightning",
        make: "Ford",
        model: "F-150 Lightning",
        year: "2022+",
        batteryCapacity: 131,
        usableCapacity: 111,
        v2gStandard: "CCS",
        v2gStatus: "Available",
        maxDischargeRate: 9.6,
        notes: "Intelligent Backup Power with 80A Ford Charge Station Pro"
    },
    {
        id: "f150-lightning-sr",
        make: "Ford",
        model: "F-150 Lightning (Standard Range)",
        year: "2022+",
        batteryCapacity: 98,
        usableCapacity: 83,
        v2gStandard: "CCS",
        v2gStatus: "Available",
        maxDischargeRate: 9.6,
        notes: "Intelligent Backup Power standard on all trims"
    },
    {
        id: "nissan-leaf",
        make: "Nissan",
        model: "LEAF",
        year: "2018+",
        batteryCapacity: 62,
        usableCapacity: 56,
        v2gStandard: "CHAdeMO",
        v2gStatus: "Available",
        maxDischargeRate: 6,
        notes: "Pioneer of V2G technology via CHAdeMO protocol"
    },
    {
        id: "nissan-leaf-s",
        make: "Nissan",
        model: "LEAF S",
        year: "2018+",
        batteryCapacity: 40,
        usableCapacity: 36,
        v2gStandard: "CHAdeMO",
        v2gStatus: "Available",
        maxDischargeRate: 6,
        notes: "V2G capable with compatible charging equipment"
    },
    {
        id: "hyundai-ioniq5",
        make: "Hyundai",
        model: "IONIQ 5",
        year: "2022+",
        batteryCapacity: 77,
        usableCapacity: 74,
        v2gStandard: "CCS",
        v2gStatus: "V2L Only",
        maxDischargeRate: 3.6,
        notes: "Vehicle-to-Load (V2L) via adapter, full V2G planned"
    },
    {
        id: "hyundai-ioniq6",
        make: "Hyundai",
        model: "IONIQ 6",
        year: "2023+",
        batteryCapacity: 77,
        usableCapacity: 74,
        v2gStandard: "CCS",
        v2gStatus: "V2L Only",
        maxDischargeRate: 3.6,
        notes: "Vehicle-to-Load (V2L) standard, V2G via software update"
    },
    {
        id: "kia-ev6",
        make: "Kia",
        model: "EV6",
        year: "2022+",
        batteryCapacity: 77,
        usableCapacity: 74,
        v2gStandard: "CCS",
        v2gStatus: "V2L Only",
        maxDischargeRate: 3.6,
        notes: "V2L standard, shares platform with IONIQ 5"
    },
    {
        id: "vw-id4",
        make: "Volkswagen",
        model: "ID.4",
        year: "2021+",
        batteryCapacity: 82,
        usableCapacity: 77,
        v2gStandard: "CCS",
        v2gStatus: "Planned",
        maxDischargeRate: 0,
        notes: "V2G capability announced for future software update"
    },
    {
        id: "chevy-silverado-ev",
        make: "Chevrolet",
        model: "Silverado EV",
        year: "2024+",
        batteryCapacity: 200,
        usableCapacity: 180,
        v2gStandard: "CCS",
        v2gStatus: "Available",
        maxDischargeRate: 10.2,
        notes: "PowerBase with up to 10.2 kW export"
    },
    {
        id: "gmc-hummer-ev",
        make: "GMC",
        model: "HUMMER EV",
        year: "2022+",
        batteryCapacity: 212,
        usableCapacity: 190,
        v2gStandard: "CCS",
        v2gStatus: "Available",
        maxDischargeRate: 6,
        notes: "Power Station mode for V2L, V2G coming"
    },
    {
        id: "rivian-r1t",
        make: "Rivian",
        model: "R1T",
        year: "2022+",
        batteryCapacity: 135,
        usableCapacity: 121,
        v2gStandard: "CCS",
        v2gStatus: "V2L Only",
        maxDischargeRate: 1.5,
        notes: "Camp Kitchen outlets, V2G announced"
    },
    {
        id: "tesla-model3",
        make: "Tesla",
        model: "Model 3",
        year: "2017+",
        batteryCapacity: 82,
        usableCapacity: 75,
        v2gStandard: "Proprietary",
        v2gStatus: "Not Supported",
        maxDischargeRate: 0,
        notes: "No V2G currently; Tesla focuses on Powerwall"
    },
    {
        id: "tesla-modely",
        make: "Tesla",
        model: "Model Y",
        year: "2020+",
        batteryCapacity: 75,
        usableCapacity: 68,
        v2gStandard: "Proprietary",
        v2gStatus: "Not Supported",
        maxDischargeRate: 0,
        notes: "No V2G currently; V2H announced for some markets"
    }
];

// V2G Use Cases
export const V2G_USE_CASES = [
    {
        id: "peak-shaving",
        title: "Peak Shaving",
        description: "Discharge EV battery during expensive peak hours to reduce electricity bills",
        icon: "TrendingDown",
        savings: "15-30% on electricity bills",
        example: "Charge at night ($0.10/kWh), discharge during peak ($0.40/kWh)"
    },
    {
        id: "backup-power",
        title: "Backup Power",
        description: "Use EV as home battery during outages",
        icon: "Home",
        savings: "Avoid $500-2000 generator cost",
        example: "F-150 Lightning can power home for 3+ days"
    },
    {
        id: "grid-services",
        title: "Grid Services",
        description: "Earn revenue by providing frequency regulation to the grid",
        icon: "Zap",
        savings: "$50-200/month in some markets",
        example: "Participate in utility demand response programs"
    },
    {
        id: "solar-integration",
        title: "Solar Integration",
        description: "Store excess solar production for evening use",
        icon: "Sun",
        savings: "Maximize solar self-consumption",
        example: "Charge EV with solar, use for evening peak"
    }
];

// V2G vs V2H Comparison
export const V2G_VS_V2H = {
    v2g: {
        name: "Vehicle-to-Grid (V2G)",
        description: "EV sends power back to the electrical grid",
        pros: [
            "Earn revenue from grid services",
            "Help stabilize the grid",
            "Participate in demand response programs",
            "Larger economic benefit potential"
        ],
        cons: [
            "Requires utility approval",
            "More complex equipment",
            "May void some warranties",
            "Not available in all areas"
        ]
    },
    v2h: {
        name: "Vehicle-to-Home (V2H)",
        description: "EV powers your home directly",
        pros: [
            "Simpler installation",
            "No utility approval needed",
            "Works during outages",
            "Easier warranty compliance"
        ],
        cons: [
            "No grid revenue",
            "Requires transfer switch",
            "Limited to home loads",
            "Lower economic benefit"
        ]
    },
    v2l: {
        name: "Vehicle-to-Load (V2L)",
        description: "EV powers devices via outlet",
        pros: [
            "Available on many EVs",
            "No installation needed",
            "Great for camping/tailgating",
            "Portable power source"
        ],
        cons: [
            "Limited to 1.5-3.6 kW",
            "Cannot power whole home",
            "No grid interaction",
            "Manual connection"
        ]
    }
};

/**
 * Calculate V2G economics
 */
export function calculateV2GEconomics(scenario: V2GScenario): V2GEconomics {
    const {
        vehicleBattery,
        homeUsage,
        gridPeakRate,
        gridOffPeakRate,
        peakHours,
        cyclesPerYear
    } = scenario;

    // Usable capacity (assume 80% DoD to preserve battery)
    const usableCapacity = vehicleBattery * 0.8;

    // Peak shaving value: discharge during peak, charge during off-peak
    const dailyPeakUsage = Math.min(usableCapacity, homeUsage * (peakHours / 24));
    const peakSavingsPerDay = dailyPeakUsage * (gridPeakRate - gridOffPeakRate);
    const annualPeakSavings = peakSavingsPerDay * 365;

    // Grid services revenue (conservative estimate)
    const gridServicesRevenue = cyclesPerYear * usableCapacity * 0.05; // $0.05/kWh for frequency regulation

    // Battery degradation cost (assume $150/kWh pack, 3000 cycle life)
    const degradationPerCycle = (vehicleBattery * 150) / 3000;
    const annualDegradation = degradationPerCycle * cyclesPerYear;

    const netBenefit = annualPeakSavings + gridServicesRevenue - annualDegradation;

    // Payback for V2G equipment ($2000-3000 typical)
    const equipmentCost = 2500;
    const paybackYears = netBenefit > 0 ? equipmentCost / netBenefit : Infinity;

    return {
        annualSavings: Math.round(annualPeakSavings),
        peakShavingValue: Math.round(peakSavingsPerDay * 365),
        gridServicesRevenue: Math.round(gridServicesRevenue),
        batteryDegradationCost: Math.round(annualDegradation),
        netAnnualBenefit: Math.round(netBenefit),
        paybackYears: Math.round(paybackYears * 10) / 10
    };
}

/**
 * Get V2G-capable vehicles only
 */
export function getV2GCapableVehicles(): V2GVehicle[] {
    return V2G_VEHICLES.filter(v => v.v2gStatus === "Available");
}

/**
 * Get vehicles by status
 */
export function getVehiclesByStatus(status: V2GVehicle["v2gStatus"]): V2GVehicle[] {
    return V2G_VEHICLES.filter(v => v.v2gStatus === status);
}

/**
 * Format battery capacity
 */
export function formatBattery(kWh: number): string {
    return `${kWh} kWh`;
}

/**
 * Format power rate
 */
export function formatPower(kW: number): string {
    return `${kW} kW`;
}

/**
 * Calculate backup hours for a home
 */
export function calculateBackupHours(
    batteryCapacity: number,
    homeUsageKwh: number,
    reservePercent: number = 20
): number {
    const usable = batteryCapacity * (1 - reservePercent / 100);
    const hourlyUsage = homeUsageKwh / 24;
    return Math.round(usable / hourlyUsage);
}
