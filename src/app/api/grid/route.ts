import { NextResponse } from "next/server";
import {
    generateRealtimeData,
    generateHistoricalData,
    GRID_REGIONS
} from "@/lib/gridData";

/**
 * Public Grid Data API (Partnerships Lead requirement)
 * GET /api/grid?region=caiso&hours=24
 */
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const region = searchParams.get("region") || "caiso";
    const hours = parseInt(searchParams.get("hours") || "24", 10);

    // Validate region
    const validRegion = GRID_REGIONS.find((r) => r.id === region);
    if (!validRegion) {
        return NextResponse.json(
            {
                error: "Invalid region",
                validRegions: GRID_REGIONS.map((r) => r.id),
            },
            { status: 400 }
        );
    }

    // Validate hours
    if (hours < 1 || hours > 168) {
        return NextResponse.json(
            {
                error: "Hours must be between 1 and 168 (7 days)",
            },
            { status: 400 }
        );
    }

    // Generate data
    const current = generateRealtimeData(region);
    const historical = generateHistoricalData(region, hours);

    return NextResponse.json({
        region: validRegion,
        current: {
            timestamp: current.timestamp.toISOString(),
            demand_mw: current.demand,
            supply_mw: current.supply,
            renewable_percent: current.renewablePercent,
            carbon_intensity_gco2_kwh: current.carbonIntensity,
            price_usd_mwh: current.price,
        },
        historical: historical.map((point) => ({
            timestamp: point.timestamp.toISOString(),
            demand_mw: point.demand,
            supply_mw: point.supply,
            renewable_percent: point.renewablePercent,
            carbon_intensity_gco2_kwh: point.carbonIntensity,
            price_usd_mwh: point.price,
        })),
        meta: {
            data_source: "Simulated (demo mode)",
            update_frequency: "5 minutes",
            documentation: "/api/grid/docs",
        },
    });
}
