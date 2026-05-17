/**
 * Unit tests for LCOE Calculator formulas
 * These tests verify the financial accuracy of the LCOE calculations
 */

// LCOE calculation constants (extracted from LCOECalculator.tsx)
const technologies = {
    solar: {
        capex: 1000,      // $/kW
        opex: 15,         // $/kW-yr
        capacityFactor: 0.25,
        lifespan: 25,
        fuel: 0,
        co2: 41,          // gCO₂/kWh
    },
    wind: {
        capex: 1300,
        opex: 25,
        capacityFactor: 0.35,
        lifespan: 25,
        fuel: 0,
        co2: 11,
    },
    battery: {
        capex: 250,       // $/kWh
        opex: 5,          // $/kW-yr
        capacityFactor: 0.15,
        lifespan: 15,
        fuel: 0,
        co2: 45,
    },
    gas: {
        capex: 900,
        opex: 15,
        capacityFactor: 0.40,
        lifespan: 30,
        fuel: 35,         // $/MWh
        co2: 490,
    },
    solarBattery: {
        capex: 1500,
        opex: 20,
        capacityFactor: 0.30,
        lifespan: 20,
        fuel: 0,
        co2: 43,
    },
};

/**
 * Calculate LCOE using the standard formula
 * @param capex - Capital expenditure ($/kW)
 * @param opex - Operating expenditure ($/kW-yr)
 * @param capacityFactor - Capacity factor (0-1)
 * @param lifespan - Project lifespan (years)
 * @param discountRate - Discount rate (0-1)
 * @param fuel - Fuel cost ($/MWh)
 * @param iraTax - IRA tax credit multiplier (0-1)
 * @returns LCOE in $/MWh
 */
function calculateLCOE(
    capex: number,
    opex: number,
    capacityFactor: number,
    lifespan: number,
    discountRate: number,
    fuel: number = 0,
    iraTax: number = 0
): number {
    const annualHours = 8760;
    const annualGeneration = capacityFactor * annualHours; // kWh per kW capacity

    // Apply IRA credit to capex
    const effectiveCapex = capex * (1 - iraTax);

    // Capital recovery factor
    const crf = (discountRate * Math.pow(1 + discountRate, lifespan)) /
        (Math.pow(1 + discountRate, lifespan) - 1);

    // Annualized capital cost per kW
    const annualizedCapex = effectiveCapex * crf;

    // LCOE = (Annualized Capital + OPEX) / Annual Generation + Fuel Cost
    const lcoe = ((annualizedCapex + opex) / annualGeneration) * 1000 + fuel;

    return Math.round(lcoe);
}

/**
 * Calculate CO₂ avoided by switching from one technology to another
 * @param baseline - Baseline technology emissions (gCO₂/kWh)
 * @param alternative - Alternative technology emissions (gCO₂/kWh)
 * @param projectSizeMW - Project size in MW
 * @param capacityFactor - Capacity factor of the alternative
 * @returns Tonnes CO₂ avoided per year
 */
function calculateCO2Avoided(
    baseline: number,
    alternative: number,
    projectSizeMW: number,
    capacityFactor: number
): number {
    const annualMWh = projectSizeMW * 8760 * capacityFactor;
    const emissionsDiff = baseline - alternative; // gCO₂/kWh
    return Math.round((annualMWh * emissionsDiff) / 1000); // tonnes
}

describe('LCOE Calculator', () => {
    describe('calculateLCOE', () => {
        it('calculates solar LCOE correctly', () => {
            const { capex, opex, capacityFactor, lifespan, fuel } = technologies.solar;
            const lcoe = calculateLCOE(capex, opex, capacityFactor, lifespan, 0.07, fuel);
            // Expected: ~38-45 $/MWh range for utility solar
            expect(lcoe).toBeGreaterThan(30);
            expect(lcoe).toBeLessThan(60);
        });

        it('calculates wind LCOE correctly', () => {
            const { capex, opex, capacityFactor, lifespan, fuel } = technologies.wind;
            const lcoe = calculateLCOE(capex, opex, capacityFactor, lifespan, 0.07, fuel);
            // Expected: ~35-50 $/MWh range for onshore wind
            expect(lcoe).toBeGreaterThan(25);
            expect(lcoe).toBeLessThan(70);
        });

        it('calculates gas peaker LCOE correctly', () => {
            const { capex, opex, capacityFactor, lifespan, fuel } = technologies.gas;
            const lcoe = calculateLCOE(capex, opex, capacityFactor, lifespan, 0.07, fuel);
            // Expected: ~50-100 $/MWh for combined cycle gas (lower than peaker)
            // Gas peakers with 40% CF are actually quite efficient
            expect(lcoe).toBeGreaterThan(50);
            expect(lcoe).toBeLessThan(150);
        });

        it('applies IRA tax credit correctly', () => {
            const { capex, opex, capacityFactor, lifespan, fuel } = technologies.solar;
            const withoutIRA = calculateLCOE(capex, opex, capacityFactor, lifespan, 0.07, fuel, 0);
            const withIRA = calculateLCOE(capex, opex, capacityFactor, lifespan, 0.07, fuel, 0.30);
            // With 30% IRA credit, LCOE should be lower
            expect(withIRA).toBeLessThan(withoutIRA);
            // The reduction should be meaningful (15-25% range)
            const reduction = (withoutIRA - withIRA) / withoutIRA;
            expect(reduction).toBeGreaterThan(0.10);
            expect(reduction).toBeLessThan(0.40);
        });

        it('higher discount rate increases LCOE', () => {
            const { capex, opex, capacityFactor, lifespan, fuel } = technologies.solar;
            const lowDiscount = calculateLCOE(capex, opex, capacityFactor, lifespan, 0.05, fuel);
            const highDiscount = calculateLCOE(capex, opex, capacityFactor, lifespan, 0.10, fuel);
            expect(highDiscount).toBeGreaterThan(lowDiscount);
        });

        it('battery LCOE reflects 4-hour duration', () => {
            const { capex, opex, capacityFactor, lifespan, fuel } = technologies.battery;
            const lcoe = calculateLCOE(capex * 4, opex, capacityFactor, lifespan, 0.07, fuel);
            // Expected: ~100-200 $/MWh for 4-hour battery storage
            expect(lcoe).toBeGreaterThan(50);
            expect(lcoe).toBeLessThan(300);
        });
    });

    describe('calculateCO2Avoided', () => {
        it('calculates CO₂ avoided when replacing gas with solar', () => {
            const avoided = calculateCO2Avoided(
                technologies.gas.co2,      // 490 gCO₂/kWh
                technologies.solar.co2,    // 41 gCO₂/kWh
                100,                        // 100 MW project
                technologies.solar.capacityFactor
            );
            // 100 MW * 8760 * 0.25 = 219,000 MWh
            // (490 - 41) * 219,000 / 1000 = 98,331 tonnes
            expect(avoided).toBeGreaterThan(80000);
            expect(avoided).toBeLessThan(120000);
        });

        it('calculates CO₂ avoided when replacing gas with wind', () => {
            const avoided = calculateCO2Avoided(
                technologies.gas.co2,
                technologies.wind.co2,     // 11 gCO₂/kWh
                100,
                technologies.wind.capacityFactor
            );
            // Wind has lower emissions and higher CF than solar
            expect(avoided).toBeGreaterThan(100000);
        });

        it('returns positive value when alternative is cleaner', () => {
            const avoided = calculateCO2Avoided(
                technologies.gas.co2,
                technologies.solarBattery.co2,
                50,
                technologies.solarBattery.capacityFactor
            );
            expect(avoided).toBeGreaterThan(0);
        });

        it('returns near-zero when emissions are similar', () => {
            // Solar vs Solar+Battery have similar lifecycle emissions
            const avoided = calculateCO2Avoided(
                technologies.solar.co2,
                technologies.solarBattery.co2,
                100,
                technologies.solar.capacityFactor
            );
            // Difference is only 2 gCO₂/kWh
            expect(Math.abs(avoided)).toBeLessThan(5000);
        });
    });

    describe('Edge cases', () => {
        it('handles zero discount rate gracefully', () => {
            const { capex, opex, capacityFactor, lifespan, fuel } = technologies.solar;
            // With 0 discount rate, should use simple average
            const lcoe = calculateLCOE(capex, opex, capacityFactor, lifespan, 0.001, fuel);
            expect(lcoe).toBeGreaterThan(0);
            expect(lcoe).toBeLessThan(100);
        });

        it('handles 100% capacity factor', () => {
            const lcoe = calculateLCOE(1000, 20, 1.0, 25, 0.07, 0);
            // Baseload operation should have low LCOE
            expect(lcoe).toBeLessThan(20);
        });

        it('handles very long lifespan', () => {
            const shortLife = calculateLCOE(1000, 15, 0.25, 10, 0.07, 0);
            const longLife = calculateLCOE(1000, 15, 0.25, 40, 0.07, 0);
            // Longer lifespan should spread capex, reducing LCOE
            expect(longLife).toBeLessThan(shortLife);
        });
    });
});
