# Battery + Grid Economics — Backlog

**Last Updated:** January 11, 2026

---

## Production Data Source: GridStatus.io ⭐ NEW

> **Recommended API** for replacing simulated grid data

| Feature | Details |
|---------|---------|
| **URL** | https://www.gridstatus.io |
| **Coverage** | All 7 US ISOs (CAISO, ERCOT, PJM, NYISO, ISONE, MISO, SPP) |
| **Data** | Real-time load, LMPs, fuel mix, forecasts, ancillary services |
| **Access** | REST API + Python Client |
| **Free Tier** | 250 calls/month (~8/day) |
| **Docs** | https://www.gridstatus.io/docs |

### Integration Plan
1. Register for API key
2. Replace `generateRealtimeData()` in `gridData.ts`
3. Add caching layer (5-min intervals)
4. Fallback to simulation if API fails

### ⚠️ Data Licensing Considerations

| Use Case | Status | Notes |
|----------|:------:|-------|
| Educational display | ✅ OK | With attribution |
| Internal dashboard | ✅ OK | Standard use |
| Commercial redistribution | ⚠️ Check TOS | May need license |
| Reselling via own API | ❌ Likely not | GridStatus owns data |

**Stakeholder Risks:**
- **CTO**: Review TOS before production
- **Legal**: Add "Data provided by GridStatus.io" disclaimer
- **Partnerships**: Cannot resell third-party data

**Safest Option**: Current simulated data approach has zero licensing issues

---

## Production Readiness Items

| Item | Priority | Target | Notes |
|------|:--------:|--------|-------|
| GridStatus.io integration | 🔴 High | Production | Replace simulated data |
| Rate limiting for API | 🟡 Medium | Production | Needs Redis or edge middleware |
| WebSocket for real-time | 🟢 Low | Phase 4 | Currently uses 5-min polling |
| Redis caching layer | 🟢 Low | Production | For scaling API requests |
| API authentication (keys) | 🟡 Medium | Production | Currently open access |

---

## Legacy API Sources (Backup)

| Grid | API URL | Notes |
|------|---------|-------|
| CAISO | https://oasis.caiso.com | Direct OASIS API (complex) |
| ERCOT | https://www.ercot.com/gridinfo | Texas grid data |
| PJM | https://dataminer2.pjm.com | Mid-Atlantic |
| NYISO | https://www.nyiso.com/real-time-dashboard | New York ISO |

---

## Current Simulation Logic (Demo Mode)

| Region | Base Demand | Solar Factor | Wind Factor |
|--------|:-----------:|:------------:|:-----------:|
| CAISO | 25,000 MW | 35% | 10% |
| ERCOT | 45,000 MW | 15% | 25% |
| PJM | 30,000 MW | 15% | 10% |
| NYISO | 30,000 MW | 15% | 10% |

> **TODO:** Replace `generateRealtimeData()` and `generateHistoricalData()` in `gridData.ts` with real GridStatus.io API calls.

---

## Future Features

| Item | Priority | Target |
|------|:--------:|--------|
| OpenAPI/Swagger spec | 🟢 Low | Sprint 3 |
| Alert subscriptions | 🟢 Low | Future |
| Historical crisis data | 🟢 Low | Future |

---

## Technical Debt

| Item | Description |
|------|-------------|
| GridSimulator import error | Lint warning in `/simulator` page |
| @theme rule warning | CSS warning (non-blocking) |

---

## Sprint Status

| Sprint | Status |
|--------|:------:|
| Sprint 1 (Live Dashboard + API) | ✅ Complete |
| Sprint 2 (V2G Module) | ✅ Complete |
| Sprint 3 (LMS + Certificates) | 📋 Next |

---

## Cross-Project Opportunities

| Project | Integration | Notes |
|---------|-------------|-------|
| CarbonBuddy | Real carbon intensity | Use GridStatus for EV charging recommendations |

*This backlog is maintained for tracking post-Sprint items.*

