/**
 * Grid Data Utilities (Data Engineer requirement)
 * Provides real-time and cached grid data from CAISO/ERCOT
 */

// Types
export interface GridDataPoint {
    timestamp: Date;
    demand: number; // MW
    supply: number; // MW
    renewablePercent: number;
    carbonIntensity: number; // gCO2/kWh
    price: number; // $/MWh
}

export interface GridRegion {
    id: string;
    name: string;
    operator: string;
    timezone: string;
}

export const GRID_REGIONS: GridRegion[] = [
    { id: "caiso", name: "California ISO", operator: "CAISO", timezone: "America/Los_Angeles" },
    { id: "ercot", name: "Texas ERCOT", operator: "ERCOT", timezone: "America/Chicago" },
    { id: "pjm", name: "PJM Interconnection", operator: "PJM", timezone: "America/New_York" },
    { id: "nyiso", name: "New York ISO", operator: "NYISO", timezone: "America/New_York" },
];

/**
 * Generate simulated real-time grid data
 * In production, this would call actual CAISO/ERCOT APIs
 */
export function generateRealtimeData(region: string): GridDataPoint {
    const now = new Date();
    const hour = now.getHours();

    // Simulate daily demand curve (higher during day, lower at night)
    const baseDemand = region === "caiso" ? 25000 : region === "ercot" ? 45000 : 30000;
    const demandVariation = Math.sin((hour - 6) * Math.PI / 12) * 0.3; // Peak at 3 PM
    const demand = Math.round(baseDemand * (1 + demandVariation) + Math.random() * 1000);

    // Simulate solar-heavy renewable mix (CAISO has more solar)
    const solarFactor = region === "caiso" ? 0.35 : 0.15;
    const windFactor = region === "ercot" ? 0.25 : 0.10;
    const solarOutput = hour >= 6 && hour <= 18 ? Math.sin((hour - 6) * Math.PI / 12) : 0;
    const renewablePercent = Math.round((solarFactor * solarOutput + windFactor + Math.random() * 0.05) * 100);

    // Carbon intensity inversely related to renewables
    const baseCarbon = 400; // gCO2/kWh for gas
    const carbonIntensity = Math.round(baseCarbon * (1 - renewablePercent / 100 * 0.8) + Math.random() * 20);

    // Price varies with demand and renewables
    const basePrice = 50;
    const demandPremium = demandVariation * 30;
    const renewableDiscount = renewablePercent > 50 ? -10 : 0;
    const price = Math.round((basePrice + demandPremium + renewableDiscount + Math.random() * 10) * 10) / 10;

    return {
        timestamp: now,
        demand,
        supply: demand + Math.round(Math.random() * 500 - 250), // Slight surplus/deficit
        renewablePercent,
        carbonIntensity,
        price
    };
}

/**
 * Generate historical data for charts
 */
export function generateHistoricalData(region: string, hours: number = 24): GridDataPoint[] {
    const data: GridDataPoint[] = [];
    const now = new Date();

    for (let i = hours; i >= 0; i--) {
        const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
        const hour = timestamp.getHours();

        const baseDemand = region === "caiso" ? 25000 : region === "ercot" ? 45000 : 30000;
        const demandVariation = Math.sin((hour - 6) * Math.PI / 12) * 0.3;
        const demand = Math.round(baseDemand * (1 + demandVariation) + Math.random() * 500);

        const solarFactor = region === "caiso" ? 0.35 : 0.15;
        const windFactor = region === "ercot" ? 0.25 : 0.10;
        const solarOutput = hour >= 6 && hour <= 18 ? Math.sin((hour - 6) * Math.PI / 12) : 0;
        const renewablePercent = Math.round((solarFactor * solarOutput + windFactor + Math.random() * 0.05) * 100);

        const baseCarbon = 400;
        const carbonIntensity = Math.round(baseCarbon * (1 - renewablePercent / 100 * 0.8) + Math.random() * 20);

        const basePrice = 50;
        const demandPremium = demandVariation * 30;
        const price = Math.round((basePrice + demandPremium + Math.random() * 10) * 10) / 10;

        data.push({
            timestamp,
            demand,
            supply: demand + Math.round(Math.random() * 300 - 150),
            renewablePercent,
            carbonIntensity,
            price
        });
    }

    return data;
}

/**
 * Format data for display
 */
export function formatPower(mw: number): string {
    if (mw >= 1000) {
        return `${(mw / 1000).toFixed(1)} GW`;
    }
    return `${mw.toLocaleString()} MW`;
}

export function formatPrice(price: number): string {
    return `$${price.toFixed(2)}/MWh`;
}

export function formatCarbon(gCO2: number): string {
    return `${gCO2} g/kWh`;
}

/**
 * Get carbon intensity level
 */
export function getCarbonLevel(intensity: number): "low" | "medium" | "high" {
    if (intensity < 200) return "low";
    if (intensity < 350) return "medium";
    return "high";
}
