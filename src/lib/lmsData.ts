/**
 * LMS Data Library
 * Learning Management System data for progress tracking and quizzes
 */

// Types
export interface QuizQuestion {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number; // 0-based index
    explanation: string;
}

export interface ModuleData {
    id: string;
    title: string;
    description: string;
    path: string;
    icon: string;
    duration: string;
    questions: QuizQuestion[];
}

export interface UserProgress {
    moduleId: string;
    completed: boolean;
    score: number | null;
    lastAttempt: string | null;
}

// Module Quiz Data
export const MODULES: ModuleData[] = [
    {
        id: "grid-challenge",
        title: "Grid Challenge",
        description: "Understanding the modern electricity grid and its challenges",
        path: "/grid-challenge",
        icon: "Zap",
        duration: "45 min",
        questions: [
            {
                id: "gc-1",
                question: "What is the 'Duck Curve'?",
                options: [
                    "A graph showing battery degradation over time",
                    "A graph showing the mismatch between solar production and electricity demand",
                    "A pricing model for electricity",
                    "A type of renewable energy source"
                ],
                correctAnswer: 1,
                explanation: "The Duck Curve shows how solar generation peaks during midday while demand peaks in evening, creating grid management challenges."
            },
            {
                id: "gc-2",
                question: "What happens when grid frequency drops below 60 Hz (in the US)?",
                options: [
                    "Electricity becomes cheaper",
                    "Batteries charge faster",
                    "There's more demand than supply, risking blackouts",
                    "Nothing significant"
                ],
                correctAnswer: 2,
                explanation: "Grid frequency drops when demand exceeds supply. If not corrected quickly, it can cause cascading blackouts."
            },
            {
                id: "gc-3",
                question: "What is 'curtailment' in the context of renewable energy?",
                options: [
                    "Building new power plants",
                    "Intentionally reducing power output when there's excess supply",
                    "Increasing electricity prices",
                    "Storing excess energy in batteries"
                ],
                correctAnswer: 1,
                explanation: "Curtailment occurs when renewable generation exceeds grid capacity, forcing operators to 'waste' clean energy."
            },
            {
                id: "gc-4",
                question: "What are 'ancillary services' in electricity markets?",
                options: [
                    "Customer support hotlines",
                    "Services like frequency regulation and spinning reserves that keep the grid stable",
                    "Installation services for solar panels",
                    "Billing and payment processing"
                ],
                correctAnswer: 1,
                explanation: "Ancillary services are critical for grid stability and include frequency regulation, reserves, and voltage support."
            },
            {
                id: "gc-5",
                question: "A 'peaker plant' is designed to:",
                options: [
                    "Run continuously 24/7",
                    "Only run during periods of high electricity demand",
                    "Generate the cheapest electricity",
                    "Store excess renewable energy"
                ],
                correctAnswer: 1,
                explanation: "Peaker plants (usually natural gas) start quickly when demand spikes but are expensive to operate. Batteries are increasingly replacing them."
            }
        ]
    },
    {
        id: "battery-solutions",
        title: "Battery Solutions",
        description: "Battery chemistry, economics, and grid-scale storage",
        path: "/battery-solutions",
        icon: "Battery",
        duration: "60 min",
        questions: [
            {
                id: "bs-1",
                question: "What does LFP stand for in battery chemistry?",
                options: [
                    "Lithium Fast Power",
                    "Lithium Iron Phosphate",
                    "Low Frequency Power",
                    "Large Format Pack"
                ],
                correctAnswer: 1,
                explanation: "LFP (Lithium Iron Phosphate) batteries are safer and longer-lasting than NMC, making them ideal for grid storage."
            },
            {
                id: "bs-2",
                question: "Which battery chemistry typically has a longer cycle life?",
                options: [
                    "NMC (Nickel Manganese Cobalt)",
                    "LFP (Lithium Iron Phosphate)",
                    "Lead-acid",
                    "They're all the same"
                ],
                correctAnswer: 1,
                explanation: "LFP batteries typically achieve 3,000-5,000 cycles vs 1,000-2,000 for NMC, making them better for daily cycling."
            },
            {
                id: "bs-3",
                question: "What is LCOE?",
                options: [
                    "Low Carbon Output Energy",
                    "Levelized Cost of Energy - total cost divided by lifetime energy output",
                    "Large Capacity Operating Equipment",
                    "Lithium Cost of Equipment"
                ],
                correctAnswer: 1,
                explanation: "LCOE ($/MWh) allows comparison of different energy sources by dividing total lifetime cost by total energy produced."
            },
            {
                id: "bs-4",
                question: "What is 'depth of discharge' (DoD)?",
                options: [
                    "How fast a battery can charge",
                    "The percentage of battery capacity used before recharging",
                    "The voltage of the battery",
                    "The temperature limit for operation"
                ],
                correctAnswer: 1,
                explanation: "Deeper DoD means using more of the battery's capacity, which typically reduces cycle life but maximizes energy use."
            },
            {
                id: "bs-5",
                question: "Why are flow batteries particularly suited for long-duration storage?",
                options: [
                    "They charge faster",
                    "They're smaller",
                    "Energy capacity scales independently by increasing tank size",
                    "They use no chemicals"
                ],
                correctAnswer: 2,
                explanation: "Flow batteries store energy in liquid electrolytes in external tanks, so you can add capacity by simply using larger tanks."
            }
        ]
    },
    {
        id: "simulator",
        title: "Grid Simulator",
        description: "Interactive grid simulation and economics",
        path: "/simulator",
        icon: "PlayCircle",
        duration: "30 min",
        questions: [
            {
                id: "sim-1",
                question: "What is 'time-of-use' (TOU) pricing?",
                options: [
                    "A flat rate for electricity",
                    "Higher prices during peak demand periods, lower during off-peak",
                    "Prices based on how long you've been a customer",
                    "Government-regulated fixed prices"
                ],
                correctAnswer: 1,
                explanation: "TOU pricing incentivizes shifting consumption to off-peak hours, reducing strain on the grid during high-demand periods."
            },
            {
                id: "sim-2",
                question: "What is 'arbitrage' in the context of battery storage?",
                options: [
                    "Buying a battery at a discount",
                    "Charging when electricity is cheap and discharging when expensive",
                    "Comparing different battery brands",
                    "Negotiating utility contracts"
                ],
                correctAnswer: 1,
                explanation: "Energy arbitrage is a key revenue stream for batteries: buy low, sell high on the electricity market."
            },
            {
                id: "sim-3",
                question: "What is 'peak shaving' with battery storage?",
                options: [
                    "Using batteries during morning hours only",
                    "Reducing peak electricity demand by discharging batteries during high-demand periods",
                    "Lowering the voltage output",
                    "A type of battery maintenance"
                ],
                correctAnswer: 1,
                explanation: "Peak shaving reduces demand charges and grid stress by using stored energy during expensive peak periods."
            }
        ]
    },
    {
        id: "case-studies",
        title: "Case Studies",
        description: "Real-world examples of battery storage impact",
        path: "/case-studies",
        icon: "BookOpen",
        duration: "45 min",
        questions: [
            {
                id: "cs-1",
                question: "What happened during the Texas February 2021 grid crisis?",
                options: [
                    "Too much solar generation",
                    "Extreme cold caused generation failures and record demand",
                    "A cyber attack on the grid",
                    "Nuclear plant expansion"
                ],
                correctAnswer: 1,
                explanation: "Winter Storm Uri caused generators to fail while heating demand spiked, leading to days-long blackouts affecting millions."
            },
            {
                id: "cs-2",
                question: "The Hornsdale Power Reserve in South Australia demonstrated that batteries can:",
                options: [
                    "Only provide backup power",
                    "Respond faster than gas plants for frequency regulation",
                    "Replace all fossil fuels immediately",
                    "Only work in cold climates"
                ],
                correctAnswer: 1,
                explanation: "The Tesla 'Big Battery' proved that grid-scale batteries can provide frequency regulation faster and cheaper than gas turbines."
            },
            {
                id: "cs-3",
                question: "California's renewable storage mandate requires utilities to:",
                options: [
                    "Shut down all natural gas plants immediately",
                    "Install minimum amounts of energy storage to integrate renewables",
                    "Export excess power to other states",
                    "Build only solar, not wind"
                ],
                correctAnswer: 1,
                explanation: "California's mandate drives storage deployment to address the Duck Curve and integrate high levels of solar generation."
            }
        ]
    },
    {
        id: "live",
        title: "Live Grid Dashboard",
        description: "Real-time grid monitoring and data interpretation",
        path: "/live",
        icon: "Radio",
        duration: "20 min",
        questions: [
            {
                id: "lg-1",
                question: "What does a high 'renewable penetration' percentage indicate?",
                options: [
                    "The grid needs more coal plants",
                    "A large portion of current electricity comes from renewable sources",
                    "Batteries are fully charged",
                    "Electricity prices are high"
                ],
                correctAnswer: 1,
                explanation: "Renewable penetration shows how much of current generation comes from wind, solar, and other clean sources."
            },
            {
                id: "lg-2",
                question: "Why do electricity prices sometimes go negative?",
                options: [
                    "Data errors",
                    "Too much supply relative to demand, especially from renewables",
                    "Government subsidies",
                    "This never actually happens"
                ],
                correctAnswer: 1,
                explanation: "Negative prices occur when renewable generation exceeds demand. Generators pay to offload power rather than curtail."
            },
            {
                id: "lg-3",
                question: "Which ISO region typically has the highest solar penetration?",
                options: [
                    "PJM (Mid-Atlantic)",
                    "NYISO (New York)",
                    "CAISO (California)",
                    "ERCOT (Texas)"
                ],
                correctAnswer: 2,
                explanation: "CAISO (California) leads in solar deployment, regularly seeing 50%+ renewable penetration during midday hours."
            }
        ]
    },
    {
        id: "v2g",
        title: "V2G & Bidirectional Charging",
        description: "Vehicle-to-Grid technology and economics",
        path: "/v2g",
        icon: "Car",
        duration: "30 min",
        questions: [
            {
                id: "v2g-1",
                question: "What is V2G (Vehicle-to-Grid)?",
                options: [
                    "A video game about electric cars",
                    "Technology allowing EVs to send stored energy back to the power grid",
                    "A type of charging cable",
                    "A government regulation"
                ],
                correctAnswer: 1,
                explanation: "V2G enables EVs to act as distributed energy resources, providing grid services and backup power."
            },
            {
                id: "v2g-2",
                question: "What is the difference between V2G and V2H?",
                options: [
                    "They are the same thing",
                    "V2G sends power to the grid, V2H sends power to your home",
                    "V2H is for hydrogen vehicles",
                    "V2G is more expensive"
                ],
                correctAnswer: 1,
                explanation: "V2H (Vehicle-to-Home) powers your house directly, while V2G interacts with the utility grid for revenue or services."
            },
            {
                id: "v2g-3",
                question: "Which charging standard currently supports bidirectional power flow?",
                options: [
                    "Only Tesla Supercharger",
                    "CHAdeMO and CCS 2.0",
                    "None - V2G doesn't exist yet",
                    "Only household outlets"
                ],
                correctAnswer: 1,
                explanation: "CHAdeMO was the first standard to support V2G. CCS 2.0 has added bidirectional capability as well."
            },
            {
                id: "v2g-4",
                question: "Does using V2G typically void your EV's battery warranty?",
                options: [
                    "Yes, always",
                    "Depends on the manufacturer - Ford, GM, Nissan often support it",
                    "There are no EVs with V2G capability",
                    "No, warranties don't cover batteries"
                ],
                correctAnswer: 1,
                explanation: "Many manufacturers now explicitly support V2G/V2H. Tesla currently does not support V2G in most markets."
            },
            {
                id: "v2g-5",
                question: "What is a key benefit of V2G for the electricity grid?",
                options: [
                    "It makes gasoline cheaper",
                    "EVs can provide fast-responding frequency regulation and peak shaving",
                    "It eliminates the need for solar panels",
                    "It only benefits EV owners, not the grid"
                ],
                correctAnswer: 1,
                explanation: "Aggregated EVs can respond faster than traditional power plants, providing valuable grid stabilization services."
            }
        ]
    }
];

// Progress functions
const PROGRESS_KEY = "battery-grid-lms-progress";

export function getProgress(): UserProgress[] {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem(PROGRESS_KEY);
    if (!stored) {
        // Initialize with empty progress for all modules
        const initial: UserProgress[] = MODULES.map(m => ({
            moduleId: m.id,
            completed: false,
            score: null,
            lastAttempt: null
        }));
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(initial));
        return initial;
    }
    return JSON.parse(stored);
}

export function updateProgress(moduleId: string, score: number): void {
    if (typeof window === "undefined") return;
    const progress = getProgress();
    const idx = progress.findIndex(p => p.moduleId === moduleId);
    if (idx >= 0) {
        progress[idx] = {
            ...progress[idx],
            completed: score >= 70, // 70% to pass
            score,
            lastAttempt: new Date().toISOString()
        };
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    }
}

export function getModuleProgress(moduleId: string): UserProgress | undefined {
    return getProgress().find(p => p.moduleId === moduleId);
}

export function calculateOverallProgress(): { completed: number; total: number; percentage: number } {
    const progress = getProgress();
    const completed = progress.filter(p => p.completed).length;
    return {
        completed,
        total: MODULES.length,
        percentage: Math.round((completed / MODULES.length) * 100)
    };
}

export function isEligibleForCertificate(): boolean {
    const { percentage } = calculateOverallProgress();
    return percentage >= 80; // 80% of modules completed to get certificate
}

export function getAverageScore(): number {
    const progress = getProgress().filter(p => p.score !== null);
    if (progress.length === 0) return 0;
    const total = progress.reduce((sum, p) => sum + (p.score || 0), 0);
    return Math.round(total / progress.length);
}
