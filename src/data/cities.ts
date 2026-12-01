export type HurricaneCity = {
  slug: string;
  name: string;
  stateCode: string;
  stateName: string;
  region: string;
  risks: string[];
  planningNote: string;
  nearbyCounties: string[];
  overview: string;
  dateModified?: string;
  sourceCheck?: { date: string; scope: string };
  searchEntry?: {
    title: string;
    description: string;
    headline: string;
    summary: string;
    actions: Array<{ label: string; href: string; detail: string }>;
  };
  localHazards: Array<{
    heading: string;
    body: string;
  }>;
  evacuationFocus: string[];
  localSearches: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  officialResources?: Array<{
    name: string;
    description: string;
    url: string;
  }>;
  lat: number;
  lon: number;
};

export const hurricaneCities: HurricaneCity[] = [
  {
    slug: "orlando",
    dateModified: "2026-12-01",
    sourceCheck: { date: "2026-12-01", scope: "December 1: read Orange County Persons with Special Needs Program HTML for resident/visitor eligibility, registration channels, keeping information current, caregiver/equipment packing, animal wording and hospital boundary; no visible revision date. No form, individual assessment, opening, ride or admission verified. Shelter-page and hazard background retain the November 9 review scope; not freshly checked." },
    name: "Orlando",
    stateCode: "FL",
    stateName: "Florida",
    region: "Central Florida inland metro",
    risks: ["freshwater flooding", "tornadoes in rain bands", "tree damage", "extended outages"],
    nearbyCounties: ["Orange", "Seminole", "Osceola", "Lake", "Volusia"],
    planningNote: "Orlando hurricane planning focuses on rainfall flooding, tornadoes, falling trees, heat, and multi-day outages even when the storm center stays near the coast.",
    overview: "An Orlando hurricane tracker should not be used only to look for a landfall point. Central Florida can face long-duration tropical rain, flash flooding, tornadoes in outer bands, blocked roads, and power outages after a coastal storm moves inland. Check the current NHC path, then use Central Florida NWS alerts and Orange County emergency guidance for local decisions.",
    localHazards: [
      { heading: "Register Through Orange County and Pack for the Actual Care Need", body: "Orange County's Persons with Special Needs program accepts registration from residents and visitors who meet its eligibility criteria. Use the official online entry, call 311 or 407-836-3111, or ask a home-health, hospice, medical-equipment or senior-service agency to help register. Keep the county record current when contact details or needs change. Its packing list includes a caregiver if you have one, identification and medical-information cards, medication, equipment and supplies, and special dietary food. A nearby hospital is not a substitute destination: the county says hospitals do not provide shelter. Arrange emergency treatment through the appropriate emergency service when needed." },
      { heading: "Check the County for Shelter Activation", body: "A storm track near Orlando does not establish which shelters are open. Orange County officials select active special-needs sites. Use the county's current announcements or 311 to check a specific destination, and confirm caregiver, transport and pet arrangements separately. The resources below describe the process, not today's available beds or rides." },
      { heading: "Orlando Reading Task: Is Registration a Confirmed Ride?", body: "Illustrative scenario: a household has saved the special-needs registration entry and plans to request transport for an adult using powered equipment. There is no completed assessment, receiving-site confirmation or pickup instruction. Is transport confirmed? No. A registration lead or request is different from the county's response and event-specific arrangements. Record the needed assistance, request date, response, destination, equipment requirements and pickup instructions separately. Keep private care information off public posts." },
      { heading: "Rain and Freshwater Flooding", body: "Tropical systems can produce heavy rain across Central Florida after landfall. Avoid flooded roads and low-water crossings, and check local flood alerts even when winds are weakening." },
      { heading: "Tornadoes in Outer Bands", body: "Fast-moving rain bands can produce short-fuse tornado warnings far from the storm center. Keep phones charged and use official NWS warnings rather than relying on the hurricane category." },
      { heading: "Heat and Extended Outages", body: "Power loss after a storm can create dangerous indoor heat and disrupt refrigeration, medication, traffic signals, and communications. If electricity is necessary for care, contact the care or equipment provider early and ask Orange County about suitable assistance; do not assume a household battery or a shelter label establishes adequate power." }
    ],
    evacuationFocus: [
      "Follow Orange County and local emergency management instructions rather than coastal evacuation assumptions.",
      "Know alternate routes if flooding, trees, or traffic signals affect major roads.",
      "Prepare water, medication, cooling, chargers, and food for an extended outage.",
      "Monitor tornado and flood warnings as rain bands move through Central Florida.",
      "Separate a special-needs registration or request from the county's assessment and confirmed event pickup.",
      "Check the actual facility's opening and arrangements for care, caregivers and animals before traveling."
    ],
    localSearches: ["Orlando hurricane tracker", "is there a hurricane today in Orlando FL", "Orlando hurricane today", "Orlando NWS hurricane alerts", "Orlando hurricane radar"],
    faqs: [
      { question: "Can visitors register for Orange County's special-needs program?", answer: "The county includes visitors as well as residents who meet its eligibility criteria. Start with the county's registration channels and keep contact information current; registration alone is not a confirmed opening, ride or individual placement. Its special-needs FAQ welcomes service animals and ordinary domestic household pets but excludes reptiles; ask the actual receiving site about the animal and supplies before travel." },
      { question: "Is there a hurricane in Orlando today?", answer: "Check the current NHC storm context and Central Florida NWS alerts. Orlando can face rain, tornadoes, flooding, and outages even when no hurricane center is over the city." },
      { question: "Does Orlando evacuate for hurricanes?", answer: "Evacuation decisions depend on local orders, housing, flooding, medical needs, transportation, and destination. Follow Orange County and local emergency management instructions." },
      { question: "What is the main hurricane risk in Orlando?", answer: "Freshwater flooding, tornadoes in rain bands, falling trees, heat, and extended power outages are often more relevant than storm surge in inland Orlando." },
      { question: "Does Orange County special-needs registration guarantee a ride?", answer: "Do not treat a registration entry or request as a confirmed booking. Confirm eligibility, the county's response and event-specific pickup, destination and individual arrangements with the county and care team." },
      { question: "Are pet-friendly and special-needs shelters the same thing?", answer: "They describe different arrangements. Check the specific opened facility and the household's care and animal requirements. Ordinary pet acceptance and service-animal access are also different questions; do not infer either from a generic shelter label." }
    ],
    officialResources: [
      { name: "Orange County Emergency Management", description: "Official Orlando-area emergency information; check event-specific announcements for protective actions.", url: "https://www.orangecountyfl.net/EmergencySafety/EmergencyManagement.aspx" },
      { name: "Orange County Shelters", description: "Standing shelter requirements and pet-friendly distinctions. Confirm current openings with the county before traveling.", url: "https://www.orangecountyfl.net/EmergencySafety/shelters.aspx" },
      { name: "Orange County Persons with Special Needs", description: "Registration and assistance information, including 311 / 407-836-3111. Confirm individual status, destination and transport with the county.", url: "https://www.orangecountyfl.net/EmergencySafety/EmergencyMedicalServices/SpecialNeedsProgram.aspx" },
      { name: "NWS Melbourne", description: "Official National Weather Service alerts and forecasts for Orlando and Central Florida.", url: "https://www.weather.gov/mlb/" },
      { name: "National Hurricane Center", description: "Official tropical cyclone advisories, watches, warnings, and forecasts.", url: "https://www.nhc.noaa.gov/" }
    ],
    lat: 28.5383,
    lon: -81.3792
  },
  {
    slug: "miami",
    dateModified: "2026-11-02",
    sourceCheck: { date: "2026-11-02", scope: "Read Miami-Dade's storm-surge planning-zone explanation and linked lookup entry. No address, current order, assistance arrangement or live weather was verified; other local background was not reverified." },
    name: "Miami",
    stateCode: "FL",
    stateName: "Florida",
    region: "South Florida Atlantic coast",
    risks: ["storm surge", "evacuation traffic", "flash flooding", "tornadoes in rain bands"],
    nearbyCounties: ["Miami-Dade", "Broward", "Monroe"],
    planningNote:
      "Miami households should know their evacuation zone, flood exposure, bridge and causeway routes, and backup destination before a watch becomes a warning.",
    overview:
      "Miami hurricane risk is shaped by Atlantic storms approaching from the Bahamas, Caribbean systems moving north through the Florida Straits, and Gulf systems that cross South Florida or pull rain bands across the metro area. The biggest household decisions usually involve evacuation zone, storm surge exposure near Biscayne Bay and barrier islands, high-rise wind impacts, flash flooding on urban roads, and whether bridges or causeways could become unsafe before peak conditions.",
    localHazards: [
      {
        heading: "Storm Surge and Bay Flooding",
        body:
          "Miami-Dade neighborhoods near Biscayne Bay, Miami Beach, Key Biscayne, coastal canals, and low-lying shoreline areas should treat storm surge separately from wind category. A lower-category storm can still create life-threatening water if the track, tide, and bay setup are unfavorable."
      },
      {
        heading: "Urban Flooding and Drainage",
        body:
          "Heavy tropical rain can overwhelm streets, parking garages, underpasses, and neighborhood drainage even away from the immediate coast. Miami residents should avoid using ZIP code alone as a risk signal and check official flood and evacuation maps before deciding to stay."
      },
      {
        heading: "High-Rise and Condo Planning",
        body:
          "People in apartments and condos should plan for elevator outages, garage flooding, broken glass risk, limited water pressure, and building-specific instructions. A safe room, charged devices, printed contacts, and stair access can matter as much as supplies."
      },
      {
        heading: "Look Up the Miami-Dade Planning Zone",
        body: "Compare the full address with Miami-Dade's current local instructions. Its storm-surge planning zones and FEMA insurance flood zones answer different questions. Read NWS Miami-South Florida warnings for rain, wind and tornado hazards as well as the county's surge instructions. Save the detailed address lookup and building arrangements in the separate household planning record."
      },
      {
        heading: "Confirm Assistance Before Travel",
        body: "An updated warning can change the time available to use a saved transport plan. Contact the responsible service and receiving person for current arrangements; an assistance application or a building plan cannot confirm today's ride, shelter or elevator access. The standing guide has a dedicated handoff record for these confirmations."
      }
    ],
    evacuationFocus: [
      "Confirm your Miami-Dade evacuation zone before a watch is issued.",
      "Plan bridge or causeway timing early for barrier islands and coastal neighborhoods.",
      "Move vehicles out of flood-prone garages and low streets when local officials advise.",
      "Keep documents, medications, chargers, cash, and pet supplies ready to leave together."
    ],
    localSearches: [
      "Miami hurricane tracker",
      "Miami storm surge warning",
      "Miami evacuation zone hurricane",
      "Miami NWS alerts",
      "Miami hurricane radar"
    ],
    faqs: [
      {
        question: "Does Miami need to evacuate for every hurricane warning?",
        answer:
          "No. Evacuation depends on your official zone, storm surge forecast, housing type, flood exposure, and local orders. Miami residents in surge zones, barrier islands, mobile homes, or medically dependent households should decide earlier than inland residents in stronger buildings."
      },
      {
        question: "What is the main hurricane danger for Miami?",
        answer:
          "Miami can face storm surge near Biscayne Bay and beaches, damaging wind in high-rises and exposed neighborhoods, flash flooding from heavy rain, and tornadoes in outer bands. The highest danger depends on the storm track and official local alerts."
      },
      {
        question: "Should Miami residents watch the cone or local alerts first?",
        answer:
          "Use the NHC cone for storm-track context, but make decisions from local NWS alerts, Miami-Dade emergency management instructions, and evacuation-zone guidance. The cone does not show every surge, flood, or tornado hazard."
      }
    ],
    officialResources: [
      {
        name: "Miami-Dade Hurricane Readiness",
        description: "Official Miami-Dade evacuation, alert, shelter, and hurricane preparedness information.",
        url: "https://www.miamidade.gov/initiative/weather-ready/hurricanes/home.page"
      },
      {
        name: "Miami-Dade Storm Surge Planning Zone Lookup",
        description: "County-linked address map for surge planning zones; compare the result with current county evacuation instructions.",
        url: "https://experience.arcgis.com/experience/2ec553211f1e499f859618eee356f879"
      },
      {
        name: "NWS Miami-South Florida",
        description: "Official National Weather Service alerts and forecasts for Miami and South Florida.",
        url: "https://www.weather.gov/mfl/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 25.7617,
    lon: -80.1918
  },
  {
    slug: "tampa",
    dateModified: "2026-11-02",
    sourceCheck: { date: "2026-11-02", scope: "Read Hillsborough's evacuation-information page, HEAT entry, 2025/2026 map comparison and HART transport link. No address, activated service, current order or live weather was verified; other local background was not reverified." },
    name: "Tampa",
    stateCode: "FL",
    stateName: "Florida",
    region: "Tampa Bay and Florida Gulf Coast",
    risks: ["Tampa Bay storm surge", "evacuation route congestion", "freshwater flooding", "power outages"],
    nearbyCounties: ["Hillsborough", "Pinellas", "Pasco", "Manatee"],
    planningNote:
      "Tampa Bay storm surge and bridge access can drive decisions before peak wind, so residents should compare official evacuation zones with household mobility needs.",
    overview:
      "Tampa hurricane risk is dominated by the shape of Tampa Bay, surrounding low-lying neighborhoods, and the limited time needed for water and traffic problems to build once warnings are issued. Even when the storm center stays offshore, a track that pushes water into the bay can create dangerous surge for Tampa, St. Petersburg, Clearwater, coastal Hillsborough County, Pinellas County, and nearby barrier communities.",
    localHazards: [
      {
        heading: "Tampa Bay Storm Surge",
        body:
          "The bay can amplify water levels when a hurricane's wind field pushes water into the estuary. Residents should check county evacuation zones instead of relying on distance from the coastline or the storm category alone."
      },
      {
        heading: "Bridge and Barrier-Island Access",
        body:
          "Bridges, causeways, and barrier-island routes can become constrained before peak wind. Pinellas and coastal Hillsborough households should plan departure timing around local orders, shelter availability, pets, and medical needs."
      },
      {
        heading: "Rainfall and Power Outages",
        body:
          "Slow-moving tropical systems can bring freshwater flooding and multi-day outages across the metro area. Generator safety, medication cooling, phone charging, and food storage should be part of the local plan."
      },
      {
        heading: "Start With the Correct County's Address Map",
        body: "Use the actual county's current instruction for the address. Hillsborough's official page includes HEAT and both 2025 and 2026 map comparisons; a saved screenshot needs its version checked. A Tampa Bay place name does not identify the county responsible for the order. The standing guide walks through the saved lookup and transport record."
      },
      {
        heading: "Check Transport and Shelter Instructions Separately",
        body: "During an event, check the county's current shelter activation, transport and road notices alongside NWS Tampa Bay warnings. Hillsborough links HART emergency transport information, but a planning route does not confirm today's service. Recheck the proposed destination and any bridge dependency when local instructions change."
      }
    ],
    evacuationFocus: [
      "Check the official Hillsborough or Pinellas evacuation zone for your exact address.",
      "Decide early if you live near the bay, a canal, a barrier island, or a mobile home.",
      "Choose a route that does not depend on a single bridge or flood-prone road.",
      "Prepare for outages with safe generator placement, charging, food, and medicine plans."
    ],
    localSearches: [
      "Tampa hurricane tracker",
      "Tampa Bay storm surge",
      "Tampa evacuation zone",
      "Pinellas hurricane alerts",
      "Tampa hurricane radar"
    ],
    faqs: [
      {
        question: "Why is Tampa Bay storm surge a major concern?",
        answer:
          "Tampa Bay's shape can allow hurricane winds to push water into low-lying coastal areas. The surge risk depends on track, wind direction, timing, tide, and local elevation, so residents should use official evacuation-zone maps."
      },
      {
        question: "When should Tampa residents leave?",
        answer:
          "Leave when local officials order your zone to evacuate, or earlier if your household needs extra time for medical needs, pets, transportation, or mobility. Bridge and route constraints can develop before the strongest weather arrives."
      },
      {
        question: "Is being inland from Tampa Bay enough protection?",
        answer:
          "Not always. Inland areas may avoid surge but still face flooding rain, tornado warnings, tree damage, and extended power outages. Match your plan to both coastal water risk and inland weather alerts."
      }
    ],
    officialResources: [
      {
        name: "Hillsborough County Address and Evacuation Zone Lookup",
        description: "HEAT address lookup, current map versions, shelter resources, HART evacuation transport information and county alerts.",
        url: "https://hcfl.gov/residents/public-safety/emergency-management/find-evacuation-information"
      },
      {
        name: "Pinellas County Emergency Information",
        description: "Official Pinellas County evacuation zones, shelters, alerts, and Tampa Bay hurricane preparedness resources.",
        url: "https://pinellas.gov/emergency-information/"
      },
      {
        name: "NWS Tampa Bay",
        description: "Official National Weather Service alerts and forecasts for the Tampa Bay area.",
        url: "https://www.weather.gov/tbw/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 27.9506,
    lon: -82.4572
  },
  {
    slug: "houston",
    dateModified: "2026-11-02",
    sourceCheck: { date: "2026-11-02", scope: "Read Houston OEM navigation, Harris County Flood Warning System's interface and TxDOT route guidance. No live gauge, road, order, transport or care arrangement was verified; other local background was not reverified." },
    name: "Houston",
    stateCode: "TX",
    stateName: "Texas",
    region: "Upper Texas Gulf Coast",
    risks: ["bayou flooding", "coastal surge", "long-duration rainfall", "extended outages"],
    nearbyCounties: ["Harris", "Galveston", "Brazoria", "Chambers"],
    planningNote:
      "Houston planning should treat inland rainfall and bayou flooding as serious hurricane hazards even when the storm center is not directly over the city.",
    overview:
      "Houston hurricane risk is often less about the exact landfall point and more about rainfall duration, bayou response, coastal surge around Galveston Bay, and power interruption across a large metro area. A storm can make landfall well away from downtown Houston and still create dangerous flooding, road closures, tornado warnings, and outages for Harris County and surrounding communities.",
    localHazards: [
      {
        heading: "Bayou and Urban Flooding",
        body:
          "Houston's bayou network can rise quickly during tropical rainfall, especially when bands train over the same neighborhoods. Residents should avoid flooded roads, underpasses, and low-water crossings even when winds are below hurricane strength."
      },
      {
        heading: "Galveston Bay and Coastal Surge",
        body:
          "Galveston, Clear Lake, Baytown, and coastal parts of the metro can face surge and bay flooding while inland Houston faces rainfall. These hazards can peak at different times, so one countywide summary may not describe your exact risk."
      },
      {
        heading: "Long-Duration Outages",
        body:
          "Large, slow-moving storms can leave parts of the Houston area without power after the center passes. Households should plan for refrigerated medicine, charging, cooling, food safety, and safe generator use."
      },
      {
        heading: "Separate Coastal Evacuation From Inland Flood Decisions",
        body: "Read the relevant city or county's current instruction for the address. A coastal surge notice and an inland NWS flood warning cover different hazards and may apply to different places. Check both the warning's affected area and the local instruction instead of applying a Houston metro-wide stay-or-leave rule."
      },
      {
        heading: "Save Three Different Official Checks",
        body: "Use local emergency management for instructions, NWS Houston/Galveston for warnings, and the Harris County Flood Warning System for site-specific rainfall and water observations. Record the observation time and measurement type. Missing data is an unresolved check; a gauge cannot certify road access. The standing guide keeps those observations separate from transport and care confirmations."
      }
    ],
    evacuationFocus: [
      "Compare current local instructions with the full address, housing, flood and care needs.",
      "Know whether you are in a coastal surge zone, mobile home, flood-prone street, or medically vulnerable household.",
      "Pick routes that avoid bayous, underpasses, and historically flooded freeway sections.",
      "Keep water, fuel, medication, chargers, and cooling plans ready for extended outages."
    ],
    localSearches: [
      "Houston hurricane tracker",
      "Houston bayou flooding hurricane",
      "Houston NWS alerts",
      "Galveston Bay storm surge",
      "Houston hurricane power outage"
    ],
    faqs: [
      {
        question: "Should Houston residents evacuate for every hurricane?",
        answer:
          "There is no metro-wide answer for every household. Compare the actual local instruction and NWS warnings with the address, housing, coastal or inland flooding, transport and care needs. Confirm current arrangements with the responsible people and agencies."
      },
      {
        question: "What hurricane hazard matters most in Houston?",
        answer:
          "Flooding is often the biggest Houston hurricane hazard, especially bayou flooding and long-duration rainfall. Surge can be critical near Galveston Bay and the coast, while wind and outages remain important across the metro."
      },
      {
        question: "Why can Houston flood after a storm moves inland?",
        answer:
          "Tropical systems can slow down, pull moisture from the Gulf, and repeatedly send rain bands over the same area. Flooding can worsen after landfall even when the storm is weakening."
      }
    ],
    officialResources: [
      {
        name: "Houston Office of Emergency Management",
        description: "City preparedness, emergency instructions and AlertHouston registration; confirm current city orders directly here.",
        url: "https://houstonoem.org/"
      },
      {
        name: "Harris County Flood Warning System",
        description: "Local rainfall and water-level observations with timestamps; not a guarantee that a route or property is safe.",
        url: "https://www.harriscountyfws.org/"
      },
      {
        name: "ReadyHarris",
        description: "Official Harris County emergency alerts, preparedness, evacuation, and recovery information.",
        url: "https://www.readyharris.org/"
      },
      {
        name: "NWS Houston/Galveston",
        description: "Official National Weather Service alerts and forecasts for Houston, Galveston, and southeast Texas.",
        url: "https://www.weather.gov/hgx/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 29.7604,
    lon: -95.3698
  },
  {
    slug: "new-orleans",
    dateModified: "2026-12-01",
    sourceCheck: { date: "2026-12-01", scope: "December 1: read NOLA Ready Hurricane HTML, including City-Assisted Evacuation and Return to New Orleans sections; checked conditional assistance, transit planning and annual business reentry/approval process. No visible revision date. No activation, placard application, pickup, open shelter or return permission checked. October 27 flooding/Streetwise and retained hazard background were not freshly reviewed." },
    name: "New Orleans",
    stateCode: "LA",
    stateName: "Louisiana",
    region: "Southeast Louisiana and Mississippi River delta",
    risks: ["levee and drainage stress", "storm surge", "low-lying roads", "extended outages"],
    nearbyCounties: ["Orleans", "Jefferson", "St. Bernard", "Plaquemines"],
    planningNote:
      "New Orleans households should make route, fuel, medical, pet, and document decisions early because low-lying routes and long-drive evacuations can become constrained.",
    overview:
      "New Orleans hurricane risk combines Gulf storm surge, levee and drainage considerations, low elevation, parish-by-parish evacuation decisions, and long outbound travel times. The city and nearby parishes can face very different timing for surge, rainfall, road closures, and power loss, so residents need a plan that starts before a warning becomes urgent.",
    localHazards: [
      {
        heading: "Plan City-Assisted Evacuation Before Activation",
        body: "If you cannot leave without help, read NOLA Ready's City-Assisted Evacuation section before a storm threatens. Its plan describes transport when the city activates assistance during a mandatory evacuation; it is not a standing ride service. Text EVACNOLA to 77295 for evacuation information as described by the city, and use current official announcements to confirm what has actually opened. Do not travel to a historical Evacuspot or a planned transportation hub based on an old screenshot. Pickup arrangements, operating times and destinations must come from the current city instructions, not this planning page."
      },
      {
        heading: "Confirm Medical and Mobility Transport Separately",
        body: "NOLA Ready directs people with medical or mobility needs to add relevant details to a Smart911 profile and seek help through 311 if needed. Some residents may qualify for home pickup; creating a profile does not guarantee an immediate ride or establish that a shelter can support every device. Record the phone used for callbacks, caregiver, mobility equipment, provider instructions and backup destination. Ask how pets and necessary supplies can travel under the activated plan. If routine assistance is not confirmed, keep that gap visible rather than writing transportation complete; call 911 for a life-threatening emergency."
      },
      {
        heading: "Read Street Flood Reports Without Assuming a Clear Route",
        body: "NOLA Ready links Streetwise for reported street flooding and traffic incidents. Compare a report's location and time with your intended route, then check city closures and current NWS flood warnings. An unmarked street is not certified passable, and a route saved yesterday may not work today. Do not drive into floodwater to test depth. Report non-emergency drainage problems or clogged drains through 311; use 911 for immediate threats to life. Parking restrictions may change during an event, but a preparedness page does not mean they are currently suspended."
      },
      {
        heading: "Make an Orleans Parish Decision Record",
        body: "Write the address and parish, official instruction and issue time, who is leaving, transport confirmation, destination contact and next check time. For a family split between Orleans and Jefferson, St. Bernard or Plaquemines, keep a separate instruction line for each parish. A mandatory city evacuation means residents and visitors must leave; do not substitute a neighboring parish's announcement or a forecast category for the applicable order. Recheck the record if transport fails, medical needs change or the destination becomes unavailable. The unresolved item should identify a responsible caller and fallback rather than an assumed service."
      },
      { heading: "Keep Business Reentry Separate From the Household Return", body: "NOLA Ready says businesses return before residents after a mandatory evacuation so essential services can restart. Its early business-reentry process requires annual registration through the city's One Stop App, an assigned tier and approval; applying does not itself produce a valid placard. A worker's early-access instruction does not establish that the rest of a household or hotel guests may return. Keep the business authorization, current public-return announcement and actual route controls as three separate checks. Before restarting a household trip, confirm who the announcement covers and whether the home or accommodation can receive you. This planning description grants no access." },
      {
        heading: "Levees, Surge, and Low Elevation",
        body:
          "New Orleans residents should follow official parish guidance because levee-protected areas, outside-levee communities, and low-lying roads do not share the same risk. Storm surge can threaten routes and surrounding parishes before the worst wind arrives."
      },
      {
        heading: "Drainage and Street Flooding",
        body:
          "Heavy rain can create street flooding even when surge is not the primary hazard. Parking location, pump conditions, drainage advisories, and road closures should be checked early."
      },
      {
        heading: "Long Evacuation Timing",
        body:
          "Evacuating from southeast Louisiana can mean long drives, fuel planning, pets, medical equipment, and hotel or shelter decisions. Waiting for certainty can leave too little time for households that need assistance."
      }
    ],
    evacuationFocus: [
      "Track Orleans, Jefferson, St. Bernard, and Plaquemines parish instructions separately.",
      "Decide early if you live outside levee protection, in a mobile home, or with medical equipment needs.",
      "Pack documents, prescriptions, chargers, pet records, cash, and route information together.",
      "Plan fuel and lodging before outbound traffic increases."
    ],
    localSearches: [
      "New Orleans hurricane tracker",
      "New Orleans evacuation hurricane",
      "New Orleans storm surge",
      "Orleans Parish hurricane alerts",
      "New Orleans power outage hurricane"
    ],
    faqs: [
      { question: "Does a New Orleans business reentry placard let my household return?", answer: "Do not use a business-access assignment as general public return permission. NOLA Ready separates early business reentry from residents' return and requires annual business registration and approval. Check the current instruction for the people traveling, actual road access and destination readiness separately." },
      {
        question: "When should New Orleans residents evacuate?",
        answer:
          "Follow parish evacuation orders and leave earlier if your household needs extra time for medical, transportation, mobility, pet, or long-distance travel needs. Low-lying routes and traffic can become constrained before peak wind."
      },
      {
        question: "Is New Orleans protected from hurricane flooding?",
        answer:
          "Levees and drainage systems reduce some risks but do not remove them. Residents should still follow official parish guidance, monitor surge and rainfall alerts, and understand whether they live inside or outside specific protection areas."
      },
      {
        question: "What should New Orleans households prepare first?",
        answer:
          "Start with people and documents: prescriptions, medical equipment plans, IDs, insurance records, pet supplies, fuel, chargers, cash, and a destination or shelter option."
      }
    ],
    officialResources: [
      { name: "NOLA Ready return and business reentry", description: "Annual business registration and approved early-access tiers; read public return announcements separately.", url: "https://ready.nola.gov/plan/hurricane/#return" },
      { name: "NOLA Ready city-assisted evacuation plan", description: "Read the CAE section, assistance and transport planning; confirm activation and pickup instructions in current city announcements.", url: "https://ready.nola.gov/plan/hurricane/#cae" },
      { name: "NOLA Ready flooding guidance and Streetwise", description: "Official flooding instructions with the city's Streetwise incident-map link and reporting guidance.", url: "https://ready.nola.gov/plan/flooding/" },
      {
        name: "NOLA Ready",
        description: "Official New Orleans emergency alerts, evacuation, shelter, and hurricane preparedness information.",
        url: "https://ready.nola.gov/"
      },
      {
        name: "NWS New Orleans/Baton Rouge",
        description: "Official National Weather Service alerts and forecasts for southeast Louisiana.",
        url: "https://www.weather.gov/lix/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 29.9511,
    lon: -90.0715
  },
  {
    slug: "virginia-beach",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read the city's Evacuating and Evacuation Centers HTML for named crossings, conditional I-64 reversal and announced openings. No visible article revision dates. No current order, crossing, center opening or household arrangement was checked; retained hazard background was not reverified." },
    name: "Virginia Beach",
    stateCode: "VA",
    stateName: "Virginia",
    region: "Hampton Roads and Virginia coast",
    risks: ["tidal flooding", "storm surge", "bridge and tunnel disruption", "tree damage"],
    nearbyCounties: ["Virginia Beach", "Norfolk", "Chesapeake", "Hampton"],
    planningNote:
      "Virginia Beach residents should watch tidal flooding, Chesapeake Bay impacts, bridge and tunnel constraints, and inland tree damage during coastal tropical systems.",
    overview:
      "Virginia Beach hurricane risk comes from Atlantic surge, Chesapeake Bay and tidal flooding, bridge-tunnel constraints, tree damage, and power outages as storms recurve up the coast or move inland from the Carolinas. A weakening tropical system can still push water into low-lying neighborhoods and create dangerous travel conditions across Hampton Roads.",
    localHazards: [
      {
        heading: "Identify the Crossing by Its Full Name",
        body:
          "The city's evacuation page explicitly excludes the Chesapeake Bay Bridge-Tunnel as a designated hurricane evacuation route because of wind exposure. Its listed alternatives include I-664 North through the Monitor-Merrimac Memorial Bridge-Tunnel. These are different crossings, not interchangeable names for a route out of Hampton Roads. Write the full crossing name and road number into the journey record, then compare them with the current official instructions. A bridge appearing in a standing route list still needs an event-specific operating check."
      },
      {
        heading: "Separate a Reversal Plan From an Activated Lane",
        body:
          "Virginia Beach describes I-64 lane reversal as conditional on a governor's order. The plan includes controlled entrances and exits, so a remembered ramp or ordinary navigation instruction cannot establish access to reversed lanes. Before departure, record the announced route, the lane-control instruction, the needed exits and the time checked. If traffic changes the journey, use current official directions and confirm the receiving destination can still accommodate the household. Do not select an exposed crossing solely because a navigation app estimates a shorter trip."
      },
      {
        heading: "Confirm a Receiving Place Before Choosing the Route",
        body:
          "The city describes evacuation centers as a last resort and says only selected centers may open during a particular emergency. Locations and opening times are announced through city communications and local media. First confirm an accepting host or an activated center, then check transport, equipment, caregiver and animal arrangements with the responsible people. The standing Virginia Beach preparedness guide on this site explains the longer household record; the immediate task here is to match the destination and actual travel instruction rather than treating every route as equally usable."
      },
      {
        heading: "Exercise: Two Bridge-Tunnels, One Wrong Assumption",
        body: "Fictional example: a household reads that the Monitor-Merrimac Memorial Bridge-Tunnel appears in the city plan, but saves a navigation route through the Chesapeake Bay Bridge-Tunnel instead. It also assumes I-64 reversal is already active. What needs correction? Answer: the crossing identity and lane status. The city excludes the Chesapeake Bay crossing from designated hurricane evacuation routes, and reversal requires an actual order. Record the correct named route, current conditions, allowed entrances and an accepting destination. This exercise supplies no present crossing or evacuation status."
      }
    ],
    evacuationFocus: [
      "Check Virginia Beach evacuation zone guidance and coastal flood alerts together.",
      "Plan around bridge-tunnel restrictions, not just the storm center location.",
      "Move vehicles away from flood-prone streets and trees when local guidance supports it.",
      "Prepare for outages with chargers, medication plans, radio, and safe generator rules."
    ],
    localSearches: [
      "Virginia Beach hurricane tracker",
      "Virginia Beach tidal flooding",
      "Hampton Roads hurricane alerts",
      "Virginia Beach evacuation zone",
      "Virginia Beach storm surge"
    ],
    faqs: [
      {
        question: "Does Virginia Beach get hurricane storm surge?",
        answer:
          "Yes. Virginia Beach can face oceanfront surge, Chesapeake Bay impacts, and tidal flooding, especially when storm wind direction and tide timing push water into low-lying areas."
      },
      {
        question: "Why do bridge-tunnels matter during a Virginia Beach hurricane threat?",
        answer:
          "Bridge-tunnels can be affected by high wind, flooding, traffic, and official restrictions. Evacuation and shelter decisions should account for those route constraints before weather deteriorates."
      },
      {
        question: "Can a tropical storm still be dangerous for Virginia Beach?",
        answer:
          "Yes. Tropical storms can produce coastal flooding, tornado warnings, heavy rain, tree damage, and outages even without major-hurricane wind at landfall."
      },
      {
        question: "Are the Chesapeake Bay and Monitor-Merrimac bridge-tunnels interchangeable evacuation routes?",
        answer: "No. The city excludes the Chesapeake Bay Bridge-Tunnel from designated hurricane evacuation routes and lists I-664 North through the Monitor-Merrimac Memorial Bridge-Tunnel among alternatives. Check the actual event instructions and operating conditions."
      },
      {
        question: "Does the I-64 reversal plan mean reversed lanes are open now?",
        answer: "No. The city says only the governor can order reversal. Check the announced lane controls and entrances for the event instead of treating the standing plan as an activation notice."
      }
    ],
    officialResources: [
      {
        name: "Virginia Beach Emergency Management",
        description: "Official Virginia Beach emergency alerts, evacuation zone, shelter, and preparedness information.",
        url: "https://emergency.virginiabeach.gov/"
      },
      { name: "Virginia Beach Evacuating", description: "Named routes and conditional lane reversal; verify current instructions separately.", url: "https://oem.virginiabeach.gov/emergency-preparedness/during/evacuating" },
      { name: "Virginia Beach Evacuation Centers", description: "How selected locations and opening times are announced.", url: "https://oem.virginiabeach.gov/emergency-preparedness/during/evacuation-centers" },
      {
        name: "NWS Wakefield",
        description: "Official National Weather Service alerts and forecasts for Virginia Beach and Hampton Roads.",
        url: "https://www.weather.gov/akq/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 36.8529,
    lon: -75.9779
  },
  {
    slug: "fort-myers",
    dateModified: "2026-11-10",
    sourceCheck: { date: "2026-11-06", scope: "Read the City of Fort Myers' April 30, 2026 Emergency Debris Removal ROE notice. County emergency, evacuation and shelter entries redirected to leefl.gov and returned HTTP 403, so county rules and current status could not be checked. The task is illustrative; no signed form, authorized work, debris collection, safe road, building, current order or individual property was verified. Broader Ian and hazard background was not rechecked." },
    name: "Fort Myers",
    stateCode: "FL",
    stateName: "Florida",
    region: "Southwest Florida Gulf Coast",
    risks: ["Caloosahatchee flooding", "storm surge", "barrier-island access", "extended outages"],
    nearbyCounties: ["Lee", "Charlotte", "Collier"],
    planningNote:
      "Fort Myers households should treat storm surge, river flooding, and barrier-island access as early decisions because routes can become limited before peak wind.",
    overview:
      "Fort Myers hurricane risk centers on the shallow Gulf shelf, the Caloosahatchee River, low-lying neighborhoods, and nearby barrier islands such as Sanibel, Captiva, and Fort Myers Beach. Hurricane Ian showed how a major Gulf hurricane can combine destructive surge, wind, debris, bridge impacts, and long recovery timelines across Lee County. Residents should use official evacuation zones and local orders instead of judging risk by inland distance alone.",
    localHazards: [
      {
        heading: "Gulf Surge and Barrier Islands",
        body:
          "Fort Myers Beach, Sanibel, Captiva, Pine Island, and coastal Lee County can face severe surge and access problems when Gulf water is pushed toward shore. Bridge timing and island evacuation orders can matter before wind peaks."
      },
      {
        heading: "River and Urban Flooding",
        body:
          "The Caloosahatchee and local drainage systems can worsen flooding during heavy tropical rain, especially when surge or high tide slows water movement. Vehicles should be moved from low streets when officials advise."
      },
      {
        heading: "Long Recovery Needs",
        body:
          "Southwest Florida hurricanes can disrupt power, cell service, bridges, fuel, and medical access. Households should prepare documents, medicine, cooling plans, and backup destinations before a warning becomes urgent."
      },
      {
        heading: "Read the City's April 30, 2026 ROE Notice",
        body: "The City of Fort Myers published an Emergency Debris Removal Right of Entry notice for communities with gated access or private roadways. It asks residents or managers to arrange permission in advance so city staff and contractors can enter private roads for emergency debris work. The notice also asks for the community's HOA or condominium association insurance policy with the form. These are requirements described in that city notice, not universal rules for every Lee County property or a promise that work is scheduled."
      },
      {
        heading: "Fort Myers Reading Task: Whose Entry Is Authorized?",
        body: "Illustrative scenario: a community manager completes a debris-removal ROE, and a resident concludes that their flooded private road and home are safe to enter. Does the form establish that? No. The notice concerns permission for city staff and contractors to enter private roads for the stated work. It does not certify road conditions, authorize residents to disregard reentry restrictions, inspect a building or confirm a collection date. Keep the work permission separate from safety, access and service status."
      },
      {
        heading: "Keep the Address and Jurisdiction With the Notice",
        body: "Record whether the property is in the City of Fort Myers, another municipality or an unincorporated part of Lee County before applying an instruction. The City of Fort Myers notice is not automatically a Fort Myers Beach or Sanibel rule. For a private-road community, ask its authorized manager who handles the ROE, what was submitted, whether the city accepted it and what the actual work scope is. Do not place private insurance documents in a public household log."
      },
      {
        heading: "Separate Four Recovery Confirmations",
        body: "Keep four entries: local reentry permission for the actual location; exact public and private route conditions; qualified building and utility assessments; and debris-work request, acceptance and schedule. A successful entry in one column does not fill the others. If a county web entry is unavailable, use another official county contact or current announcement; a failed website check is not an all-clear. Save the response and its limits instead of assuming the restriction has ended."
      }
    ],
    evacuationFocus: [
      "Check the Lee County evacuation zone for your exact address.",
      "Leave early if you are on a barrier island, in a mobile home, or near surge-prone water.",
      "Plan for bridge access and post-storm reentry restrictions.",
      "Pack insurance records, photos, prescriptions, chargers, cash, and pet supplies.",
      "Confirm which municipality or county instruction applies to the property; keep debris-work permission separate from reentry and road safety."
    ],
    localSearches: [
      "Fort Myers hurricane tracker",
      "Fort Myers storm surge",
      "Lee County evacuation zone",
      "Fort Myers Beach hurricane alerts",
      "Fort Myers hurricane recovery"
    ],
    faqs: [
      {
        question: "Why is Fort Myers storm surge risk so high?",
        answer:
          "The shallow Gulf shelf, low-lying coastline, barrier islands, and river connections can allow hurricane-driven water to move far inland. Official surge forecasts and evacuation zones should guide decisions."
      },
      {
        question: "Should Fort Myers residents evacuate from barrier islands early?",
        answer:
          "Yes, residents on barrier islands or in surge zones should follow Lee County orders and leave early enough to avoid bridge, traffic, and shelter constraints."
      },
      {
        question: "What should Fort Myers households prepare first?",
        answer:
          "Start with evacuation zone, documents, medication, fuel, pet supplies, chargers, and a destination outside the surge area."
      },
      {
        question: "Does a debris-removal Right of Entry mean my property is safe?",
        answer: "No. The City of Fort Myers notice addresses permission for staff and contractors to enter private roads for emergency debris removal. Reentry, route conditions, building safety and actual service scheduling require separate confirmation."
      },
      {
        question: "Can I apply the City of Fort Myers ROE notice everywhere in Lee County?",
        answer: "Do not assume so. Confirm the property's jurisdiction and the responsible authority. A city notice is not automatically a countywide policy or an instruction for Fort Myers Beach, Sanibel or every private-road community."
      }
    ],
    officialResources: [
      {
        name: "City of Fort Myers: April 30, 2026 Debris ROE Notice",
        description: "Read the dated private-road work-permission notice and its linked form. This is not reentry permission, road certification or a current collection booking.",
        url: "https://fortmyers.gov/CivicAlerts.aspx?AID=1841"
      },
      {
        name: "Lee County Emergency Management",
        description: "Official Lee County evacuation zones, alerts, shelters, and hurricane preparedness information.",
        url: "https://www.leegov.com/publicsafety/emergencymanagement"
      },
      {
        name: "NWS Tampa Bay",
        description: "Official National Weather Service alerts and forecasts for much of southwest Florida.",
        url: "https://www.weather.gov/tbw/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 26.6406,
    lon: -81.8723
  },
  {
    slug: "key-west",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read Monroe County Evacuation Information, Special Needs Registry, Shelters and resident reentry sticker HTML. Checked five departure zones versus three reentry regions and the separate Key West city sticker. No visible article revision dates. No address, current order, shelter opening, application, ride, medical placement or return permission was verified; retained hazard background was not reverified." },
    name: "Key West",
    stateCode: "FL",
    stateName: "Florida",
    region: "Florida Keys and Lower Keys",
    risks: ["island evacuation timing", "storm surge", "limited routes", "marine hazards"],
    nearbyCounties: ["Monroe", "Miami-Dade"],
    planningNote:
      "Key West residents should decide early because the Overseas Highway, bridges, shelters, fuel, and medical access can become constrained before severe weather arrives.",
    overview:
      "Key West hurricane risk is different from mainland Florida because the city sits at the end of a long island chain with one primary road connection to the mainland. Tropical systems moving through the Florida Straits, western Caribbean, or Gulf can bring surge, wind, marine hazards, and supply interruptions. The most important decision is often when to leave, not whether the storm center is aimed exactly at Key West.",
    localHazards: [
      {
        heading: "Write Down the Departure Zone, Not the Sticker Number",
        body:
          "Monroe County's evacuation page divides the Keys into five departure zones. Zone 1 covers mile markers 0 through 6, including the Key West end of the chain. Record the zone for the actual lodging or home, then read the order's resident or visitor scope and timing. The county's Upper, Middle and Lower Keys reentry regions are a different system. A number on a return sticker cannot tell you when to depart. Save the official instruction and its publication time alongside the address so another household member can check the same decision."
      },
      {
        heading: "Confirm the Receiving Place Before Driving Up the Keys",
        body:
          "U.S. 1 connects the island chain, but a road name alone leaves the travel plan incomplete. Record the destination, acceptance of household members and pets, transport, fuel and contact method. Monroe County publishes different in-county and mainland shelter arrangements; use the event's opening announcement to select a receiving place. A school appearing in standing guidance is a candidate to check, not evidence that its doors are open. Visitors should resolve rental checkout and onward lodging separately from the county evacuation instruction."
      },
      {
        heading: "Move a Care Request Through Each Confirmation",
        body:
          "The county's Special Needs Registry describes medical review by the Florida Department of Health. Keep application status, eligibility assessment, transport instructions and receiving care as separate entries. Update the contact and medical information used by the program, and arrange treatment continuity with the care provider. A submitted form leaves important questions open: who will contact the resident, what equipment travels, who accompanies them and where care can continue? Follow the county's actual instructions for the event rather than assuming that registration has booked an accessible vehicle or medical bed."
      },
      {
        heading: "Exercise: Departure Zone and Return Sticker",
        body: "Fictional example: a Key West household has recorded evacuation Zone 1 and owns a Key West resident sticker. Does that mean it may return as soon as an announcement mentions reentry region 1? Answer: no. Monroe explicitly separates its evacuation zones from reentry regions, and Key West uses its own white city sticker rather than the county's barcoded stickers. Read the return announcement's geography, eligible people and access conditions. The useful completed task is a record of the applicable instruction and required identification, not a guess based on matching numbers. This example establishes no current evacuation or return status."
      }
    ],
    evacuationFocus: [
      "Follow Monroe County evacuation orders and timing for residents and visitors.",
      "Do not wait until the last safe travel window on U.S. 1.",
      "Secure boats and waterfront property while conditions are still calm.",
      "Pack IDs, prescriptions, pet records, cash, chargers, water, and lodging details."
    ],
    localSearches: [
      "Key West hurricane tracker",
      "Florida Keys evacuation hurricane",
      "Key West storm surge",
      "Monroe County hurricane alerts",
      "Overseas Highway hurricane evacuation"
    ],
    faqs: [
      {
        question: "Why should Key West residents decide earlier than mainland residents?",
        answer:
          "Key West depends on limited island routes, bridge access, fuel, shelters, and long travel time to safer inland areas. Waiting can reduce options quickly."
      },
      {
        question: "Are Monroe evacuation and reentry zones the same?",
        answer: "No. The county describes five evacuation zones and three county reentry regions. Key West also uses its own city resident sticker. Read the applicable departure or return announcement rather than equating the numbers."
      },
      {
        question: "Does a Monroe Special Needs application confirm a ride?",
        answer: "The county describes medical review and event instructions. Confirm assessment status, transport, equipment and receiving care separately; a submitted application does not establish all of those arrangements."
      },
      {
        question: "Is Key West vulnerable to storm surge?",
        answer:
          "Yes. Low elevation and water on all sides make storm surge and marine hazards serious even when wind category is not the only concern."
      },
      {
        question: "Should visitors leave Key West before residents?",
        answer:
          "Visitors should follow Monroe County guidance. Tourist evacuations may be ordered earlier to reduce traffic and preserve resources for residents."
      }
    ],
    officialResources: [
      {
        name: "Monroe County Evacuation Information",
        description: "Five departure zones, phased evacuation and links to shelter and assistance planning.",
        url: "https://www.monroecounty-fl.gov/897/Evacuation-Information"
      },
      { name: "Monroe Special Needs Registry", description: "Application review and care-planning information; confirm event arrangements separately.", url: "https://www.monroecounty-fl.gov/148/Special-Needs-Registry" },
      { name: "Monroe Resident Reentry Stickers", description: "County reentry regions and the separate Key West city sticker.", url: "https://www.monroecounty-fl.gov/916/Resident-Reentry-Vehicle-Windshield-Stic" },
      {
        name: "NWS Key West",
        description: "Official National Weather Service alerts and forecasts for the Florida Keys.",
        url: "https://www.weather.gov/key/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 24.5551,
    lon: -81.78
  },
  {
    slug: "jacksonville",
    dateModified: "2026-12-01",
    sourceCheck: { date: "2026-12-01", scope: "December 1: read JaxReady JTA Evacuation Information HTML for the two public-shelter transport methods, announced cutoff and special-needs annual preregistration; no visible revision date. No current shuttle, pickup point, service time, address, shelter or ride tested. October 27 medical-registration detail and zone-lookup review retained; not freshly checked." },
    name: "Jacksonville",
    stateCode: "FL",
    stateName: "Florida",
    region: "Northeast Florida and St. Johns River",
    risks: ["St. Johns River flooding", "coastal surge", "bridge impacts", "tree damage"],
    nearbyCounties: ["Duval", "St. Johns", "Nassau", "Clay"],
    planningNote:
      "Jacksonville households should watch both Atlantic coastal alerts and St. Johns River flooding because water impacts can arrive from multiple directions.",
    overview:
      "Jacksonville hurricane risk includes Atlantic beach surge, St. Johns River flooding, heavy rainfall, tornado warnings, bridge restrictions, and widespread tree-related outages. A storm does not need to make direct landfall in Duval County to push water up the river or create hazardous travel across the metro area.",
    localHazards: [
      {
        heading: "Look Up the Duval Address Before Reading an Order",
        body: "Use the Jacksonville evacuation-zone address search linked below for the actual home, workplace or care address. Save the returned zone, exact address and date checked, then match it against the zones named in current Duval instructions. A zone lookup is a planning classification, not an active order or a guarantee that nearby streets are dry. Repeat the lookup for a proposed destination rather than assuming another Jacksonville address has the same exposure. If the result is ambiguous, resolve it with local emergency management before the storm; do not guess from a neighboring map pin."
      },
      {
        heading: "Check JTA Shelter Transport and Its Cutoff",
        body: "JaxReady's JTA evacuation plan describes free transportation to open public shelters during an evacuation order, not a general-purpose ride to a hotel or another city. The standing page describes two ways to board: an Evacuation Shuttle on a regular JTA route before the announced cutoff, or one of its four designated public pickup locations. A designated pickup location is a boarding point, not proof that the building is your receiving shelter. Reopen the official JTA page and current announcements to confirm the selected method, activation, destination and cutoff before leaving. A normal route listing does not prove evacuation service is running. Write down your route or pickup method, the current cutoff, essential supplies and what to do if the first option fails. Confirm accessibility and caregiver needs separately; do not wait at a stop after service ends expecting an automatic pickup."
      },
      {
        heading: "Renew Special Medical Needs Registration Each Year",
        body: "JaxReady directs eligible residents with electricity, oxygen or other qualifying needs to the Florida special-needs registry. Registration must be renewed annually and should be completed well before a storm. Keep the acceptance or eligibility communication and a working callback number; an application is not an instant pickup reservation. The published process describes health-department contact when the registrant's zone is evacuated to confirm intentions and transport needs. A caregiver or family member must accompany the registrant under the local instructions. Confirm device, medicine and care arrangements with providers instead of assuming a shelter supplies everything."
      },
      {
        heading: "Keep River Risk Separate From Route Availability",
        body: "For a riverfront household, save the relevant NWS flood statement's location, issue time, forecast period and instructions as well as the Duval evacuation-zone result. Tide, rainfall and flow can sustain St. Johns River impacts after the cyclone center moves away. Do not treat a weakening wind category or an expired coastal warning as proof river flooding has ended. Check current local bridge and road announcements before departure; no address-zone result establishes bridge access. Keep a backup destination and transport contact that do not depend on an unverified crossing, and never drive through standing water to test a route."
      },
      {
        heading: "St. Johns River Flooding",
        body:
          "Wind, tide, rain, and river flow can combine to raise water levels along the St. Johns. Riverfront neighborhoods should monitor flood statements and local emergency guidance even after the storm center passes."
      },
      {
        heading: "Beaches and Coastal Surge",
        body:
          "Jacksonville Beach, Atlantic Beach, Neptune Beach, and Mayport can face ocean surge, erosion, and road closures during coastal tropical systems."
      },
      {
        heading: "Bridge and Power Disruption",
        body:
          "Jacksonville's bridges and tree canopy can turn wind and flooding into transportation and outage problems. Households should prepare for route changes and multi-day power interruptions."
      }
    ],
    evacuationFocus: [
      "Check Duval County evacuation zones and beach community instructions.",
      "Watch river flood alerts in addition to coastal warnings.",
      "Choose routes that do not rely on low bridges or flood-prone roads.",
      "Prepare for tree damage, outages, charging, medicine, and safe generator use."
    ],
    localSearches: [
      "Jacksonville hurricane tracker",
      "Jacksonville St Johns River flooding",
      "Duval County evacuation zone",
      "Jacksonville Beach storm surge",
      "Jacksonville hurricane alerts"
    ],
    faqs: [
      { question: "Is a designated JTA evacuation pickup point my shelter?", answer: "Not necessarily. JaxReady lists pickup points as a way to board transport to open public shelters. Check the current operating instruction, receiving destination and announced cutoff. Special-needs evacuation requires city preregistration, which the page says does not carry over from year to year; a regular shuttle listing does not replace that process." },
      {
        question: "Can Jacksonville flood from the St. Johns River during a hurricane?",
        answer:
          "Yes. Wind, tide, rainfall, and river flow can combine to create flooding along the St. Johns even when the storm center is not directly over Jacksonville."
      },
      {
        question: "Do Jacksonville beach communities have different hurricane risk?",
        answer:
          "Yes. The beaches and Mayport have greater ocean surge and erosion exposure, while inland Jacksonville may face river flooding, wind, and outages."
      },
      {
        question: "What should Jacksonville residents check first?",
        answer:
          "Check Duval County evacuation zones, NWS coastal and river flood alerts, bridge guidance, and your household's power and medical needs."
      }
    ],
    officialResources: [
      { name: "Jacksonville evacuation-zone address search", description: "Look up the actual Duval address, save the planning zone and compare it with current local orders; not a road-status map.", url: "https://maps.coj.net/evsearch/" },
      { name: "JaxReady JTA evacuation information", description: "Official shelter transport planning, service conditions and cutoff instructions; check current activation announcements.", url: "https://www.jaxready.com/preparedness/evacuation-information/jta-evacuation-information" },
      { name: "JaxReady special medical needs registration", description: "Eligibility, annual renewal, caregiver and coordination guidance with the official registry entry.", url: "https://www.jaxready.com/preparedness/special-medical-needs-registration" },
      {
        name: "JaxReady",
        description: "Official Jacksonville and Duval County emergency preparedness, evacuation, shelter, and alert information.",
        url: "https://www.jaxready.com/"
      },
      {
        name: "NWS Jacksonville",
        description: "Official National Weather Service alerts and forecasts for northeast Florida.",
        url: "https://www.weather.gov/jax/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 30.3322,
    lon: -81.6557
  },
  {
    slug: "galveston",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read the City of Galveston's OEM and Hurricane Evacuation HTML: jurisdictional orders, Zip Zone Coastal, destination arrangements, alternate contacts and 211 information. No visible article revision date. Linked maps include different year labels and were not reviewed. No address lookup, present order, road, fuel supply, shelter, ride or accommodation was verified; retained hazard background was not reverified." },
    name: "Galveston",
    stateCode: "TX",
    stateName: "Texas",
    region: "Upper Texas Coast and Galveston Island",
    risks: ["island surge", "causeway access", "coastal evacuation", "bay flooding"],
    nearbyCounties: ["Galveston", "Harris", "Brazoria", "Chambers"],
    planningNote:
      "Galveston residents should treat island evacuation, storm surge, and causeway access as early decisions because road options can narrow well before landfall.",
    overview:
      "Galveston hurricane risk is defined by island exposure, Galveston Bay, the Gulf shoreline, and evacuation timing over limited routes. A Gulf hurricane can push dangerous surge across the island and bay communities while also creating traffic and shelter pressure toward Houston and inland Texas.",
    localHazards: [
      {
        heading: "Island Storm Surge",
        body:
          "Galveston Island can face life-threatening surge, wave action, and overwash. Residents should use official evacuation orders and surge forecasts rather than storm category alone."
      },
      {
        heading: "Causeway and Route Timing",
        body:
          "The causeway and mainland routes are critical for evacuation. Traffic, flooding, wind restrictions, and local orders can make late departures dangerous."
      },
      {
        heading: "Bay and Mainland Impacts",
        body:
          "Nearby bay communities can experience surge and flooding even when island conditions differ. Galveston residents should track county alerts and Houston-area route conditions together."
      },
      {
        heading: "Keep Zip Zone Coastal Beside the Actual Order",
        body: "The city's Hurricane Evacuation page places all of Galveston Island in Zip Zone Coastal and says the mayor or county judge issues an evacuation call for the relevant jurisdiction. Save the full departure address, jurisdiction, zone source and current announcement as separate entries. A ZIP-zone map groups departures for planning; it does not give a building's flood depth or authorize entering a controlled road. The official pages link maps with different year labels. Open the responsible agency's current instructions rather than assigning an edition from a file name or copying a past storm's departure sequence."
      },
      {
        heading: "Connect the Mainland Destination With a Receiving Person",
        body: "The city recommends arranging a destination early, contacting family or friends before arrival, keeping an alternative and informing the original host if plans change. Record the actual host or lodging operator's reply, arrival contact, accessibility and animal arrangements. Check the receiving area's instructions as well as the island departure. A room search result or familiar Houston address is a lead to confirm, not a completed arrangement. If the first destination changes, update the driver, receiving contact and family contact together instead of editing only the route in a navigation app."
      },
      {
        heading: "Ask 211 About Assistance, Then Confirm the Operator",
        body: "Galveston's page lists 2-1-1 for evacuation routes, shelter information and special-needs transportation questions. Use that as an information contact, then establish who actually provides the required ride and receiving arrangement. Write down the provider, response time, pickup instructions if assigned, equipment needs and unresolved questions. A phone referral is not a dispatched vehicle, a shelter reservation or confirmation of ongoing medical care. Do not calculate a last safe departure from a landfall forecast: follow the applicable local timetable and check official road information for the actual journey."
      },
      {
        heading: "Galveston Exercise: Which Part of the Trip Changed?",
        body: "Fictional record: an island household has saved its coastal ZIP-zone map and a relative has agreed to receive them inland. The relative becomes unavailable, so someone replaces the destination with a hotel name found online. Is the record complete? No. The household needs acceptance at the replacement destination, an agreed arrival contact and the driver's updated plan; it should tell the original host and its family contact about the change. The saved zone still identifies the departure planning area, but cannot fill those missing receiving details. No current order, address, booking, route or service has been verified by this exercise."
      }
    ],
    evacuationFocus: [
      "Keep the island address, Zip Zone Coastal source and current city or county instruction together; the map is not the order.",
      "Leave early when island or coastal zones are ordered out.",
      "Plan fuel, lodging, pets, medical equipment, and mainland destination before traffic builds.",
      "Do not drive through water on island, bay, or mainland roads."
    ],
    localSearches: [
      "Galveston hurricane tracker",
      "Galveston storm surge",
      "Galveston evacuation route",
      "Galveston County hurricane alerts",
      "Galveston Island hurricane"
    ],
    faqs: [
      {
        question: "Why is Galveston evacuation timing so important?",
        answer:
          "Galveston is an island with limited route options. Surge, traffic, bridge restrictions, and official orders can reduce safe travel time before landfall."
      },
      {
        question: "Is Galveston storm surge risk different from Houston risk?",
        answer:
          "Yes. Galveston has direct Gulf and island surge exposure, while Houston often faces more inland rainfall, bayou flooding, and outages."
      },
      {
        question: "Should Galveston residents wait for a major hurricane forecast?",
        answer:
          "No. Evacuation decisions should follow official local orders and surge risk, not only category. Water can be dangerous in lower-category storms."
      },
      { question: "Does Galveston's Zip Zone Coastal identify my building's flood depth?", answer: "No. The city places the island in this evacuation planning group. Keep the map separate from a current order, a property flood assessment and the receiving arrangement. Verify the applicable instructions with city or county officials." },
      { question: "Does calling 211 confirm an evacuation ride?", answer: "The city lists 211 for information about routes, shelters and special-needs transport. Confirm the actual operator, pickup, destination and individual requirements separately; an information referral is not a booking." }
    ],
    officialResources: [
      { name: "City of Galveston Hurricane Evacuation", description: "Read the city's ZIP-zone explanation, jurisdictional order process, destination planning and 211 information; check event instructions separately.", url: "https://www.galvestontx.gov/496/Hurricane-Evacuation" },
      {
        name: "City of Galveston Office of Emergency Management",
        description: "Official island agency entry and links to county, state and federal planning resources. Check the responsible jurisdiction's current instructions.",
        url: "https://www.galvestontx.gov/154/Emergency-Management"
      },
      {
        name: "NWS Houston/Galveston",
        description: "Official National Weather Service alerts and forecasts for Galveston and southeast Texas.",
        url: "https://www.weather.gov/hgx/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 29.3013,
    lon: -94.7977
  },
  {
    slug: "corpus-christi",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read Corpus Christi's current hurricane hub, Register with STEAR, Evacuation Routes and Maps, and Hurricane Reentry Request HTML. Checked annual registration, separate map/transport resources and company/organization reentry scope. No visible article revision dates. Linked PDFs and CCRTA rules were not reviewed. No registry submission, pickup, road, order, shelter, credential or medical arrangement was verified; retained hazard background was not reverified." },
    name: "Corpus Christi",
    stateCode: "TX",
    stateName: "Texas",
    region: "Middle Texas Coast and Coastal Bend",
    risks: ["coastal surge", "barrier-island access", "wind damage", "long outages"],
    nearbyCounties: ["Nueces", "San Patricio", "Kleberg", "Aransas"],
    planningNote:
      "Corpus Christi residents should plan around Coastal Bend surge, barrier-island access, wind exposure, and long travel distances to safer inland shelter.",
    overview:
      "Corpus Christi hurricane risk is shaped by the Coastal Bend, Corpus Christi Bay, Padre Island, low-lying coastal roads, and long evacuation distances. Storms approaching the middle Texas coast can intensify over very warm Gulf water and create surge, damaging wind, and extended outages across Nueces County and nearby communities.",
    localHazards: [
      {
        heading: "Bay and Gulf Surge",
        body:
          "Corpus Christi Bay, Padre Island, Mustang Island, and coastal neighborhoods can face surge and wave impacts that differ from inland wind risk. Evacuation-zone guidance should drive decisions."
      },
      {
        heading: "Barrier-Island and Road Access",
        body:
          "Island roads, bridges, and low coastal routes can become unsafe before peak wind. Residents should choose a destination and departure time before traffic and weather deteriorate."
      },
      {
        heading: "Wind and Utility Recovery",
        body:
          "The Coastal Bend can experience damaging wind and long utility restoration timelines. Households should prepare water, food, cooling, medicine, communication, and generator safety plans."
      },
      {
        heading: "Update STEAR and Identify the Remaining Arrangements",
        body: "Corpus Christi's STEAR page describes a free registry for information about residents' emergency assistance needs and says residents must register annually. It includes mobility, communication, transport, personal-care and medical needs, and lists 2-1-1 for registration assistance. Record the registration date, contact and needs accurately, then ask the responsible local service about the assistance needed for a particular event. The registry entry and a confirmed ride are different records. Keep pickup, equipment, caregiver and receiving arrangements unresolved until the responsible people confirm them; submitting information does not itself establish those services."
      },
      {
        heading: "Choose the Right Resource Before Choosing a Road",
        body: "The city's routes page separately links an evacuation-zone map, surge scenarios, an I-37 evacuation-lane resource, a state route map and CCRTA evacuation guidelines. These resources answer different questions. Save which one you used, the issuing agency and the applicable event instruction beside the departure address. A surge scenario is not a live order, and an evacuation-lane planning resource is not authorization to use a shoulder or reversed lane. Confirm actual transport requirements with the operator rather than treating a bus guideline link as a pickup assignment. Use official controls for the journey instead of improvising a shortcut."
      },
      {
        heading: "Separate Business Reentry From Household Return",
        body: "The city's Hurricane Reentry Request page describes documents for companies or organizations requesting access to an evacuated area. Its links include tier definitions, agency credentials, residency evidence and a county plan; those documents were not reviewed here. A business request is not a general resident return pass or proof that a building is usable. A household should check the current official return instruction and transport access, then separately ask about utilities and continuing care at its own property. A business should confirm its request status and applicable instructions with the responsible agency."
      },
      {
        heading: "Corpus Christi Exercise: Three Different Records",
        body: "Fictional record: a resident has last year's STEAR entry, a screenshot of the I-37 planning map and an employer's reentry application. Which document confirms this year's assisted evacuation? None of the three. The annual registration needs attention, the map does not confirm a vehicle or operating lane, and the employer's application concerns a different request. The next tasks are to update the relevant registration information, confirm the required ride and receiving arrangements, and read the actual local instruction. Do not submit private care information to the employer merely to complete a travel checklist. No application, road or service was tested in this example."
      }
    ],
    evacuationFocus: [
      "Check Nueces County and city evacuation instructions for your exact location.",
      "For a barrier-island or surge-exposed address, connect the current local departure instruction with a confirmed destination and transport.",
      "Plan fuel and inland lodging before Gulf threats become urgent.",
      "Secure outdoor items and prepare for multi-day power and water disruption."
    ],
    localSearches: [
      "Corpus Christi hurricane tracker",
      "Corpus Christi storm surge",
      "Nueces County evacuation hurricane",
      "Coastal Bend hurricane alerts",
      "Padre Island hurricane evacuation"
    ],
    faqs: [
      {
        question: "What makes Corpus Christi hurricane risk different?",
        answer:
          "Corpus Christi combines bay surge, Gulf exposure, barrier-island access, wind, and long inland travel distances. Those factors make early planning important."
      },
      {
        question: "Should Padre Island residents leave early?",
        answer:
          "Residents on Padre Island, Mustang Island, or other surge-prone areas should follow local evacuation orders and leave early enough to avoid route constraints."
      },
      {
        question: "What should Corpus Christi households prepare for after landfall?",
        answer:
          "Prepare for outages, limited fuel, water disruption, debris, heat, and communication problems, especially if power restoration takes several days."
      },
      { question: "Do Corpus Christi residents need to renew STEAR registration?", answer: "The city's STEAR page says residents must register annually and lists 211 for registration assistance. Updating a registry is separate from confirming an event's ride, pickup, destination and care arrangements." },
      { question: "Is a company's hurricane reentry request a resident return pass?", answer: "No. The city's request page is for companies or organizations seeking access to an evacuated area. Check the current household return instructions separately; neither an application nor permission to enter establishes that a property or its utilities are usable." }
    ],
    officialResources: [
      {
        name: "Corpus Christi Emergency Management",
        description: "Current city hurricane hub with separate planning, registration, route and recovery resources; consult event-specific announcements for action.",
        url: "https://www.corpuschristitx.gov/beready"
      },
      { name: "Corpus Christi STEAR Registration", description: "Annual assistance-needs registration and 211 information. Confirm transport and receiving arrangements separately.", url: "https://www.corpuschristitx.gov/department-directory/office-of-emergency-management-oem/prepare-for-disasters/hurricane-preparedness-response/register-with-stear/" },
      { name: "Corpus Christi Routes and Maps", description: "Distinct zone, surge, evacuation-lane and CCRTA resources; a planning link does not establish an operating route or service.", url: "https://www.corpuschristitx.gov/department-directory/office-of-emergency-management-oem/evacuation-routes-and-maps/" },
      { name: "Corpus Christi Business Reentry Requests", description: "Company and organization request entry; verify eligibility, documents and current access rules with the city.", url: "https://www.corpuschristitx.gov/department-directory/office-of-emergency-management-oem/prepare-for-disasters/hurricane-preparedness-response/hurricane-reentry-request/" },
      {
        name: "NWS Corpus Christi",
        description: "Official National Weather Service alerts and forecasts for the Coastal Bend.",
        url: "https://www.weather.gov/crp/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 27.8006,
    lon: -97.3964
  },
  {
    slug: "charleston",
    dateModified: "2026-12-01",
    sourceCheck: { date: "2026-12-01", scope: "December 1: read Charleston County hurricane HTML, opened its Shelters tab and checked Hurricane Facts return guidance. Checked inland power-loss warning, packing and pet-friendly/service-animal distinctions; no visible revision date. Did not open the linked active-shelter page or test a current opening, address, order, transport or return permission. November 6 PDF/SCEMD map review retained, not repeated; retained hazard background not reverified." },
    name: "Charleston",
    stateCode: "SC",
    stateName: "South Carolina",
    region: "South Carolina Lowcountry",
    risks: ["Lowcountry surge", "tidal flooding", "evacuation traffic", "freshwater flooding"],
    nearbyCounties: ["Charleston", "Berkeley", "Dorchester", "Georgetown"],
    planningNote:
      "Charleston residents should plan around surge, tidal flooding, bridge access, and evacuation-route timing before Lowcountry roads become crowded or flooded.",
    overview:
      "Charleston hurricane risk is driven by the Lowcountry's tidal creeks, marshes, barrier islands, historic flood-prone streets, and evacuation routes toward inland South Carolina. A coastal hurricane or strong tropical storm can combine surge, rain, tide, and river flooding, making water the main decision driver for many neighborhoods.",
    localHazards: [
      {
        heading: "Read the County's Evacuation Areas Legend",
        body: "The Evacuation Areas PDF linked by Charleston County shows red for A, yellow for B and orange for C. Its text places areas in and around Edisto Island and immediate-coast islands in A; areas in and around Mount Pleasant, James Island and Johns Island in B; and other described inland areas in C. Those broad descriptions are not an address determination: some place names span more than one description. Use SCEMD's exact-address lookup, check the returned location against landmarks, and keep the county and zone with the result. Do not assign a whole island or municipality from its name alone."
      },
      {
        heading: "Keep the Zone Revision With Your Record",
        body: "The PDF explicitly says zone changes were made using updated NHC storm-surge model data. The copy checked November 6, 2026 has no visible publication date. Record its title, official URL and access date, and mark edition date not stated rather than calling it a 2026 edition. Reopen the official county and SCEMD resources before relying on an older saved map. A colored planning zone describes an evacuation area; it does not show that an evacuation has been ordered for an event."
      },
      {
        heading: "Charleston Reading Task: Is FEMA Zone AE an Evacuation Result?",
        body: "Question: your property document says FEMA Zone AE, while the county evacuation PDF uses A/B/C. Can you record evacuation Zone A by dropping the E? Answer: no. The county hurricane page separately discusses FEMA flood-insurance zones, while its evacuation map uses the A/B/C legend. The labels belong to different products. Complete a separate record: exact address and jurisdiction; official evacuation lookup and zone; map title or revision if given; lookup date; current order issuer, issue time and affected zones; and transport or receiving arrangements still unconfirmed."
      },
      {
        heading: "Match the Current Order, Not the Map Color Alone",
        body: "After finding the official zone, read the current event's order for named zones, effective time, any housing-specific instructions and return restrictions. A red A on the standing map is not a red warning polygon or a command to drive immediately. Keep road and bridge restrictions in another record from the relevant authority; do not infer an open I-26 route or causeway from the evacuation-zone map. If a result is near a boundary or the address marker is wrong, ask the responsible local agency to resolve it."
      },
      { heading: "Check the Receiving Shelter, Power and Animal Arrangements", body: "Charleston County's Shelters tab warns that inland shelters and motels may also lose electricity. Moving inland therefore does not by itself resolve a powered-equipment need: confirm the actual receiving arrangement with the operator and care provider. The county asks travelers to bring identification, medical information, prescriptions, equipment and supplies. It distinguishes pet-friendly shelters from general public shelters, where its guidance excepts service animals; for pets it lists a carrier, medical/vaccination records, food, water and medication. Use current opening announcements to choose a site. The standing tab is a preparation list, not confirmation of an open bed, power supply or ride." },
      {
        heading: "Lowcountry Surge and Tide",
        body:
          "Charleston can flood when storm surge, astronomical tide, and heavy rainfall overlap. Downtown, barrier islands, marsh-edge communities, and low roads should watch coastal flood alerts closely."
      },
      {
        heading: "Barrier Islands and Bridges",
        body:
          "Folly Beach, Isle of Palms, Sullivan's Island, and other coastal communities depend on routes that can become limited by wind, flooding, and official evacuation orders."
      },
      {
        heading: "Evacuation Traffic",
        body:
          "Charleston evacuations can place pressure on I-26 and inland routes. Households with pets, medical needs, or limited transportation should decide before traffic peaks."
      }
    ],
    evacuationFocus: [
      "Check Charleston County evacuation zones and local emergency management updates.",
      "Follow the current order's affected zones, housing instructions and departure timing; confirm help before it is needed.",
      "Plan around I-26 traffic, lodging, fuel, pets, and medication needs.",
      "Move vehicles from low streets and avoid flooded roads after rainfall or tide peaks."
    ],
    localSearches: [
      "Charleston hurricane tracker",
      "Charleston storm surge",
      "Charleston evacuation zone",
      "Lowcountry hurricane alerts",
      "Charleston tidal flooding"
    ],
    faqs: [
      { question: "Does an inland Charleston shelter guarantee electricity for medical equipment?", answer: "No power guarantee follows from being inland. The county explicitly warns that inland shelters and motels may lose electricity. Confirm the actual facility's capabilities and your care plan before travel. Afterward, the county says to return only when authorities advise it is safe; a cleared forecast alone does not authorize the return trip." },
      {
        question: "Why does Charleston flood during tropical systems?",
        answer:
          "Charleston can flood from surge, tide, rainfall, rivers, and drainage limits. These water hazards can overlap even when wind is not the only threat."
      },
      {
        question: "When should Charleston barrier-island residents evacuate?",
        answer:
          "Barrier-island residents should follow official county orders and leave early because bridges and coastal routes can become unsafe before peak storm conditions."
      },
      {
        question: "Is downtown Charleston hurricane risk mostly wind or water?",
        answer:
          "Water is often the primary concern downtown because tidal flooding, surge, and heavy rain can combine. Wind and outages still matter."
      },
      {
        question: "Can I convert FEMA Zone AE into Charleston evacuation Zone A?",
        answer: "No. The county's evacuation PDF uses A/B/C for its evacuation areas; FEMA AE is a flood-insurance map designation. Use the exact-address evacuation lookup and then read the current order separately."
      },
      {
        question: "Is the linked Charleston evacuation map a verified 2026 edition?",
        answer: "The PDF checked November 6, 2026 says zones changed, but has no visible publication date. The check date is not an edition date. Reopen the current official resource and record its actual revision if one is provided."
      }
    ],
    officialResources: [
      {
        name: "Charleston County Emergency Management",
        description: "Official Charleston County evacuation, shelter, alerts, and hurricane preparedness information.",
        url: "https://www.charlestoncounty.gov/departments/emergency-management/hurricane.php"
      },
      {
        name: "Charleston County Evacuation Areas PDF",
        description: "County-linked A/B/C map, written area descriptions and notice that evacuation zones changed; no visible edition date in the checked copy.",
        url: "https://www.charlestoncounty.gov/departments/emergency-management/files/Charleston-County-Evac-Zones.pdf?v=271"
      },
      {
        name: "SCEMD Know Your Zone",
        description: "Official instructions and lookup entry for an exact address; check the actual returned location before recording its zone.",
        url: "https://www.scemd.org/prepare/know-your-zone/"
      },
      {
        name: "NWS Charleston",
        description: "Official National Weather Service alerts and forecasts for Charleston and the Lowcountry.",
        url: "https://www.weather.gov/chs/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 32.7765,
    lon: -79.9311
  },
  {
    slug: "wilmington",
    dateModified: "2026-11-30",
    searchEntry: {
      title: "Wilmington NC Hurricane Tracker: Storms & Alerts",
      description: "Track Wilmington NC storms and NWS alerts. Find the official address-based evacuation zone lookup, New Hanover orders, river forecasts and DriveNC road closures.",
      headline: "Wilmington NC Hurricane Tracker: What to Check Today",
      summary: "Is a hurricane coming to Wilmington, NC? Start with the current NHC storm check and local NWS alerts below. The distance screen cannot predict landfall or rule out rain, surge or tornadoes; beach access and Cape Fear flooding need separate checks.",
      actions: [
        { label: "Check Wilmington area alerts", href: "#city-live", detail: "Read the affected area and validity in each NWS product; the city-center lookup does not cover every beach or inland address." },
        { label: "Find your address-based evacuation zone", href: "https://www.ncdps.gov/our-organization/emergency-management/emergency-preparedness/know-your-zone", detail: "Use NC Emergency Management’s address lookup for your home or rental; then compare the zone with the current local order. A map result is not an evacuation instruction." },
        { label: "Check New Hanover instructions", href: "https://www.nhcgov.com/203/Evacuation-Shelters", detail: "For Wilmington, Wrightsville Beach, Carolina Beach or Kure Beach, confirm the applicable local order and any actual shelter opening." },
        { label: "Check river forecasts and road restrictions", href: "#official-resources", detail: "Use the NWPS Burgaw record for that station and DriveNC for the exact road segment. Falling river levels alone do not reopen a damaged road." }
      ]
    },
    sourceCheck: { date: "2026-11-30", scope: "November 30: reviewed the NC DPS Know Your Zone address-lookup, outside-zone and map-loading FAQs and New Hanover Evacuation & Shelters HTML. No individual address, active order, map result, route or shelter availability was tested. Retained evidence below was checked November 6: read NWS Wilmington's historical Florence summary (Pender County river/road account), New Hanover's Flooding and Evacuation & Shelters pages, the NWPS Burgaw station identity and DriveNC entry. No live gauge values, current road or shelter status, address zone or individual route were verified." },
    name: "Wilmington",
    stateCode: "NC",
    stateName: "North Carolina",
    region: "Southeast North Carolina coast",
    risks: ["Cape Fear flooding", "coastal surge", "island access", "inland rainfall"],
    nearbyCounties: ["New Hanover", "Brunswick", "Pender"],
    planningNote:
      "Wilmington residents should monitor Cape Fear River flooding, coastal surge, island access, and inland rainfall because hazards can continue after landfall.",
    overview:
      "Wilmington hurricane risk includes Atlantic surge near beaches, Cape Fear River flooding, heavy inland rainfall, tree damage, and access issues for barrier communities. Storms like Florence showed that southeast North Carolina can face days of flooding after landfall, so preparedness must extend beyond the first wind forecast.",
    localHazards: [
      {
        heading: "Find the Zone for the Home or Rental, Then Read the Order",
        body: "Use the address entry linked from NC DPS Know Your Zone for the property you are planning for, rather than substituting the Wilmington city-center point on this tracker. Keep the address, county and returned zone with your plan, then read the current local evacuation instruction to see whether it applies. The map locates a planning zone; it does not issue an order, open a shelter or verify a route. If the map cannot load, NC DPS directs readers to local emergency management. A failed lookup is unresolved. Even an address outside a predetermined zone can receive local instructions during a major emergency; continue checking flood and weather warnings. For a trip, repeat the checks for the destination."
      },
      {
        heading: "Cape Fear River and Rainfall",
        body:
          "Heavy rain upstream can keep flooding risk high after the storm center moves away. Wilmington residents should monitor river forecasts and road closures during and after tropical systems."
      },
      {
        heading: "Beaches and Barrier Access",
        body:
          "Wrightsville Beach, Carolina Beach, Kure Beach, and nearby coastal areas can face surge, overwash, and bridge or road constraints. Evacuation timing should follow local orders."
      },
      {
        heading: "Tree Damage and Outages",
        body:
          "Saturated soil and tropical wind can bring down trees across New Hanover and surrounding counties. Prepare for blocked roads, outages, and communication disruption."
      },
      {
        heading: "Florence 2018: River Flooding Continued After Landfall",
        body: "NWS Wilmington's historical Florence summary dates landfall to September 14, 2018. Its Pender County account reports that the Northeast Cape Fear River gauge at Burgaw reached 25.58 feet early September 19. It also describes a roughly 300-foot washout of U.S. 421 near the New Hanover County line as water flowed between the Cape Fear and Northeast Cape Fear rivers. These are historical observations and damage reports for named locations, not today's water level or road restrictions. The sequence explains why a weakening wind forecast did not complete the region's flood and access checks."
      },
      {
        heading: "Read a River Record Before Applying It to Wilmington",
        body: "Open the NWPS Northeast Cape Fear River near Burgaw entry, BGWN7, and verify the station identity first. For a current reading, record its observation time, units and reference; for a forecast, separately record the issue time and future valid times. Retain the site's stated flood-stage thresholds. Do not treat the historical 25.58-foot Burgaw stage as water 25.58 feet above a Wilmington floor, a forecast for every Cape Fear gauge or a road-depth measurement. Comparing an elevation with a building requires compatible vertical references and qualified interpretation."
      },
      {
        heading: "Wilmington Reading Task: Does a Falling Gauge Reopen U.S. 421?",
        body: "No. The historical NWS account describes physical road damage as well as river flooding. A falling water-level observation is a different record from a transportation authority's reopening notice. Keep three records: river station, time, units and observed/forecast status; the exact road segment and current DriveNC restriction/update; and the local evacuation or reentry instruction and issuer. If one record is unavailable, mark that part unresolved instead of drawing a safe route through the gap. A blank traffic layer is not confirmation that a road is open."
      },
      {
        heading: "An Identified Shelter Is Not an Open Destination",
        body: "New Hanover's Evacuation & Shelters page distinguishes predetermined planning locations from event-specific openings and says shelters need not open or close together. Before using a listed facility as your destination, check the latest county notice for that facility, timing and acceptance requirements. Keep pet, accessibility, care and transport confirmations with the plan. The page's standing list, a river forecast and an old Florence report cannot establish today's space or services."
      }
    ],
    evacuationFocus: [
      "Check New Hanover County evacuation guidance and beach community orders.",
      "Plan for flooding that may continue after landfall.",
      "Choose routes that avoid flood-prone roads and low bridges.",
      "Prepare for outages, trees, medication, pets, and delayed return."
    ],
    localSearches: [
      "Wilmington NC hurricane tracker",
      "Wilmington hurricane flooding",
      "New Hanover evacuation zone",
      "Wrightsville Beach hurricane alerts",
      "Cape Fear River hurricane flooding"
    ],
    faqs: [
      {
        question: "Why can Wilmington flood after a hurricane has passed?",
        answer:
          "Rainfall upstream can drain into rivers and low areas after landfall, keeping road and river flooding dangerous even when wind is decreasing."
      },
      {
        question: "Do Wilmington beach areas have different evacuation needs?",
        answer:
          "Yes. Beach and barrier communities can face surge, overwash, bridge constraints, and earlier evacuation orders than some inland neighborhoods."
      },
      {
        question: "What should Wilmington residents monitor besides the cone?",
        answer:
          "Monitor NWS flood alerts, river forecasts, local evacuation orders, road closures, and county emergency management updates."
      },
      {
        question: "Does Burgaw's historical 25.58-foot stage mean that depth at my home?",
        answer: "No. It is the stage reported for a named Northeast Cape Fear gauge early September 19, 2018. Keep the station and measurement reference; it is not inundation above a Wilmington floor, a present forecast or a road-depth measurement."
      },
      {
        question: "Does a falling river or a listed shelter prove I can return or travel?",
        answer: "No. Check the exact road segment's current restriction and local reentry instruction. Confirm any receiving shelter is actually open and able to meet the household's needs; a standing facility list is planning information."
      }
    ],
    officialResources: [
      {
        name: "NC DPS Know Your Zone",
        description: "Official address-lookup entry and FAQs; compare the returned zone with a separate local evacuation order. Contact local emergency management if the map cannot load.",
        url: "https://www.ncdps.gov/our-organization/emergency-management/emergency-preparedness/know-your-zone"
      },
      {
        name: "New Hanover County Emergency Management",
        description: "Official New Hanover County emergency alerts, evacuation, shelter, and preparedness information.",
        url: "https://www.nhcgov.com/196/Emergency-Management/"
      },
      {
        name: "NWS Wilmington: Historical Hurricane Florence",
        description: "September 2018 account; the Pender County section identifies the Burgaw crest and U.S. 421 washout used in this reading exercise.",
        url: "https://www.weather.gov/ilm/HurricaneFlorence"
      },
      {
        name: "NWPS Northeast Cape Fear River near Burgaw",
        description: "BGWN7 station entry; inspect observation/forecast times and units on the current product rather than carrying the historical crest forward.",
        url: "https://water.noaa.gov/gauges/BGWN7"
      },
      {
        name: "DriveNC Road Conditions",
        description: "Look up the exact road segment and its current incident/restriction record; this page has not verified a safe route.",
        url: "https://www.drivenc.gov/"
      },
      {
        name: "New Hanover Evacuation & Shelters",
        description: "County guidance distinguishing planning locations and actual shelter openings, with event-specific instructions checked separately.",
        url: "https://www.nhcgov.com/203/Evacuation-Shelters"
      },
      {
        name: "New Hanover Flooding Guidance",
        description: "Local flood preparation, warning actions and instructions to avoid flooded roads and barricades.",
        url: "https://www.nhcgov.com/213/Flooding"
      },
      {
        name: "NWS Wilmington NC",
        description: "Official National Weather Service alerts and forecasts for southeast North Carolina.",
        url: "https://www.weather.gov/ilm/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 34.2104,
    lon: -77.8868
  },
  {
    slug: "savannah",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read CEMA Evacuation Zones, Hurricane Registry and Hurricane Re-Entry HTML. Checked A/B/C landmarks, application versus eligibility and separate staged return. Reentry text describes a process introduced in 2018; no visible article revision dates. Linked maps/forms and current state permit rules were not reviewed. No address, order, application, ride or return permission was checked; retained hazard background was not reverified." },
    name: "Savannah",
    stateCode: "GA",
    stateName: "Georgia",
    region: "Georgia coast and Savannah River",
    risks: ["coastal surge", "river flooding", "barrier-island access", "tree damage"],
    nearbyCounties: ["Chatham", "Bryan", "Effingham", "Glynn"],
    planningNote:
      "Savannah residents should connect Chatham County evacuation zones, Savannah River flooding, barrier-island access, and tree-related outages before a storm approaches.",
    overview:
      "Savannah hurricane risk comes from Atlantic surge, the Savannah River, tidal marshes, barrier islands, low-lying roads, and a tree canopy that can amplify outage problems. Storms tracking up the Southeast coast can bring water, wind, tornado warnings, and inland flooding even if landfall occurs in Florida or the Carolinas.",
    localHazards: [
      {
        heading: "Match the Address to Chatham's A/B/C Zones",
        body:
          "CEMA describes Zone A east of Truman Parkway and the Vernon River, Zone B west of Truman Parkway but east of I-95, and Zone C west of I-95. Use its linked address lookup to resolve a particular property instead of assigning the zone from a Savannah mailing address. The page distinguishes an evacuation order encouraging departure from a mandatory directive for everyone in the targeted area. Read the actual announcement's area, action and time; the zone map itself is not the announcement. Check a proposed local destination as well as the home."
      },
      {
        heading: "Apply for the Registry Through the Responsible Program",
        body:
          "CEMA's Hurricane Registry entry describes a health-department list for residents with functional, access or medical needs who lack other help evacuating. Residents must apply and meet the criteria; the page separately describes basic inland sheltering and possible healthcare placement. Residents of nursing homes, assisted living or personal-care facilities must follow the facility's emergency plan. Ask the responsible program which process applies before a threat, then keep eligibility, event contact, transport and receiving instructions together. Downloading an application does not establish that any of those arrangements has been accepted."
      },
      {
        heading: "Use Return Phases for Return, Not Departure",
        body:
          "CEMA's reentry page describes five phases, moving from render-safe and emergency work toward local residents/property owners and later public access. It also says old green Chatham-specific early-entry passes no longer work and directs business applicants to the state process. This is separate from the three departure zones. Check the current return announcement's eligible people, geographic area and restrictions, then confirm the property and needed utilities are usable. A business credential or a phase number is not general permission for every family member to travel back."
      },
      {
        heading: "Exercise: Zone B Does Not Mean Return Phase 2",
        body: "Fictional example: a Savannah household in departure Zone B sees an announcement permitting Phase 2 reentry and plans to drive home. Is that a match? Answer: no. The letter identifies a departure area, while Phase 2 in CEMA's standing description concerns emergency response and life-safety workers. Find the instruction that actually covers local residents and the home's area, then check road access and occupancy needs. A safe receiving arrangement away from home remains useful until those checks are complete. No current phase or road status is established here."
      }
    ],
    evacuationFocus: [
      "Check Chatham County evacuation zone information for your exact address.",
      "Leave early from Tybee Island, coastal zones, mobile homes, or flood-prone areas.",
      "Plan around I-16 evacuation traffic, pets, fuel, and lodging.",
      "Move vehicles away from trees and low streets when local officials advise."
    ],
    localSearches: [
      "Savannah hurricane tracker",
      "Savannah evacuation zone",
      "Chatham County hurricane alerts",
      "Tybee Island hurricane evacuation",
      "Savannah storm surge"
    ],
    faqs: [
      {
        question: "Is Savannah vulnerable to storm surge?",
        answer:
          "Yes. Savannah, Tybee Island, and nearby marsh communities can face surge and tidal flooding during coastal tropical systems."
      },
      {
        question: "Why does I-16 matter for Savannah hurricane evacuation?",
        answer:
          "I-16 is a major inland evacuation route from the Georgia coast. Traffic and lane-control decisions can affect when residents should leave."
      },
      {
        question: "Can Savannah have hurricane impacts without a direct hit?",
        answer:
          "Yes. Storms passing near Florida or the Carolinas can still bring surge, rain, tornado warnings, tree damage, and outages to the Savannah area."
      },
      {
        question: "Are Chatham evacuation zones and reentry phases the same system?",
        answer: "No. CEMA describes three departure zones A/B/C and five separately defined return phases. Match the current announcement's area and eligible people rather than translating a zone letter into a phase number."
      },
      {
        question: "Does every person with a disability automatically use the Hurricane Registry?",
        answer: "The program has criteria, including the need for assistance and lack of other evacuation resources. Apply through the responsible health-department process; residents of care facilities follow their facility's emergency plan."
      }
    ],
    officialResources: [
      {
        name: "Chatham Emergency Management Agency",
        description: "Official Chatham County and Savannah area emergency alerts, evacuation, and preparedness information.",
        url: "https://www.chathamemergency.org/"
      },
      { name: "Chatham Evacuation Zones", description: "A/B/C landmarks, address-lookup entry and order terminology.", url: "https://www.chathamemergency.org/PrepareNow/EvacuationZones" },
      { name: "Chatham Hurricane Registry", description: "Application and eligibility information; event arrangements require follow-up.", url: "https://www.chathamemergency.org/PrepareNow/HurricaneRegistry" },
      { name: "Chatham Reentry", description: "Distinct phased return and state early-entry process entry.", url: "https://www.chathamemergency.org/PrepareNow/HurricaneReEntry" },
      {
        name: "NWS Charleston",
        description: "Official National Weather Service alerts and forecasts for coastal Georgia and the Lowcountry.",
        url: "https://www.weather.gov/chs/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 32.0809,
    lon: -81.0912
  },
  {
    slug: "mobile",
    dateModified: "2026-12-01",
    sourceCheck: { date: "2026-12-01", scope: "December 1: read Mobile County EMA Shelters HTML, displaying Last updated 11/24/2026 @ 0900 hrs. CT. Checked separate emergency/safer-place/temporary-relief/year-round categories, per-listing hours and entry requirements, transport announcements, possible separate pet location and 211/911 roles. Observed no-additional-locations banner only as a dated website statement, not independent live status. November 11 zone/directory review retained; no current opening, ride, address, order, admission or care arrangement verified." },
    name: "Mobile",
    stateCode: "AL",
    stateName: "Alabama",
    region: "Mobile Bay and Alabama Gulf Coast",
    risks: ["Mobile Bay surge", "flash flooding", "tornadoes", "power outages"],
    nearbyCounties: ["Mobile", "Baldwin", "Washington"],
    planningNote:
      "Mobile residents should watch Mobile Bay surge, rainfall flooding, tornado warnings, and extended outages together because hazards can peak at different times.",
    overview:
      "Mobile hurricane risk is shaped by Mobile Bay, nearby barrier communities, heavy Gulf rainfall, tornado-producing rain bands, and a tree canopy that can drive outages. Storms approaching from the central Gulf can push water into the bay while bringing flooding and wind impacts inland across Mobile and Baldwin counties.",
    localHazards: [
      {
        heading: "Use Mobile County's Own Lookup and Instruction",
        body: "Mobile County EMA's current evacuation page links a Know Your Zone tool to determine whether an address is in Zone 1. Save the exact address privately, the lookup source, result and date, then keep any current evacuation announcement in a separate field. The state EMA contact directory identifies Mobile and Baldwin as separate county offices. Do not copy Baldwin's numbered zones, transport scenarios or shelter instructions onto a Mobile address because both counties face the bay. If the lookup is unclear, use the responsible county contact to resolve it rather than assigning the nearest mapped result."
      },
      {
        heading: "A Shelter Page Requires an Opening Check",
        body: "Mobile County's shelter page, marked updated November 24, 2026 at 09:00 CT, now separates emergency shelters, safer places, temporary relief centers and year-round community shelters. These labels do not establish the same service or admission. The county says event listings will include phone, hours, who may use the site and entry requirements, with transportation options posted when sites open. Copy those details for the selected facility and confirm accessibility, caregiver and equipment needs with the operator. Its pet guidance says animals may be cared for at a separate location; do not assume the household and pet will share a room. Recheck the live county page before travel rather than treating this dated description as today's operating status."
      },
      {
        heading: "Turn a 211 Referral Into a Confirmed Journey",
        body: "The county lists 2-1-1 for transportation needs on its evacuation page and for assistance on its shelter page. When asking for information, identify the county, the help required and how the operator can contact the household; keep personal care details private. Record who replied, which service is responsible, any assigned pickup, the receiving place and unresolved arrangements. A referral is the start of coordination, not proof of a dispatched accessible vehicle. Keep alternatives in different directions and follow the county's recommended routes and current controls rather than assuming a cross-bay journey will remain available."
      },
      {
        heading: "Mobile Exercise: Is the Baldwin Plan Transferable?",
        body: "Fictional record: a Mobile resident saves a relative's Baldwin evacuation map and a past shelter address, then calls 211 for information. There is no Mobile address result, active shelter confirmation or pickup instruction. Can the household mark departure ready? No. It needs the applicable Mobile instruction and address result, plus the actual operator's transport and receiving answers. The Baldwin record may help the relative, but does not answer those Mobile questions. After the storm, check official directions at both the receiving location and home before traveling back. No order, ride, shelter or road is verified by this exercise."
      },
      {
        heading: "Mobile Bay Surge",
        body:
          "Coastal and bayfront neighborhoods should compare official surge forecasts and coastal flood alerts with the applicable local evacuation guidance. Conditions around the bay vary with the storm; a general bay description cannot establish flood depth at a home."
      },
      {
        heading: "Rainfall and Tornado Bands",
        body:
          "Hurricanes and tropical storms can produce flash flooding and tornado warnings in outer bands. Residents should have wireless alerts enabled and know where to shelter away from windows."
      },
      {
        heading: "Outages and Heat",
        body:
          "Power outages after Gulf storms can last beyond the wind event. Mobile households should prepare for charging, cooling, food safety, medical equipment, and generator safety."
      }
    ],
    evacuationFocus: [
      "Identify the county responsible for the actual address; Mobile and Baldwin have separate offices and planning resources.",
      "Follow the applicable evacuation instruction and timetable; connect any required assistance with an accepted destination before travel.",
      "Prepare a tornado shelter spot inside your home or destination.",
      "Plan for power outages, heat, medicine, pets, and safe generator placement."
    ],
    localSearches: [
      "Mobile Alabama hurricane tracker",
      "Mobile Bay storm surge",
      "Mobile County hurricane alerts",
      "Alabama Gulf Coast evacuation",
      "Mobile hurricane power outage"
    ],
    faqs: [
      { question: "Are Mobile's year-round shelters and emergency relief centers interchangeable?", answer: "No. The county lists different facility types with their own purpose and entry requirements. Check the selected listing's hours, who may use it, transport and pet arrangements. A year-round community listing does not prove an emergency shelter or overnight place has opened for your household. Call 211 for local resource information; use 911 for a life-threatening emergency." },
      {
        question: "Why is Mobile Bay storm surge important?",
        answer:
          "Bayfront and low-lying communities can face surge and coastal flooding. Use official surge forecasts and local instructions for the actual location; the storm category and a general bay description cannot establish a property's flood depth."
      },
      {
        question: "Can Mobile get tornado warnings during hurricanes?",
        answer:
          "Yes. Tropical rain bands can produce quick tornado warnings, especially to the right side of a storm track. Have alerts enabled and a shelter spot ready."
      },
      {
        question: "Should Mobile residents prepare for outages?",
        answer:
          "Yes. Wind, trees, flooding, and utility damage can create multi-day outages, so plan for heat, charging, food, water, medicine, and generator safety."
      },
      { question: "Can I use Baldwin County's evacuation map for a Mobile address?", answer: "Use the responsible county's own resources. Mobile EMA links a Zone 1 lookup and its own evacuation and shelter information. A relative's Baldwin map or transport plan does not establish the instruction or available service for a Mobile address." },
      { question: "Does Mobile County's shelter page mean a shelter is open?", answer: "The page describes an as-needed opening process. Confirm the actual site, opening and receiving arrangements before traveling. The county lists 211 for assistance; a general information call is not a transport booking or shelter acceptance." }
    ],
    officialResources: [
      {
        name: "Mobile County Emergency Management Agency",
        description: "Current county agency website; use its evacuation and shelter pages for the responsible local process.",
        url: "https://www.mobilecountyema.gov/"
      },
      { name: "Mobile County Evacuation Routes", description: "County zone-lookup entry, 211 transport information and local journey planning; check actual orders and controls separately.", url: "https://mobilecountyema.gov/evacuation-routes/" },
      { name: "Mobile County Shelters", description: "Separate facility categories, event hours and admission, transport and pet arrangements. Recheck current listings; 211 connects local resources.", url: "https://mobilecountyema.gov/shelters/" },
      { name: "Alabama EMA County Contacts", description: "Find the responsible county office; Mobile and Baldwin have separate directory entries.", url: "https://ema.alabama.gov/contact/county-contacts/" },
      {
        name: "NWS Mobile/Pensacola",
        description: "Official National Weather Service alerts and forecasts for the Alabama Gulf Coast.",
        url: "https://www.weather.gov/mob/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 30.6954,
    lon: -88.0399
  },
  {
    slug: "biloxi",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read the City of Biloxi's Storm and Flood Preparedness HTML: separate evacuation/flood maps, Bmail/B-Alert entries, named river/tide station links and business-access entry. No visible article revision date. Harrison County's existing URL returned 403. Linked maps, newsletters, gauges, subscription delivery and business-access rules were not reviewed. No present warning, order, water level, road or reentry permission was verified; retained hazard background was not reverified." },
    name: "Biloxi",
    stateCode: "MS",
    stateName: "Mississippi",
    region: "Mississippi Gulf Coast",
    risks: ["Gulf surge", "low-lying roads", "casino and waterfront exposure", "extended outages"],
    nearbyCounties: ["Harrison", "Jackson", "Hancock"],
    planningNote:
      "Biloxi residents should prepare for Gulf surge, low-lying coastal roads, mobile-home vulnerability, and extended outages before central Gulf storms intensify.",
    overview:
      "Biloxi hurricane risk is defined by the Mississippi Gulf Coast's low elevation, open Gulf exposure, bays, casinos and waterfront infrastructure, and limited high-ground options near the shoreline. Historic storms such as Camille and Katrina show that storm surge can be the dominant hazard even when wind receives more attention.",
    localHazards: [
      {
        heading: "Gulf Surge and Low Elevation",
        body:
          "Biloxi and nearby coastal communities can face severe surge and coastal flooding. Residents should follow Harrison County evacuation guidance and avoid judging safety by wind category alone."
      },
      {
        heading: "Waterfront and Road Exposure",
        body:
          "Beach Boulevard, low roads, marinas, casino areas, and bayfront neighborhoods can become dangerous before peak wind. Vehicle movement and evacuation timing should happen early."
      },
      {
        heading: "Outages and Reentry",
        body:
          "Storms on the Mississippi coast can disrupt power, water, debris removal, fuel, and reentry. Households should prepare for several days of self-sufficiency."
      },
      {
        heading: "Keep Evacuation and Flood Maps as Separate Records",
        body: "Biloxi's Storm and Flood Preparedness page provides separate Evacuation Map and Flood map entries, plus annual preparedness and insurance publications. Start with the full address and the purpose of the resource being opened. Keep the actual map title, issuing agency, edition if stated and applicable instruction with the result. An insurance-related flood map and an evacuation map answer different planning questions. A year in an upload path or newsletter list does not establish the edition of a linked map. Resolve an unclear address or instruction with local emergency management rather than transferring a result from a waterfront hotel."
      },
      {
        heading: "Read the Station Identity Before the Water Number",
        body: "The city links the Tchoutacabouffa River, Biloxi River near Lyman, Biloxi River near Wortham and the tide station at Popp's Ferry Bridge. These are different monitoring locations, not interchangeable measurements of water at a house. When using a linked product, record the station, observation or forecast time, units and reference level actually shown. Keep a coastal alert separate from an inland river product. This guide has not opened or checked those live readings. A familiar river name alone is not enough to assign a flood depth, road condition or return decision to a particular property."
      },
      {
        heading: "Prepare City Notifications and a Separate Return Check",
        body: "Biloxi's page offers Bmail and B-Alert entries and recommends radio and television for weather updates. Follow the city's current subscription instructions and keep a backup source; a saved signup page does not establish successful message delivery. Record an announcement's issuer, time, area and action before applying it to the household. The same page links business access information for assessments or insurance work. Do not treat a business-access lead as household reentry permission. Confirm the actual local access instruction and property conditions separately before a return journey."
      },
      {
        heading: "Biloxi Exercise: Can One Gauge Clear the Trip Home?",
        body: "Fictional record: a household hears that the Biloxi River near Lyman is falling, but has only an old evacuation-map screenshot for its coastal address. It has no local return notice or information about the last road to the property. Does the falling river clear the journey? No. The station identifies a different question from coastal conditions, route access and return authorization. The household needs the applicable official return instruction, current journey information and confirmation of essential services at the property. This exercise uses the real station name listed by the city, but supplies no observed reading, forecast, live warning or verified road."
      }
    ],
    evacuationFocus: [
      "Use Biloxi's official preparation entry and applicable Harrison County instructions; keep the map purpose and current announcement separate.",
      "Leave early from surge zones, mobile homes, and low-lying coastal roads.",
      "Move vehicles away from waterfront and flood-prone areas when officials advise.",
      "Pack documents, prescriptions, chargers, cash, pet supplies, and recovery records."
    ],
    localSearches: [
      "Biloxi hurricane tracker",
      "Biloxi storm surge",
      "Harrison County hurricane evacuation",
      "Mississippi Gulf Coast hurricane alerts",
      "Biloxi hurricane recovery"
    ],
    faqs: [
      {
        question: "Why is storm surge the main Biloxi hurricane concern?",
        answer:
          "Biloxi sits on a low Gulf-facing coast where hurricane-driven water can move across roads and waterfront areas. Surge can become life-threatening before or during landfall."
      },
      {
        question: "Should Biloxi mobile-home residents evacuate early?",
        answer:
          "Yes. Mobile homes are vulnerable to wind and flooding. Residents should follow local evacuation guidance and leave early when advised."
      },
      {
        question: "What should Biloxi residents prepare for after a hurricane?",
        answer:
          "Prepare for power and water disruption, debris, limited fuel, reentry delays, insurance documentation, and cleanup safety."
      },
      { question: "Does a Biloxi River reading tell me the flood depth at my house?", answer: "No. Check the station identity, time, units and reference level in the actual product. The city's links include different river locations and a tide station; none can be transferred directly to a property's flood depth or a road-access decision." },
      { question: "Are Biloxi's evacuation map and flood map the same resource?", answer: "The city lists them separately. Read each product's actual purpose, title and edition, then check the current local instruction for the address. A saved map or year in a file path does not establish a present order." }
    ],
    officialResources: [
      {
        name: "City of Biloxi Storm and Flood Preparedness",
        description: "Official city entry for separate maps, river and tide station links, notification services and preparedness publications. Check each product's date and purpose.",
        url: "https://biloxi.ms.us/residents/storm-and-flood-preparedness/"
      },
      {
        name: "NWS New Orleans/Baton Rouge",
        description: "Official National Weather Service alerts and forecasts for coastal Mississippi.",
        url: "https://www.weather.gov/lix/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 30.396,
    lon: -88.8853
  },
  {
    slug: "fort-lauderdale",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read city Hurricane Preparedness and Alert FTL HTML, including cell-only registration, caller-ID/privacy settings and hotel-only access-pass entry. No visible revision dates. Broward's hurricane hub returned HTTP 403. Linked maps, pass rules, files and assistance forms were not reviewed. No address, order, delivery, placement or access permission was checked; retained hazard background was not reverified." },
    name: "Fort Lauderdale",
    stateCode: "FL",
    stateName: "Florida",
    region: "Broward County Atlantic coast",
    risks: ["storm surge", "canal flooding", "high-rise wind", "evacuation traffic"],
    nearbyCounties: ["Broward", "Miami-Dade", "Palm Beach"],
    planningNote:
      "Fort Lauderdale residents should match Broward evacuation zones with canal, beach, high-rise, and mobile-home risk before Atlantic storms approach.",
    overview:
      "Fort Lauderdale hurricane risk combines Atlantic beach exposure, Intracoastal and canal flooding, high-rise wind, dense evacuation traffic, and power outages across Broward County. A storm tracking near South Florida can create dangerous water and wind conditions even when the center passes north or south of the city.",
    localHazards: [
      { heading: "Check Alert FTL Registration for a Cell-Only Household", body: "The city says households and businesses using only cell phones should manually register those numbers for Alert FTL. It identifies phone, email and text delivery options and explains how to update an existing registration. Do not assume a utility account or a city newsletter has supplied the contact information needed for emergency messages. Review the current registration directly with the city, keep the selected contact methods current and maintain another weather-warning channel. This guide has not submitted a registration or tested message delivery." },
      { heading: "Recognize the Caller Without Sharing Private Information Here", body: "Alert FTL says city notifications display 954-828-8000 on caller ID and notes that privacy-lock settings can block delivery. Its instructions suggest adjusting those settings or adding the number to a safe list, or registering a cell number. Use the official page to check the instructions for the actual phone service. Caller recognition is a communication task, not proof that a particular message establishes the home's evacuation zone. Keep addresses and care details in the official process and household record, not in a public comment or this site." },
      { heading: "Separate Building Plans From County Evacuation and Return", body: "The city's hurricane page provides Broward evacuation information, a high-rise plan file and a barrier-island access-pass application explicitly labeled for hotels/motels only. These are different resources. Ask building management about elevator, stair and receiving arrangements, then check the actual county instruction for the address. A hotel application entry does not establish a resident credential or visitor permission to return. Because the county hub was blocked during this check and linked files were not reviewed, confirm those current rules directly rather than deriving them from a file title." },
      { heading: "Exercise: The Newsletter Is Not the Alert Registration", body: "Fictional example: a cell-only condo resident receives city e-news and saves a hotel/motel access-pass link. Are emergency phone registration and household return access complete? Answer: no. Alert FTL calls for manual cell registration, while the pass entry names a different applicant group. Complete the official contact check, obtain the building's plan and read the actual departure or return instruction for the address. The useful output is two separate records: reliable warning channels and an applicable travel instruction. No account, pass eligibility or current order was tested here." }
    ],
    evacuationFocus: [
      "Check Broward County evacuation zone guidance for your address.",
      "Move vehicles away from flood-prone garages and low streets when advised.",
      "Prepare for elevator outages, stair access, documents, medicine, and chargers.",
      "Use local orders and NWS alerts rather than storm category alone."
    ],
    localSearches: [
      "Fort Lauderdale hurricane tracker",
      "Broward County evacuation zone",
      "Fort Lauderdale storm surge",
      "Fort Lauderdale hurricane alerts",
      "Fort Lauderdale canal flooding hurricane"
    ],
    faqs: [
      { question: "Is Fort Lauderdale vulnerable to storm surge?", answer: "Yes. Beach, Intracoastal, canal, and low-lying neighborhoods can face surge and flooding depending on track, tide, and rainfall." },
      { question: "Should Fort Lauderdale condo residents prepare differently?", answer: "Yes. High-rise residents should plan for elevators, garages, windows, stair access, water pressure, and power outages." },
      { question: "What should Broward residents check first?", answer: "Check Broward evacuation zone guidance, NWS alerts, local emergency management updates, and whether your household needs extra travel time." },
      { question: "Does a cell-only household need to register for Alert FTL?", answer: "The city asks cell-only households and businesses to manually register their cell numbers. Follow its current registration and contact-update instructions; receiving a newsletter does not confirm emergency phone registration." },
      { question: "Is the city's hotel/motel access-pass link a general resident pass?", answer: "The hurricane page labels that application for hotels/motels only. Its title does not establish resident or guest eligibility. Confirm the applicable current process and return instruction with the responsible authority." }
    ],
    officialResources: [
      { name: "Broward Emergency Management", description: "Official Broward County emergency alerts, evacuation, shelter, and hurricane preparedness information.", url: "https://www.broward.org/Hurricane/" },
      { name: "Fort Lauderdale Hurricane Preparedness", description: "City planning, county map, building and service-resource entries; linked files need their own review.", url: "https://www.fortlauderdale.gov/Government/Departments/Fire-Rescue/Services-Resources/Community-Programs/Hurricane-Preparedness" },
      { name: "Alert FTL", description: "Official phone, email and text registration and contact-setting instructions.", url: "https://www.fortlauderdale.gov/Government/Departments/Strategic-Communications/Alert-FTL" },
      { name: "NWS Miami-South Florida", description: "Official National Weather Service alerts and forecasts for Fort Lauderdale and South Florida.", url: "https://www.weather.gov/mfl/" },
      { name: "National Hurricane Center", description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.", url: "https://www.nhc.noaa.gov/" }
    ],
    lat: 26.1224,
    lon: -80.1373
  },
  {
    slug: "west-palm-beach",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read Palm Beach OEM home, Know Your Zone and Special Needs HTML. Checked separate evacuation/flood lookup, AlertPBC scope, limited shelter services and caregiver requirement. No visible article revision dates; old Irma homepage label not treated as current. No address, order, application, shelter opening, ride or treatment was checked; retained hazard background was not reverified." },
    name: "West Palm Beach",
    stateCode: "FL",
    stateName: "Florida",
    region: "Palm Beach County Atlantic coast",
    risks: ["coastal surge", "Lake Okeechobee rainfall context", "tornado bands", "outages"],
    nearbyCounties: ["Palm Beach", "Martin", "Broward"],
    planningNote:
      "West Palm Beach residents should monitor Atlantic surge, Palm Beach County evacuation zones, tornado bands, rainfall, and outage risk before a storm nears the coast.",
    overview:
      "West Palm Beach hurricane risk includes Atlantic surge along barrier communities, heavy rainfall, tornado-producing rain bands, and long power outages across Palm Beach County. Storms approaching from the Bahamas or recurving along Florida's east coast can shift risk quickly across coastal and inland neighborhoods.",
    localHazards: [
      { heading: "Use the Right Lookup for the Decision", body: "Palm Beach's Know Your Zone page presents separate evacuation-zone and flood-zone tools. It describes evacuation zones in relation to storm surge and flood zones in relation to flooding from sources such as drainage, sheet flow and tides. Enter the actual address in the intended tool; the county asks users to omit punctuation. Save the tool name and result, then read the current instruction for that location. A West Palm Beach postal address or nearby coastal property's result cannot replace the home's own lookup." },
      { heading: "Check What the Special Needs Shelter Does Not Supply", body: "The county says its Special Needs Shelter provides limited services and is not a medical facility. It explicitly says it does not supply medication, dialysis, oxygen or oxygen concentrators. A staffed site with auxiliary electricity therefore does not by itself establish continuity of a person's treatment. Discuss equipment, supplies and receiving care with the responsible program and clinical team before relying on it. Record what the household brings, what the receiving operator confirms, and the alternative if the required treatment is outside the site's scope." },
      { heading: "Plan the Caregiver and the Alert Contact Together", body: "Palm Beach's program says caregivers must accompany their patients and describes limited space prioritized by need. Its page directs returning clients and providers to update or confirm their registry information. Keep application or client status, the accompanying person, transport and event instructions explicit. AlertPBC is a separate location-based notification system with phone, text and email options. Registering for alerts helps with communication but does not complete a special-needs application or establish a ride, receiving acceptance or clinical arrangement." },
      { heading: "Exercise: Backup Power Does Not Supply the Treatment", body: "Fictional example: a household assumes that an auxiliary-powered Special Needs Shelter will provide a relative's oxygen concentrator and dialysis, and that AlertPBC signup reserves the place. What is wrong? Answer: the county specifically excludes those supplied services, and alert registration is a separate process. Confirm the actual equipment and treatment plan with the care team and receiving operator, arrange the accompanying caregiver and obtain the event's directions. This is a reading exercise about the county's stated scope, not an eligibility determination or medical placement." }
    ],
    evacuationFocus: [
      "Check Palm Beach County evacuation zone and shelter guidance.",
      "Prepare for tornado warnings with an interior shelter location.",
      "Pack documents, prescriptions, chargers, pet supplies, and cash.",
      "Move vehicles away from low streets and trees when local guidance supports it."
    ],
    localSearches: [
      "West Palm Beach hurricane tracker",
      "Palm Beach County evacuation zone",
      "West Palm Beach storm surge",
      "Palm Beach hurricane alerts",
      "West Palm Beach hurricane outage"
    ],
    faqs: [
      { question: "Does West Palm Beach face storm surge?", answer: "Yes. Coastal and barrier-island areas can face surge, while inland neighborhoods may face flooding, tornadoes, and outages." },
      { question: "Are tornado warnings common during Palm Beach hurricane threats?", answer: "They can occur in tropical rain bands, so residents should keep alerts enabled and know an interior shelter spot." },
      { question: "What should West Palm Beach residents check first?", answer: "Check Palm Beach County evacuation zones, NWS alerts, NHC advisories, and household power or medical needs." },
      { question: "Does Palm Beach's Special Needs Shelter provide dialysis or oxygen equipment?", answer: "The county page says it does not provide medication, dialysis, oxygen or oxygen concentrators. Confirm an appropriate equipment and treatment plan with the clinical team and receiving program; backup electricity alone does not resolve those needs." },
      { question: "Is AlertPBC signup the same as Special Needs registration?", answer: "No. AlertPBC provides location-based notifications. The Special Needs program has a separate client process, limited services and a requirement that caregivers accompany their patients." }
    ],
    officialResources: [
      { name: "Palm Beach County Emergency Management", description: "Official county planning and notification resources.", url: "https://discover.pbcgov.org/oem/" },
      { name: "Palm Beach Know Your Zone", description: "Separate address lookups for evacuation and flood zones.", url: "https://discover.pbcgov.org/oem/Pages/Know-Your-Zone.aspx" },
      { name: "Palm Beach Special Needs", description: "Limited services, caregiver requirement and client update instructions.", url: "https://discover.pbcgov.org/oem/Pages/Special-Needs.aspx" },
      { name: "NWS Miami-South Florida", description: "Official National Weather Service alerts and forecasts for Palm Beach County.", url: "https://www.weather.gov/mfl/" },
      { name: "National Hurricane Center", description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.", url: "https://www.nhc.noaa.gov/" }
    ],
    lat: 26.7153,
    lon: -80.0534
  },
  {
    slug: "lake-charles",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read Lake Charles city homepage alert-channel entries. Its linked emergency-alert endpoint returned a JavaScript portal shell; Calcasieu's listed preparedness URL returned HTTP 403. This limited check confirms navigation labels, not alert delivery, parish rules or service availability. No address, order, road, shelter, ride, medical arrangement or industrial status was verified; retained hazard background was not reverified." },
    name: "Lake Charles",
    stateCode: "LA",
    stateName: "Louisiana",
    region: "Southwest Louisiana Gulf Coast",
    risks: ["Calcasieu surge", "industrial corridor outages", "rapid intensification", "inland flooding"],
    nearbyCounties: ["Calcasieu", "Cameron", "Beauregard"],
    planningNote:
      "Record the parish for the actual address, the instruction that applies there, a receiving destination and the services needed to reach it. Use NHC discussions for changes in the approaching storm.",
    overview:
      "Lake Charles hurricane risk is shaped by the southwest Louisiana coast, Calcasieu Lake, nearby Cameron Parish, industrial infrastructure, and a history of intense Gulf landfalls. Storms can intensify late and bring surge, wind, flooding, and long recovery challenges.",
    localHazards: [
      { heading: "Give Each Address Its Own Parish Instruction", body: "A Lake Charles household may have relatives, work or a destination in Cameron or Beauregard Parish. Record each address's jurisdiction before applying an evacuation notice. A Cameron instruction is relevant to a journey through that parish, but it does not automatically describe the rule for a Calcasieu home. Write down the issuing authority, affected area, publication time and action required. For the coastal waterways and low routes in the plan, consult the actual flood and road information instead of estimating safety from distance inland or the forecast center line." },
      { heading: "Choose Emergency Messages and City-Service Updates Separately", body: "Lake Charles' homepage provides separate entries for emergency alerts, website notifications and city-service alerts. Use the entry that matches the information needed and check its current signup instructions. A subscription for a service update does not demonstrate receipt of an evacuation warning. Keep parish emergency information and NWS Lake Charles available through more than one channel, and save an offline household contact plan. Our linked emergency-alert request returned a portal shell, so this guide does not claim to have tested registration, message delivery or the current contents of that portal." },
      { heading: "Specify What the Receiving Destination Must Provide", body: "For a household using powered equipment or ongoing treatment, write the care and access requirements before choosing lodging. Ask the provider and responsible local service which transport and receiving arrangements are available for that person. Record acceptance, equipment, medication storage, caregiver travel and an alternative contact. A hotel booking, shelter listing and medical receiving arrangement are different confirmations. For return, check the home's access and required utilities as well as the destination's departure arrangements. An announced road reopening alone leaves power-dependent care unresolved." },
      { heading: "Exercise: A Relative's Order and a Service Message", body: "Fictional example: a Lake Charles resident receives a city-service email and a relative forwards a Cameron Parish evacuation notice. Which one settles the resident's departure instruction? Answer: neither without checking the message's purpose and the home's jurisdiction. Find the Calcasieu instruction that applies to the actual address; use the Cameron notice separately if the route or relatives are affected. Then confirm transport and the receiving place. Do not infer storm intensification from warm water alone: use the latest NHC advisory and discussion for the approaching system. No present order or travel condition is established by this exercise." }
    ],
    evacuationFocus: [
      "Identify the home's parish and read the applicable instruction; check other parishes separately for the route and destination.",
      "Leave early from surge zones, mobile homes, and low-lying communities.",
      "Plan fuel, lodging, pets, medicine, and documents before traffic builds.",
      "Prepare for long outages and delayed return after major landfalls."
    ],
    localSearches: [
      "Lake Charles hurricane tracker",
      "Lake Charles storm surge",
      "Calcasieu Parish hurricane evacuation",
      "Lake Charles hurricane alerts",
      "Southwest Louisiana hurricane tracker"
    ],
    faqs: [
      { question: "Where should I check changes in an approaching storm?", answer: "Use the latest NHC advisory and discussion, together with NWS Lake Charles local hazards. Warm Gulf water alone is insufficient to predict whether a particular storm will intensify." },
      { question: "Should Lake Charles residents evacuate for surge risk?", answer: "Residents in official surge zones, mobile homes, or low-lying areas should follow parish orders and leave early when advised." },
      { question: "What should Lake Charles households prepare for after landfall?", answer: "Prepare for outages, fuel limits, debris, industrial disruptions, road closures, and delayed reentry." },
      { question: "Does a Cameron Parish order automatically cover my Lake Charles home?", answer: "Check the actual address and jurisdiction. Apply the responsible authority's instruction to that location, and check Cameron separately when a route, relative or destination there is involved." },
      { question: "Does signing up for city-service updates confirm emergency alert delivery?", answer: "The city lists separate emergency, website and city-service notification entries. Check the current emergency signup instructions and keep another warning channel available; delivery was not tested for this guide." }
    ],
    officialResources: [
      { name: "Lake Charles Official City Website", description: "Separate entries for emergency, website and city-service notifications; delivery was not tested.", url: "https://www.cityoflakecharles.com/" },
      { name: "Calcasieu Parish Emergency Preparedness", description: "Official Calcasieu Parish emergency alerts, evacuation, and preparedness information.", url: "https://www.calcasieu.gov/services/emergency-preparedness" },
      { name: "NWS Lake Charles", description: "Official National Weather Service alerts and forecasts for southwest Louisiana.", url: "https://www.weather.gov/lch/" },
      { name: "National Hurricane Center", description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.", url: "https://www.nhc.noaa.gov/" }
    ],
    lat: 30.2266,
    lon: -93.2174
  },
  {
    slug: "outer-banks",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read NC Emergency Management Know Your Zone FAQ and Currituck Emergency Management HTML, including its alert-platform transition notice. No visible article revision dates. Dare and Hyde entries returned HTTP 403; NCDOT ferry HTML exposed only limited navigation, not service status. No county order, address result, ferry, road, alert delivery or reentry permission was verified; retained hazard background was not reverified." },
    name: "Outer Banks",
    stateCode: "NC",
    stateName: "North Carolina",
    region: "North Carolina barrier islands",
    risks: ["island access", "sound-side flooding", "ocean overwash", "evacuation timing"],
    nearbyCounties: ["Dare", "Hyde", "Currituck"],
    planningNote:
      "Outer Banks residents and visitors should decide early because ferry, bridge, NC-12, overwash, and sound-side flooding can limit safe travel before peak conditions.",
    overview:
      "The Outer Banks face a distinct hurricane risk because narrow barrier islands can be cut by ocean overwash, sound-side flooding, bridge restrictions, and ferry disruptions. Visitors and residents often receive different evacuation timing, so official Dare, Hyde, and Currituck guidance matters.",
    localHazards: [
      { heading: "Identify the County Before Reading an Order", body: "Outer Banks is a regional label spanning Dare, Hyde and Currituck counties. NC Emergency Management lists all three in Know Your Zone, but local officials issue evacuation instructions and zone sets vary by county. Start with the street address and county, then save the map result and the actual instruction's scope. A visitor in Corolla should not automatically apply a Dare County notice, and a mainland address needs its own lookup. If the map fails or the address is unclear, contact the responsible local emergency office rather than assigning a zone from a nearby beach name." },
      { heading: "Check Each Transport Leg and the Receiving Place", body: "For the planned journey, list the road, bridge or ferry legs actually needed and a destination confirmed to receive the household. Check road conditions through DriveNC and ferry information through NCDOT separately; a road being usable does not establish that a ferry is operating. Save the latest result and the next check time. NC Emergency Management also directs residents to ReadyNC for open shelters. A shelter opening, a ferry departure and permission to reenter an island answer different questions and need separate confirmation before travel." },
      { heading: "Check Whether the Alert Account Needs Replacing", body: "Currituck's Emergency Management page carries a notification-platform upgrade notice requiring all users to create a new account, including existing subscribers. A past successful message therefore does not settle whether the current registration is ready. Follow the county's current signup instructions and verify the contact details used for the trip. For Dare or Hyde, use that county's own notification and emergency information; the Currituck notice does not describe their systems. No subscriber delivery was tested for this guide, and receiving an alert does not by itself confirm road access." },
      { heading: "Exercise: One Regional Name, Two Different Permissions", body: "Fictional example: a Corolla visitor saves a Dare County return notice and a week-old ferry timetable. Can the visitor use these to restart the trip? Answer: neither establishes the required conditions. First identify the lodging's county and the instruction that applies to visitors there. Then check the actual route, any ferry service needed and the lodging's readiness to receive guests. NC Emergency Management describes locally staged reentry and advises visitors to contact accommodations. Keep those checks distinct from an evacuation-zone lookup: a zone describes departure planning, not a reservation or permission to return." }
    ],
    evacuationFocus: [
      "Follow Dare, Hyde, or Currituck evacuation instructions for residents and visitors.",
      "Do not wait for visible severe weather before leaving barrier islands.",
      "Plan fuel, lodging, pets, medication, ferry or bridge access, and reentry delays.",
      "Monitor both ocean overwash and sound-side flooding alerts."
    ],
    localSearches: [
      "Outer Banks hurricane tracker",
      "Outer Banks evacuation",
      "Dare County hurricane alerts",
      "NC 12 hurricane overwash",
      "Outer Banks sound-side flooding"
    ],
    faqs: [
      { question: "Why do Outer Banks evacuations start early?", answer: "Barrier-island routes, bridges, ferries, and NC-12 can become limited by overwash, flooding, wind, and traffic before peak conditions." },
      { question: "Is sound-side flooding dangerous on the Outer Banks?", answer: "Yes. Wind can push water into the sounds and flood areas that may not face the highest ocean surge." },
      { question: "Should visitors watch different instructions?", answer: "Yes. Visitor evacuation orders may come earlier than resident orders, so check county guidance directly." },
      { question: "Will my old Currituck Alert account automatically continue?", answer: "The county page carries a platform-transition notice requiring all users, including existing subscribers, to create a new account. Follow its current instructions and verify your contact details; message delivery was not tested here." },
      { question: "Does a road reopening confirm ferry service or visitor reentry?", answer: "Check those separately: current road conditions, the required ferry service, the local return instruction and the accommodation's readiness to receive visitors. A reopening on one leg does not establish the whole journey." }
    ],
    officialResources: [
      { name: "Dare County Emergency Management", description: "Official Outer Banks evacuation, alerts, and emergency management information for Dare County.", url: "https://www.darenc.gov/departments/emergency-management" },
      { name: "NC Know Your Zone", description: "Address lookup and FAQ on local orders, shelters and staged reentry.", url: "https://www.ncdps.gov/our-organization/emergency-management/emergency-preparedness/know-your-zone" },
      { name: "Currituck Emergency Management", description: "County contacts and alert-platform transition instructions; confirm current registration.", url: "https://currituckcountync.gov/emergency-management/" },
      { name: "NWS Newport/Morehead City", description: "Official National Weather Service alerts and forecasts for the Outer Banks.", url: "https://www.weather.gov/mhx/" },
      { name: "National Hurricane Center", description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.", url: "https://www.nhc.noaa.gov/" }
    ],
    lat: 35.5585,
    lon: -75.4665
  },
  {
    slug: "myrtle-beach",
    dateModified: "2026-11-24",
    searchEntry: {
      title: "Myrtle Beach Hurricane Update: Tracker & Alerts",
      description: "Find Myrtle Beach hurricane updates with NHC storm tracking, local NWS alerts and Horry County evacuation guidance for residents, hotels and rental visitors.",
      headline: "Myrtle Beach Hurricane Update: What to Check Today",
      summary: "For today's Myrtle Beach hurricane update, check the current NHC storm screen and local NWS alerts below, then verify Horry County instructions for your exact address. A storm's distance or an empty list cannot establish that the Grand Strand is safe.",
      actions: [
        { label: "Check Myrtle Beach area alerts", href: "#city-live", detail: "Open the full NWS message for its issue time, affected area, hazard and instructions; conditions can differ across Horry County." },
        { label: "Check Horry County evacuation instructions", href: "https://www.horrycountysc.gov/departments/emergency-management/hurricanes/evacuations/", detail: "Keep your home or rental address with the departure-area instructions. Follow current officers and signs for any controlled routes." },
        { label: "Confirm a destination and transport", href: "https://www.horrycountysc.gov/departments/emergency-management/hurricanes/shelters/", detail: "Verify an active receiving site and any ride separately. A hotel message, standing shelter list or navigation route is not confirmation." }
      ]
    },
    sourceCheck: { date: "2026-11-11", scope: "Read Horry County's Emergency Management, Evacuations and Shelters HTML: notification channels, departure-area route descriptions, conditional US 501 reversal, opening announcements and Coast RTA entry. No visible article revision dates. Did not adopt older agency names, medical admission details or a category-based shelter rule as present operations. Linked maps, bus routes and current openings were not reviewed. No address, order, road, shelter, ride or care arrangement was verified; retained hazard background was not reverified." },
    name: "Myrtle Beach",
    stateCode: "SC",
    stateName: "South Carolina",
    region: "Grand Strand and Horry County coast",
    risks: ["coastal surge", "tourist evacuation", "river flooding", "power outages"],
    nearbyCounties: ["Horry", "Georgetown", "Brunswick"],
    planningNote:
      "Myrtle Beach households and visitors should watch Horry County evacuation zones, coastal surge, river flooding, and hotel or rental travel timing together.",
    overview:
      "Myrtle Beach hurricane risk includes Grand Strand surge, beach erosion, tourist evacuation pressure, inland river flooding, and power outages across Horry County. Visitors may not know local zones, so clear official guidance matters during every tropical threat.",
    localHazards: [
      { heading: "Grand Strand Surge", body: "Oceanfront, low-lying, and marsh-adjacent areas can face surge, erosion, and road flooding." },
      { heading: "Tourist Evacuation Pressure", body: "Hotels, rentals, traffic, fuel, and unfamiliar routes can complicate evacuation decisions for visitors." },
      { heading: "River Flooding After Landfall", body: "Flooding can continue after a storm moves inland as rainfall drains through regional rivers." },
      { heading: "Match the Rental Address With the Departure Area", body: "Horry County's evacuation page separates departure areas using local landmarks, including Briarcliffe Acres, 10th Avenue North, Myrtle Beach International Airport and Surfside Beach. Its standing route descriptions differ between those areas. Save the exact accommodation address and relevant official instructions instead of choosing the first road associated with the phrase 'Myrtle Beach'. Ask the property manager about building arrangements, but keep the actual evacuation announcement and route controls as separate official records. A rental checkout message does not establish that another neighborhood's route or a remembered interchange applies to this trip." },
      { heading: "A Reversal Pattern Is Not an Optional Shortcut", body: "The county describes conditional lane reversal on parts of US 501 and warns against entering a reversal pattern unless directed by law enforcement. It also warns that a driver cannot simply leave the pattern after entering it. Plan the receiving destination before the trip and follow the actual officers and signs on the day. An app's preferred exit, a past evacuation video or a planning map does not authorize a maneuver through a closed ramp. This guide does not reproduce turn-by-turn instructions or report that any reversal is currently operating." },
      { heading: "Confirm the Receiving Site and Transport Separately", body: "Horry's shelter page says officials determine which facilities open and when, and directs readers to SCEMD or the Red Cross for active public shelter information. It also links Coast RTA for questions about bus routes and help with transport. Confirm the actual open site, intake instructions and household requirements with the responsible operators. A listed school and a bus map do not establish a usable trip or medical placement. Some standing shelter wording uses older agency names; verify current care arrangements directly rather than copying a saved phone instruction into the departure plan." },
      { heading: "Myrtle Beach Exercise: Will the Familiar Exit Work?", body: "Fictional record: visitors have a host's acceptance and a navigation route from last summer, but the current official traffic instruction uses a controlled reversal pattern. The host expects them to take a familiar exit partway through it. What needs resolving? The driver must follow the official controls and confirm a permitted approach to the destination, updating the host or choosing an accepted alternate if needed. The route record should retain the departure address, actual instruction, destination and receiving contact together. Neither a hotel checkout nor the app settles lane access. This example verifies no order, reversal, road, bus or shelter." }
    ],
    evacuationFocus: [
      "Check Horry County evacuation zones and South Carolina emergency guidance.",
      "Keep the rental's exact address and departure area beside official route instructions; a manager's message is not a substitute for traffic controls.",
      "Plan around coastal routes, fuel, pets, medicine, and lodging.",
      "Do not return until local officials say roads and utilities are safe."
    ],
    localSearches: [
      "Myrtle Beach hurricane tracker",
      "Myrtle Beach evacuation zone",
      "Horry County hurricane alerts",
      "Grand Strand storm surge",
      "Myrtle Beach hurricane evacuation"
    ],
    faqs: [
      { question: "Do Myrtle Beach visitors need to follow evacuation orders?", answer: "Yes. Visitors should follow official Horry County and South Carolina guidance and leave early when visitor evacuation is ordered." },
      { question: "Can Myrtle Beach flood after a hurricane passes?", answer: "Yes. River and rainfall flooding can continue after landfall, especially when water drains through the region." },
      { question: "What should Myrtle Beach residents check first?", answer: "Check evacuation zones, NWS alerts, hotel or rental guidance if applicable, and county emergency management updates." },
      { question: "Can a Myrtle Beach driver enter a reversed lane using a navigation app?", answer: "Follow officers and official controls. Horry County says not to enter a reversal pattern unless directed by law enforcement and warns that you cannot simply leave it once in the pattern. A planning map or app does not authorize entry or an exit." },
      { question: "Does a Horry County shelter listing confirm a destination?", answer: "Officials determine which facilities open and when. Check the actual active site, intake and household arrangements with the responsible operator, and confirm any Coast RTA transport separately. A school listing or bus-route link is not a reservation." }
    ],
    officialResources: [
      { name: "Horry County Emergency Management", description: "Official Horry County emergency alerts, evacuation, and hurricane preparedness information.", url: "https://www.horrycountysc.gov/departments/emergency-management/" },
      { name: "Horry County Evacuations", description: "Departure-area route descriptions and conditional US 501 reversal rules. Follow current officers, signs and official announcements.", url: "https://www.horrycountysc.gov/departments/emergency-management/hurricanes/evacuations/" },
      { name: "Horry County Shelters", description: "Opening process and active-shelter and Coast RTA information entries. Reconfirm current operators, openings and household requirements.", url: "https://www.horrycountysc.gov/departments/emergency-management/hurricanes/shelters/" },
      { name: "NWS Wilmington NC", description: "Official National Weather Service alerts and forecasts for the Grand Strand.", url: "https://www.weather.gov/ilm/" },
      { name: "National Hurricane Center", description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.", url: "https://www.nhc.noaa.gov/" }
    ],
    lat: 33.6891,
    lon: -78.8867
  },
  {
    slug: "brunswick",
    dateModified: "2026-11-06",
    sourceCheck: { date: "2026-11-06", scope: "Read Glynn County EMA's current landing and Evacuation pages, including alert channels and the ride-assistance entry. No individual zone lookup, current evacuation order, bridge status, registry eligibility, application acceptance, ride or shelter arrangement was verified." },
    name: "Brunswick",
    stateCode: "GA",
    stateName: "Georgia",
    region: "Georgia Golden Isles",
    risks: ["coastal surge", "marsh flooding", "island access", "tree damage"],
    nearbyCounties: ["Glynn", "Camden", "McIntosh"],
    planningNote:
      "Brunswick and Golden Isles residents should monitor Glynn County evacuation zones, marsh flooding, island access, and tree-related outage risk before coastal storms arrive.",
    overview:
      "Brunswick hurricane risk is shaped by the Golden Isles, tidal marshes, low-lying roads, causeways, and tree damage across Glynn County. Storms tracking near Florida or the Southeast coast can bring surge, rain, tornado warnings, and long outages.",
    localHazards: [
      { heading: "Golden Isles Access", body: "St. Simons, Sea Island, Jekyll Island, and nearby communities rely on routes that can be limited by flooding, wind, and official orders." },
      { heading: "Marsh and Tidal Flooding", body: "Tidal creeks and marshes can flood roads and neighborhoods when surge, tide, and rainfall overlap." },
      { heading: "Trees and Utility Damage", body: "Wind and saturated soil can bring down trees and lines across coastal Georgia." },
      { heading: "Read Glynn's Notification and Evacuation Instructions Together", body: "Glynn County's Evacuation page describes Emergency Alert System broadcasts, phone and community notifications, and arranging a neighbor contact if messages may be missed. Before a threat, identify your notification channel and a backup person. During a threat, record which neighborhood or group a new instruction names, its issue time, the protective action and the departure or reentry instruction. The standing webpage describes a process; it does not itself order today's evacuation or establish that a causeway is open." },
      { heading: "Turn the Assistance Entry Into a Confirmed Arrangement", body: "The same county page links ride assistance and functional-access-needs information. Ask the responsible program about current eligibility, application steps and what it can provide. Record the contact, reply date, pickup instructions if assigned, destination and who will recheck activation. Keep 'form submitted' separate from 'ride and receiving arrangements confirmed'. Resolve unknowns with the agency before hazardous conditions; a form link cannot guarantee a particular vehicle, medical service or shelter placement." },
      { heading: "Brunswick Reading Task: What Is Still Missing?", body: "Illustrative household record: you have bookmarked Glynn's evacuation page and submitted a ride request, but have no pickup instructions. Can you mark transport complete? No. The unresolved fields are the service's confirmation, pickup plan, destination and activation instructions. Next, compare a current official notice with the household's location; never substitute a neighboring county's zone labels or a past storm's island restrictions for Glynn's present instructions." }
    ],
    evacuationFocus: [
      "Check Glynn County evacuation and reentry guidance.",
      "Confirm the applicable local instruction and arrange transport early for barrier-island, mobile-home or surge-exposed households; follow its timing.",
      "Plan around causeways, fuel, lodging, pets, medicine, and documents.",
      "Prepare for outages, debris, road closures, and delayed return."
    ],
    localSearches: [
      "Brunswick GA hurricane tracker",
      "Glynn County hurricane evacuation",
      "Golden Isles storm surge",
      "Brunswick hurricane alerts",
      "St Simons hurricane evacuation"
    ],
    faqs: [
      { question: "Is Brunswick vulnerable to storm surge?", answer: "Yes. Brunswick, marsh communities, and the Golden Isles can face surge and tidal flooding during coastal tropical systems." },
      { question: "Why do causeways matter for Brunswick evacuations?", answer: "Barrier-island and coastal routes can be affected by flooding, wind, traffic, and official restrictions." },
      { question: "Can Brunswick have impacts without a direct landfall?", answer: "Yes. Nearby tracks can still bring surge, rain, tornado warnings, tree damage, and outages." },
      { question: "Does a Glynn County ride-assistance form confirm a pickup?", answer: "No. Confirm eligibility, acceptance, pickup, destination and activation instructions with the responsible program. Record the actual reply and unresolved needs; the standing evacuation page is not a current dispatch or shelter assignment." }
    ],
    officialResources: [
      { name: "Glynn County Emergency Management", description: "Official Glynn County emergency alerts, evacuation, and preparedness information.", url: "https://www.glynncounty.org/government/departments/emergency-management-agency-ema" },
      { name: "Glynn County Evacuation and Ride Assistance", description: "Read the county's notification process, functional-access-needs information and ride-assistance entry, then confirm current instructions with the agency.", url: "https://www.glynncounty.org/government/departments/emergency-management-agency-ema/evacuation" },
      { name: "NWS Jacksonville", description: "Official National Weather Service alerts and forecasts for coastal Georgia.", url: "https://www.weather.gov/jax/" },
      { name: "National Hurricane Center", description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.", url: "https://www.nhc.noaa.gov/" }
    ],
    lat: 31.1499,
    lon: -81.4915
  },
  {
    slug: "gulf-shores",
    dateModified: "2026-11-09",
    sourceCheck: { date: "2026-11-09", scope: "Read Baldwin County's Evacuation Zones, Evacuation Information and Transportation to Shelters HTML pages. No visible revision dates; the linked county map is labeled 2024 and the Gulf Shores PDF link is labeled 2020. Those maps were not independently reviewed. No current order, road condition, shelter opening, pickup or visitor eligibility was verified. Other retained hazard background was not reverified." },
    name: "Gulf Shores",
    stateCode: "AL",
    stateName: "Alabama",
    region: "Alabama beach communities",
    risks: ["beach surge", "tourist evacuation", "bridge access", "tornado bands"],
    nearbyCounties: ["Baldwin", "Mobile", "Escambia"],
    planningNote:
      "Gulf Shores residents and visitors should watch Baldwin County evacuation guidance, beach surge, bridge access, tornado bands, and post-storm reentry rules.",
    overview:
      "Gulf Shores hurricane risk includes direct Gulf surge, beach erosion, tourist evacuation pressure, bridge and causeway access, tornado warnings, and outages across coastal Baldwin County. Visitors should treat official evacuation guidance as a travel deadline, not a suggestion.",
    localHazards: [
      { heading: "Beach Surge and Erosion", body: "Gulf-front properties and low roads can face surge, wave action, and overwash before peak wind." },
      { heading: "Visitor and Rental Evacuation", body: "Hotels, rentals, pets, fuel, and long drives inland can make late departures difficult." },
      { heading: "Bridge and Reentry Constraints", body: "Access and reentry may be controlled after a storm because of flooding, debris, utilities, and rescue operations." },
      { heading: "Find the County Zone for the Lodging Address", body: "Start with the full street address of the home, hotel or rental, rather than the Gulf Shores mailing name alone. Baldwin County's standing zone explanation includes Pleasure Island south of the Intracoastal Canal, including Gulf Shores, in Zone 1, and also addresses manufactured homes and low-lying flood-prone locations countywide. Its evacuation page links county and city maps. Save the source and ask county or city emergency management to resolve an unclear boundary. A standing map does not announce today's evacuation order, and the forecast category alone does not tell you when to leave." },
      { heading: "Read the Actual Order, Not Just the Category Scenario", body: "The county publishes category-based planning scenarios and a separate option for elected officials to widen evacuation based on NWS and NHC guidance. Do not turn that planning table into an automatic order. When a notice appears, record its issuing authority, affected zones or populations, issue time, departure instructions and where updates will appear. Compare the notice with the lodging address and with any instructions for manufactured housing or flood-prone areas. If the instruction is unclear, seek clarification while travel is still possible; do not wait for a preferred model track to confirm the decision." },
      { heading: "Verify the Route and Destination Together", body: "Baldwin County's evacuation information page links evacuation routes, county road notices and ALDOT traffic reports. Open those official entries before departure and check again if the order or conditions change. Save the intended destination, the roads or crossings it requires, the latest official restriction and the time checked. A route on a planning map is not proof that a bridge is open now. Arrange lodging away from the threatened area and confirm the host will accept your household and animals. A hotel checkout message does not itself reserve a shelter bed or establish a safe alternative route." },
      { heading: "Ask About Transport Before Assuming a Ride", body: "The county's transportation page describes BRATS service for residents without transportation during a local state of emergency and a separate county evacuation process under specified mandatory orders. It encourages advance scheduling. For Central and South Baldwin, the page lists 251-972-6817. Confirm current eligibility, activation, pickup, wheelchair accommodation, caregiver and pet arrangements, destination and how changes will be communicated. Visitors should ask the operator whether assistance is available to them; the resident service description is not a visitor booking. The county directs people with certain medical needs to a separate provider, so confirm suitability with the responsible service and care team." },
      { heading: "A Visitor Planning Record to Complete Before Departure", body: "Write down the rental address, county zone source, official order channel, household driver, departure trigger, destination confirmation and transport callback details. Add any unanswered question and who will resolve it. For example, a hypothetical family whose rental manager asks them to leave still needs to check the official notice, confirm an inland host, and review road notices; a manager's message does not settle those other questions. After the storm, check the current reentry authority and the property's access status separately. A reservation, utility restoration report or image of a clear beach does not establish permission to return." }
    ],
    evacuationFocus: [
      "Check Baldwin County evacuation and shelter guidance.",
      "Visitors should leave early when tourist evacuation is advised.",
      "Plan fuel, lodging, pets, medication, documents, and route timing.",
      "Wait for official reentry clearance before returning to beach areas."
    ],
    localSearches: [
      "Gulf Shores hurricane tracker",
      "Baldwin County hurricane evacuation",
      "Gulf Shores storm surge",
      "Alabama beach hurricane alerts",
      "Gulf Shores hurricane evacuation"
    ],
    faqs: [
      { question: "Should Gulf Shores visitors evacuate early?", answer: "Yes. Visitors should follow Baldwin County guidance and leave early when advised because beach routes and lodging can become constrained." },
      { question: "Is Gulf Shores storm surge risk high?", answer: "Yes. Gulf-front and low-lying beach areas can face dangerous surge and wave action." },
      { question: "Can Gulf Shores get tornado warnings during hurricanes?", answer: "Yes. Tropical rain bands can produce quick tornado warnings along the Alabama coast." },
      { question: "Does Baldwin County's category table issue an evacuation order?", answer: "No. It describes planning scenarios. Check the actual current notice from the responsible officials for affected areas and instructions; officials can widen the evacuation." },
      { question: "Does the BRATS information guarantee a visitor a ride?", answer: "No. The county describes resident services and specific activation conditions. Ask the operator about eligibility and obtain a confirmed pickup and suitable destination before relying on the service." },
      { question: "Where should I check Gulf Shores evacuation roads?", answer: "Use the county's Evacuation Information page for official route, county road-notice and ALDOT traffic-report links. A route map is a planning aid, not a current bridge-opening or traffic guarantee." }
    ],
    officialResources: [
      { name: "Baldwin County Emergency Management Agency", description: "Official Baldwin County alerts, evacuation, shelter, and hurricane preparedness information.", url: "https://baldwincountyal.gov/departments/EMA" },
      { name: "Baldwin County Evacuation Zones", description: "Standing county zone definitions and planning scenarios. Confirm current orders separately.", url: "https://baldwincountyal.gov/services/ema/evacuation-information/evacuation-zones" },
      { name: "Baldwin County Evacuation and Road Resources", description: "Official entry to route maps, county road notices, ALDOT traffic reports and city zone resources.", url: "https://baldwincountyal.gov/services/ema/evacuation-information" },
      { name: "Baldwin County Transportation to Shelters", description: "BRATS and medical transport process, contacts and activation conditions; confirm an individual arrangement directly.", url: "https://baldwincountyal.gov/services/ema/shelters/transportation-to-shelters" },
      { name: "NWS Mobile/Pensacola", description: "Official National Weather Service alerts and forecasts for the Alabama Gulf Coast.", url: "https://www.weather.gov/mob/" },
      { name: "National Hurricane Center", description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.", url: "https://www.nhc.noaa.gov/" }
    ],
    lat: 30.246,
    lon: -87.7008
  },
  {
    slug: "gulfport",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read Gulfport's homepage, sandbag article R145, MEMA Hurricanes HTML and the state county-contact directory's Harrison row. City homepage dates sandbag item October 2, 2026; article itself has a relative weekend window. No visible revision dates on MEMA pages. Harrison site returned HTTP 403. Linked maps and current distribution were not checked. No address, order, shelter, road or assistance arrangement was verified; retained hazard background was not reverified." },
    name: "Gulfport",
    stateCode: "MS",
    stateName: "Mississippi",
    region: "Mississippi Gulf Coast",
    risks: ["Gulf surge", "low coastal roads", "port disruption", "outages"],
    nearbyCounties: ["Harrison", "Hancock", "Jackson"],
    planningNote:
      "Gulfport residents should prepare for Gulf surge, port and waterfront exposure, low coastal roads, and outages before central Gulf storms approach.",
    overview:
      "Gulfport hurricane risk is defined by open Gulf exposure, low elevation, port and waterfront infrastructure, and storm histories that show how surge can dominate coastal impacts. Residents should follow Harrison County guidance and prepare for disruption beyond landfall day.",
    localHazards: [
      { heading: "Choose the Harrison Product, Then Check Its Purpose", body: "MEMA's hurricane page separately lists Harrison evacuation-zone maps, surge-potential maps and a statewide evacuation map. Use the county-specific product for the question being asked, retaining its legend, source and edition. A surge-potential map is not a current forecast, and a regional route map does not show that a neighborhood road is open. For the actual home and proposed destination, obtain the applicable local instruction and current travel information. The linked maps were not read in this check, so no zone assignment or map edition is supplied here." },
      { heading: "Date a Resource Notice Before Acting on It", body: "Gulfport's homepage lists a sandbag notice dated October 2, 2026. Its linked article says distribution continues 'through this weekend' as needed and conditions allow, with limited supplies and self-loading. That relative window cannot be applied to a later week merely because the article remains online. Find the current city announcement before planning a collection trip, including its location, time and assistance details. This older example explains how to read a service notice; it does not identify an operating distribution site today or replace the home's evacuation instruction." },
      { heading: "Use the County Contact to Resolve Local Arrangements", body: "MEMA's county directory lists Harrison County Emergency Management at 228-865-4002. Use the official directory for planning questions about the responsible office when a saved county web link is unavailable. Ask the office or designated operator about the actual instruction, receiving location and assistance process; the existence of a contact number does not confirm a vehicle, bed or clinical service. For a household with refrigerated medication or powered equipment, MEMA's preparation guidance calls for an alternate plan. Confirm the required care and power arrangements with the provider and destination before relying on travel alone." },
      { heading: "Exercise: What Does 'Through This Weekend' Mean?", body: "Fictional example: a resident finds Gulfport's October 2 sandbag item in November and assumes the listed sites operate every weekend. Is that supported? Answer: no. The article describes a limited, conditional window and supplies; it does not publish a repeating schedule. Find a current announcement or confirm the service with the responsible city office before travelling. Separately check the address's evacuation instruction and receiving plan. The exercise uses a real older notice without presenting its locations or operating hours as current services."
      }
    ],
    evacuationFocus: [
      "Check Harrison County evacuation instructions and shelters.",
      "Leave early from surge zones, mobile homes, and low coastal roads.",
      "Move vehicles away from waterfront and flood-prone areas when advised.",
      "Prepare documents, prescriptions, chargers, cash, pets, and cleanup records."
    ],
    localSearches: [
      "Gulfport hurricane tracker",
      "Gulfport storm surge",
      "Harrison County hurricane evacuation",
      "Mississippi Gulf Coast hurricane alerts",
      "Gulfport hurricane recovery"
    ],
    faqs: [
      { question: "Is Gulfport vulnerable to storm surge?", answer: "Yes. Gulfport sits on a low Gulf-facing coast where surge can move across roads and waterfront areas." },
      { question: "Should Gulfport mobile-home residents leave early?", answer: "Yes. Mobile homes are vulnerable to wind and flooding, so residents should follow evacuation guidance early." },
      { question: "What should Gulfport residents prepare for after landfall?", answer: "Prepare for outages, debris, limited fuel, reentry delays, insurance documentation, and cleanup hazards." },
      { question: "Does an older city sandbag notice confirm distribution today?", answer: "No. The reviewed notice has a relative weekend window and conditional availability. Confirm a current announcement and service details rather than treating a retained article as a repeating schedule." },
      { question: "Where can I find the county contact if the saved Harrison site fails?", answer: "MEMA maintains an official county emergency-management directory with a Harrison County entry. Use that for planning contacts; a contact entry is not confirmation of current shelter, transport or road availability." }
    ],
    officialResources: [
      { name: "Harrison County Emergency Management", description: "Official Harrison County emergency alerts, evacuation, shelter, and hurricane preparedness information.", url: "https://harrisoncountyms.gov/departments/emergency-management-agency/" },
      { name: "MEMA County Emergency Contacts", description: "State directory including Harrison County's planning contact.", url: "https://www.msema.org/get-assistance/county-emergency-management-contacts" },
      { name: "MEMA Hurricane Resources", description: "Separate county evacuation and surge-map entries and household preparation.", url: "https://www.msema.org/prepare/types-disasters/hurricanes" },
      { name: "Gulfport Sandbag Notice: Older Reading Example", description: "Homepage dates this item October 2, 2026; its relative weekend window is not current service confirmation.", url: "https://www.gulfport-ms.gov/news_detail_T18_R145.php" },
      { name: "NWS New Orleans/Baton Rouge", description: "Official National Weather Service alerts and forecasts for coastal Mississippi.", url: "https://www.weather.gov/lix/" },
      { name: "National Hurricane Center", description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.", url: "https://www.nhc.noaa.gov/" }
    ],
    lat: 30.3674,
    lon: -89.0928
  },
  {
    slug: "norfolk",
    dateModified: "2026-11-09",
    sourceCheck: { date: "2026-11-09", scope: "Read the City of Norfolk's Know Your Zone-Evacuation HTML page for A/B/C zones, Norfolk CARES lookup assistance, notification channels, destination planning and official route instructions. No visible revision date. No address lookup, current order, bridge restriction, shelter opening or transport arrangement was verified; other retained hazard background was not reverified." },
    name: "Norfolk",
    stateCode: "VA",
    stateName: "Virginia",
    region: "Hampton Roads and Chesapeake Bay",
    risks: ["tidal flooding", "naval base disruption", "bridge-tunnel access", "power outages"],
    nearbyCounties: ["Norfolk", "Virginia Beach", "Chesapeake", "Hampton"],
    planningNote:
      "Norfolk residents should track tidal flooding, Chesapeake Bay water levels, bridge-tunnel access, and power outages during Mid-Atlantic tropical threats.",
    overview:
      "Norfolk hurricane risk comes from tidal flooding, Chesapeake Bay and Elizabeth River water levels, dense waterfront development, bridge-tunnel constraints, and power outages across Hampton Roads. Tropical storms can be disruptive even after weakening below hurricane strength.",
    localHazards: [
      { heading: "Tidal and River Flooding", body: "Norfolk can flood when wind, tide, surge, and rainfall raise water around the bay, rivers, and low streets." },
      { heading: "Bridge-Tunnel Constraints", body: "Travel around Hampton Roads depends on crossings that can be affected by wind, flooding, traffic, and official restrictions." },
      { heading: "Outages and Essential Services", body: "Tree damage, flooded roads, and utility impacts can disrupt commuting, medical access, and communication." },
      { heading: "Look Up the Address Before Comparing Zones", body: "Norfolk implements Virginia's Know Your Zone program. The city's evacuation page says residences and businesses in Norfolk are in Zone A, B or C. Use the lookup linked from that official page for the full address, save the zone and the date checked, and keep the official page available offline. If you need help, Norfolk CARES is listed at 757-664-6510. Do not infer a zone from a neighboring street, ZIP code, flood-insurance designation or another Hampton Roads city's result. A zone identifies a planning area; a current city notice determines which areas are being told to leave." },
      { heading: "Compare Both the Origin and Destination With the Notice", body: "The city explains that evacuation may not require leaving Norfolk: depending on the event and order, a safer location in another zone could be appropriate. That is not permission to assume Zone B or C will always be safe. Check whether the destination is also covered by the current notice, confirm that the host can receive everyone, and consider power-dependent care, pets and accessibility. Record the destination's answer and a backup option before setting out. For a household without a suitable host, use current city shelter announcements; a standing shelter description does not confirm an opening or a place for an individual." },
      { heading: "Plan Crossings Without Assuming Their Availability", body: "Hampton Roads travel can depend on bridges and tunnels, but this page does not publish live crossing restrictions or a safe route. Write down which crossings your destination requires and where you will check official restrictions before departure. Norfolk specifically directs evacuees to follow posted hurricane evacuation route signs and officials' instructions rather than relying on GPS apps, which may not follow the designated route. If an official closure affects the plan, reassess the destination and route using current directions. Do not improvise a shortcut through flooded streets or assume that a longer drive is automatically safer." },
      { heading: "Receive and Preserve the City's Instructions", body: "The city's evacuation page says notices are distributed through city channels, including Norfolk Alert, and recommends registering for that notification system. Save the notice's authority, issue time, affected zones, departure instructions and next update source. Share the plan with an out-of-town contact and keep a battery-powered information option if phone service fails. A general NWS warning and a city evacuation notice answer different questions, so read both. Do not use a falling storm category or an unchanged cone image to cancel an official instruction that still applies to your address." },
      { heading: "Record Assistance Needs and Confirm the Reply", body: "Before weather deteriorates, identify who needs help reaching the vehicle, carrying equipment, obtaining medication, communicating or using the destination's facilities. Contact the appropriate city resource or service provider early and ask what assistance is actually available, when it activates and how acceptance is confirmed. A zone-lookup helpline is not a transport reservation. Keep the responsible contact, response time, pickup details if agreed, destination acceptance and unresolved questions in the household plan. Check care and equipment requirements with the relevant provider; a shelter name alone does not establish adequate electrical support or medical care." },
      { heading: "Practice a Norfolk Destination-Change Scenario", body: "Consider a hypothetical household with a Zone A home and a friend in Zone B. First check the actual notice: if it includes both zones, that friend is not an appropriate destination under the order. Contact the backup host, check the new address and the official travel instructions, and tell the out-of-town contact about the change. If the notice covers only the origin zone, still confirm that the host and the route meet the household's needs. This exercise illustrates the city's local-destination guidance; it is not a current order, a route recommendation or a claim that any particular neighborhood is safe." }
    ],
    evacuationFocus: [
      "Check Norfolk and Virginia evacuation zone guidance.",
      "Plan around bridge-tunnel restrictions and alternate routes.",
      "Move vehicles from flood-prone streets when local guidance supports it.",
      "Prepare chargers, medicine, documents, pets, radio, and safe generator rules."
    ],
    localSearches: [
      "Norfolk hurricane tracker",
      "Norfolk tidal flooding",
      "Hampton Roads hurricane alerts",
      "Norfolk evacuation zone",
      "Chesapeake Bay storm surge Norfolk"
    ],
    faqs: [
      { question: "Why does Norfolk flood during tropical systems?", answer: "Norfolk can flood from tide, surge, rainfall, river levels, and wind direction, especially in low-lying waterfront areas." },
      { question: "Do bridge-tunnels affect Norfolk hurricane planning?", answer: "Yes. Crossings can be restricted by wind, flooding, traffic, and emergency operations, so route planning should happen early." },
      { question: "Can a tropical storm still affect Norfolk?", answer: "Yes. Tropical storms can bring tidal flooding, tornado warnings, heavy rain, tree damage, and outages." },
      { question: "How can I get help finding my Norfolk evacuation zone?", answer: "Use the city's Know Your Zone-Evacuation page and its linked lookup. The page lists Norfolk CARES at 757-664-6510 for assistance. Confirm the full address rather than assuming a zone from a ZIP code." },
      { question: "Must every Norfolk evacuee leave the city?", answer: "Not necessarily. The city says a safer local destination may work depending on the storm and order. Check both addresses against the current notice and confirm the destination; no zone is guaranteed safe for every event." },
      { question: "Should I follow a GPS shortcut instead of posted evacuation directions?", answer: "Norfolk advises following posted evacuation route signs and officials' directions because GPS apps may not follow the designated route. This guide does not verify current bridge or tunnel access." }
    ],
    officialResources: [
      { name: "Norfolk Emergency Preparedness", description: "Official Norfolk emergency preparedness, alerts, evacuation, and storm information.", url: "https://www.norfolk.gov/1463/Hurricanes-Noreasters" },
      { name: "Norfolk Know Your Zone-Evacuation", description: "Official zone-lookup entry, Norfolk CARES contact, notification guidance, destination planning and route instructions.", url: "https://www.norfolk.gov/659/Evacuation-Information" },
      { name: "NWS Wakefield", description: "Official National Weather Service alerts and forecasts for Hampton Roads.", url: "https://www.weather.gov/akq/" },
      { name: "National Hurricane Center", description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.", url: "https://www.nhc.noaa.gov/" }
    ],
    lat: 36.8508,
    lon: -76.2859
  },
  {
    slug: "pensacola",
    dateModified: "2026-12-01",
    sourceCheck: { date: "2026-12-01", scope: "December 1: read Escambia Special Needs Shelter HTML for annual registry expiry, no automatic services/reserved spaces, arrival screening, requested ECAT round-trip assistance and care-provider preparation. No visible revision date. Old-event template banner not adopted as a present emergency. No form, eligibility decision, transport, opening, care placement, bridge or return permission tested. November 11 shelter-list/pet and hazard review retained, not repeated." },
    name: "Pensacola",
    stateCode: "FL",
    stateName: "Florida",
    region: "Western Florida Panhandle and Escambia Bay",
    risks: ["Gulf surge", "bay flooding", "bridge closures", "tornado bands"],
    nearbyCounties: ["Escambia", "Santa Rosa", "Baldwin"],
    planningNote:
      "Pensacola residents should watch Escambia County hurricane preparedness, Gulf and bay flooding, bridge access, tornado bands, and power outage planning together.",
    overview:
      "Pensacola hurricane risk comes from Gulf surge, Escambia Bay and Pensacola Bay water levels, barrier-island exposure, bridge constraints, tornado-producing bands, and outages across the western Panhandle. Storms moving toward the central Gulf can shift local impacts quickly, so households should rely on official county, state, and NWS guidance instead of waiting for the forecast cone to feel certain.",
    localHazards: [
      { heading: "Renew the Registry and Request the Assistance You Need", body: "Escambia's Special Needs Shelter page says registrations expire after one year and must be updated on the anniversary. It explicitly says the registry is for planning only: it does not initiate automatic services, reserve a space or replace medical screening on arrival. Discuss suitable sheltering with your physician or caregiver, then use the county-linked registry. Its transport FAQ describes possible round-trip ECAT help from home to the shelter only upon request, including a separate accessibility question. Keep that request and the operator's reply alongside the receiving plan; a registration anniversary reminder is not a pickup instruction. Before returning home, confirm equipment supplies with your provider as the county advises." },
      {
        heading: "Verify the Opening Before Traveling to a Listed Shelter",
        body: "Escambia County's Evacuation Shelter List says openings vary with each emergency and explicitly tells residents not to go until they have verified a site is open. Keep the facility name, actual announcement time, intake instructions and receiving contact together. A saved Bay Center or special-needs location is a planning lead, not an operating status. During a threat, use the county's current announcement and contact the responsible operator about access and household needs. A map marker, social post from a previous event or the storm's distance from Pensacola does not complete that opening check."
      },
      {
        heading: "Confirm Animal and Care Arrangements Without Mixing Labels",
        body: "The county's pet guidance describes a household-dog-and-cat shelter option and says the location will be posted for a disaster; it recommends arranging alternatives before relying on that option. Confirm the specific operator's opening, animal requirements and transport arrangements before counting it as a destination. A pet-friendly label is not a medical-care description, and a special-needs label does not settle every animal or caregiver question. For ongoing treatment or powered equipment, involve the person's care team and the actual receiving operator. This guide does not determine admission or an individual animal's medical requirements."
      },
      {
        heading: "Keep the Shelter Confirmation Connected to the Bridge Trip",
        body: "A Pensacola household may need both a crossing and a receiving place. Record the departure address and county, applicable local instruction, responsible driver or transport contact, accepted destination and where current road controls will be checked. If the destination changes, reconfirm transport and arrival arrangements together. The county shelter list includes medicines, essential papers, personal supplies and bedding among travel items; ask the receiving operator about the household's actual requirements. Do not infer an open bridge, a guaranteed ride or adequate equipment power from a facility name on that list."
      },
      {
        heading: "Pensacola Exercise: What Does the Saved List Prove?",
        body: "Fictional record: a family saves the county shelter list, sees a special-needs facility name and plans to take a relative using powered equipment and a dog. There is no opening announcement, care confirmation, animal arrangement or agreed ride. Can the family mark the destination ready? No. The saved page identifies contacts and planning options; the household still needs the actual operator's event instructions, suitable receiving arrangements and transport. Write each unanswered question beside a person who will resolve it. This exercise verifies no current order, shelter, bridge, treatment, animal admission or pickup."
      },
      {
        heading: "Gulf and Bay Flooding",
        body:
          "Pensacola Beach, Perdido Key, bayfront neighborhoods, and low roads can flood when storm surge, tide, rainfall, and drainage limits overlap."
      },
      {
        heading: "Bridge and Island Access",
        body:
          "Beach bridges and coastal routes can become restricted by wind, water, traffic, debris, or official emergency operations before the strongest weather arrives."
      },
      {
        heading: "Tornado Bands and Outages",
        body:
          "Outer rain bands can produce quick tornado warnings, tree damage, and outages across Escambia and Santa Rosa counties before or after closest approach."
      }
    ],
    evacuationFocus: [
      "Review Escambia hurricane preparedness guidance and local shelter updates.",
      "Follow the applicable local departure instruction, with advance transport and receiving arrangements for barrier-island, mobile-home or care-dependent households.",
      "Plan alternate routes in case bridges or coastal roads are restricted.",
      "Prepare chargers, prescriptions, documents, pet supplies, radio, and safe generator placement."
    ],
    localSearches: [
      "Pensacola hurricane tracker",
      "Pensacola Beach evacuation",
      "Escambia County hurricane alerts",
      "Pensacola storm surge",
      "Pensacola Bay hurricane flooding"
    ],
    faqs: [
      { question: "Does Escambia special-needs registration reserve a space or automatically send transport?", answer: "No. The county says the registry neither starts automatic services nor saves shelter spaces, and registrations expire after one year. Assistance must be requested when needed under local evacuation instructions. Its ECAT transport description is conditional and upon request; confirm the actual journey and medical placement separately." },
      {
        question: "Is Pensacola vulnerable to both Gulf and bay flooding?",
        answer:
          "Yes. Pensacola can flood from Gulf surge, bay water levels, tide, rainfall, and drainage limits depending on storm track and wind direction."
      },
      {
        question: "Why do bridges matter during a Pensacola hurricane?",
        answer:
          "Beach and bay routes can be affected by wind, flooding, traffic, debris, and emergency restrictions, so route timing should be part of the plan."
      },
      {
        question: "Can Pensacola get tornado warnings during tropical storms?",
        answer:
          "Yes. Tropical rain bands can produce fast-moving tornado warnings across the western Florida Panhandle even when the storm center is offshore."
      },
      { question: "Can I go directly to a shelter on Escambia's saved list?", answer: "First verify it is open for the event. The county says openings vary and directs residents not to travel before confirming an opening. Check intake, care, equipment, animal and transport arrangements separately." },
      { question: "Does pet-friendly mean a Pensacola shelter can provide medical care?", answer: "No. Animal admission and clinical capability are different questions. Confirm the actual opened facility and its arrangements with the responsible operator and care team; a dog-and-cat option is not confirmation of every species, care need or journey." }
    ],
    officialResources: [
      { name: "Escambia Special Needs Shelter and Registry", description: "Annual renewal, no automatic service or reserved space, care screening and requested transport; use the county-linked application.", url: "https://myescambia.com/our-services/public-safety/beready/hurricane-shelters/special-needs-shelter" },
      {
        name: "Escambia County Evacuation Shelter List",
        description: "County's explicit instruction to verify openings before traveling, plus planning items. Listed facilities are not proof of today's operation or admission.",
        url: "https://myescambia.com/our-services/public-safety/beready/hurricane-shelters/evacuation-shelter-list"
      },
      { name: "Escambia County Pet Shelter Planning", description: "Standing dog-and-cat shelter guidance; confirm the event location, opening and arrangements with the county.", url: "https://myescambia.com/our-services/public-safety/beready/pets-special-needs" },
      {
        name: "NWS Mobile/Pensacola",
        description: "Official National Weather Service alerts and forecasts for Pensacola and the western Panhandle.",
        url: "https://www.weather.gov/mob/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 30.4213,
    lon: -87.2169
  },
  {
    slug: "brownsville",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read Cameron County Emergency Management HTML and Cameron County 911 emergency contact directory. County HTML mixes a 2026 plan notice with older links and inconsistent registry/deadline wording; used only agency/resource roles and the explicit no-service-guarantee statement. Linked maps, videos and application forms were not reviewed. Brownsville's city emergency page returned HTTP 403. No order, address, ride, shelter or road status was verified; retained hazard background was not reverified." },
    name: "Brownsville",
    stateCode: "TX",
    stateName: "Texas",
    region: "Lower Texas Coast and Rio Grande Valley",
    risks: ["Gulf surge", "Rio Grande Valley flooding", "fast intensification", "long travel distances"],
    nearbyCounties: ["Cameron", "Willacy", "Hidalgo"],
    planningNote:
      "Brownsville households should plan around Cameron County emergency resources, Gulf surge, Rio Grande Valley flooding, fast Gulf intensification, and long travel times to safer shelter.",
    overview:
      "Brownsville hurricane risk is shaped by the lower Texas coast, Boca Chica and South Padre Island exposure, Rio Grande Valley rainfall, and the possibility of fast intensification in the western Gulf. Residents may need to make decisions with limited lead time, especially for mobile homes, coastal communities, and households needing transportation, medical support, cooling, or power-dependent care.",
    localHazards: [
      {
        heading: "Match the Coastal Address to the Instruction",
        body:
          "A Brownsville home, a South Padre Island rental and a workplace near Boca Chica need separate location records. Start with the address and responsible city or county, then read the actual evacuation instruction for that place. Cameron County's emergency page links evacuation zones and route maps, while the 911 emergency-resources page is a contact directory. Use the directory to find the responsible office; open the relevant map or announcement separately. A countywide resource link does not establish that every address has the same departure instruction or route."
      },
      {
        heading: "Turn STEAR Information Into Follow-up Questions",
        body:
          "Cameron County describes STEAR as a voluntary record of assistance needs and explicitly says registration does not guarantee a specific service. The page also uses older 'reserve your ride' wording, so treat registration as planning information and ask the responsible local service what has actually been arranged. Confirm who will contact the person, the pickup instructions, accessible vehicle or equipment requirements, accompanying care and receiving destination. Use the current official registration process rather than assuming an old form link or a fixed cutoff printed on this mixed-age resource page remains applicable."
      },
      {
        heading: "Check the Whole Valley Journey, Including Return",
        body:
          "Write down the destination's acceptance and the road legs needed to reach it. Check current road information for those legs; a regional evacuation map is planning material rather than a statement that lanes are open. Include fuel, cooling, prescriptions, caregiver travel and a contact who can receive an update if the route changes. Before returning, ask whether the home and required services are usable, not merely whether a major road has reopened. Keep utility restoration, medical access and permission to enter the neighborhood as separate checks."
      },
      {
        heading: "Exercise: Is a Registry Entry a Ride?",
        body: "Fictional example: a household has a STEAR registration record, the county 911 directory and a saved regional route map. Has assisted evacuation been confirmed? Answer: no. The registry records needs, the directory identifies contacts, and the map helps plan travel. None supplies a confirmed pickup, accessible vehicle or receiving acceptance. Ask the responsible local service about the actual arrangements and document the reply. If the household has an immediate emergency, use emergency services rather than treating a preparedness registry as an emergency dispatch request. This exercise confirms no current service or road condition."
      }
    ],
    evacuationFocus: [
      "Check Cameron County emergency resources and local city updates for your location.",
      "Leave early from mobile homes, coastal areas, flood-prone neighborhoods, or medically vulnerable households.",
      "Plan fuel, inland lodging, pets, prescriptions, documents, and route timing.",
      "Prepare for heat, outages, limited services, and communication disruption after landfall."
    ],
    localSearches: [
      "Brownsville hurricane tracker",
      "Cameron County hurricane evacuation",
      "Brownsville storm surge",
      "Rio Grande Valley hurricane alerts",
      "South Padre Island hurricane evacuation"
    ],
    faqs: [
      {
        question: "Can Brownsville hurricanes intensify quickly?",
        answer:
          "Yes. Western Gulf storms can strengthen quickly, so Brownsville residents should follow official guidance and prepare before forecasts become urgent."
      },
      {
        question: "Does Cameron County STEAR registration reserve a vehicle?",
        answer: "The county explicitly says registration does not guarantee a specific service. Confirm the event's pickup, accessibility, accompanying care and receiving arrangements with the responsible service."
      },
      {
        question: "Does the Cameron County 911 resource page show evacuation routes?",
        answer: "The reviewed 911 page is an agency contact directory. The separate County Emergency Management page links maps and preparedness material; check current instructions and road conditions separately."
      },
      {
        question: "Does Brownsville face storm surge risk?",
        answer:
          "Yes. Coastal Cameron County, Boca Chica, South Padre Island, and bay areas can face surge and overwash during Gulf tropical systems."
      },
      {
        question: "What should Brownsville residents prepare for after landfall?",
        answer:
          "Prepare for heat, outages, flooded roads, limited fuel, medical access issues, communication disruption, and delayed services after landfall."
      }
    ],
    officialResources: [
      {
        name: "Cameron County 911 Contact Directory",
        description: "Agency and assistance contacts; open evacuation maps and shelter announcements separately.",
        url: "https://www.cameroncounty911.com/emergency-resources/"
      },
      { name: "Cameron County Emergency Management", description: "Preparedness, zone/route and STEAR entries. Some material is older; confirm current procedures with the responsible service.", url: "https://www.cameroncountytx.gov/emergency-management/" },
      {
        name: "NWS Brownsville/Rio Grande Valley",
        description: "Official National Weather Service alerts and forecasts for Brownsville and the Rio Grande Valley.",
        url: "https://www.weather.gov/bro/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 25.9017,
    lon: -97.4975
  },
  {
    slug: "baton-rouge",
    dateModified: "2026-11-06",
    sourceCheck: { date: "2026-11-06", scope: "Read the East Baton Rouge MOHSEP page and its linked Red Stick Ready landing page, including the communication-plan and hazard-guide entries. No PDF contents, subscriber alert delivery, live warning, road, shelter or household care arrangement was verified." },
    name: "Baton Rouge",
    stateCode: "LA",
    stateName: "Louisiana",
    region: "Capital Area and lower Mississippi River",
    risks: ["inland wind", "river and bayou flooding", "evacuation traffic", "extended outages"],
    nearbyCounties: ["East Baton Rouge", "Ascension", "Livingston", "Iberville"],
    planningNote:
      "Baton Rouge residents should prepare for inland wind, river and bayou flooding, evacuee traffic, power outages, and medical or cooling needs as Gulf storms move into Louisiana.",
    overview:
      "Baton Rouge hurricane risk is more inland than New Orleans, but it can still be serious. Gulf storms moving through Louisiana can bring damaging wind, heavy rainfall, river and bayou flooding, tornado warnings, long outages, and major traffic from coastal evacuations. Household planning should include sheltering safely, avoiding flooded roads, and preparing for heat, medicine, communication, and power loss after the storm.",
    localHazards: [
      {
        heading: "Inland Wind and Trees",
        body:
          "Baton Rouge can see damaging wind after landfall, especially when saturated soil and tree cover increase outage, blocked-road, and debris risk."
      },
      {
        heading: "River, Bayou, and Street Flooding",
        body:
          "Heavy rain can raise bayous, drainage channels, and low roads across the Capital Area even when coastal storm surge is not the main local hazard."
      },
      {
        heading: "Evacuation Traffic and Shelters",
        body:
          "Traffic from southeast Louisiana and the coast can affect fuel, lodging, shelter capacity, work schedules, and route timing before landfall."
      },
      {
        heading: "Use Red Stick Ready for a Household Contact Record",
        body: "East Baton Rouge's MOHSEP page links Red Stick Ready. Its current landing page offers a family emergency communication plan, hurricane and flooding guides, and app information. Start from those official entries, then make a paper record of your household contacts, a backup contact outside the affected area, destination and missed-contact action. Test that the selected people can be reached. The existence of an app or downloaded plan does not establish that a warning reached every household member."
      },
      {
        heading: "Separate a Flood Recovery Notice From a Current Warning",
        body: "The Red Stick Ready page includes recovery resources labeled for the May 17-20 severe-weather event. An event-specific recovery notice answers a different question from whether flooding is imminent at your address. Record the event date and eligibility information when using recovery resources; obtain current NWS New Orleans/Baton Rouge warnings separately. For a route, check present road conditions rather than inferring access from an older recovery page or the hurricane center's distance."
      },
      {
        heading: "Baton Rouge Reading Task: Is the Communication Plan Complete?",
        body: "Illustrative record: the household has saved Red Stick Ready and the primary contact number, but the backup contact has not agreed to help and the destination is unconfirmed. Those two fields remain unresolved. Assign someone to confirm them and write the replies on paper. Keep today's warning, any local order and medical or cooling arrangements beside the plan. A communication worksheet helps coordinate a decision; it does not certify a shelter, road or home's safety."
      }
    ],
    evacuationFocus: [
      "Check East Baton Rouge emergency updates and NWS flood alerts.",
      "Match the latest official protective instruction to your location, housing, flood exposure and assistance needs rather than assuming an inland home can always shelter safely.",
      "Prepare for outages with cooling, medicine, chargers, food safety, and safe generator placement.",
      "Do not drive through flooded streets, bayou crossings, or blocked roads."
    ],
    localSearches: [
      "Baton Rouge hurricane tracker",
      "Baton Rouge hurricane power outage",
      "East Baton Rouge hurricane alerts",
      "Baton Rouge flood warning",
      "Louisiana hurricane evacuation traffic"
    ],
    faqs: [
      {
        question: "Does Baton Rouge need to worry about hurricanes inland?",
        answer:
          "Yes. Baton Rouge can face damaging wind, flooding rain, tornado warnings, traffic disruption, and long outages from Louisiana hurricane landfalls."
      },
      {
        question: "Should Baton Rouge residents evacuate for coastal surge?",
        answer:
          "Most Baton Rouge residents are not evacuating for coastal surge, but they should follow official guidance if flooding, mobile-home risk, medical needs, or local orders apply."
      },
      {
        question: "What is the biggest Baton Rouge hurricane preparation issue?",
        answer:
          "Power outages, tree damage, flooded roads, heat, medicine, communication, and safe generator use are often the most practical household concerns."
      },
      {
        question: "Is a Red Stick Ready recovery notice a current flood warning?",
        answer: "No. Check which event and dates the notice covers. Obtain the latest NWS warning and local emergency instructions separately, and record their affected area and action before using them for today's travel or shelter decision."
      }
    ],
    officialResources: [
      {
        name: "Red Stick Ready: East Baton Rouge Preparedness",
        description: "Official local entry for the family communication plan, hazard guides and event-specific resources; verify each item's date and scope.",
        url: "https://www.brla.gov/3407/Red-Stick-Ready"
      },
      {
        name: "East Baton Rouge Homeland Security and Emergency Preparedness",
        description: "Official East Baton Rouge emergency preparedness, response, warning, and disaster planning information.",
        url: "https://city.brla.gov/dept/oep/default.asp"
      },
      {
        name: "NWS New Orleans/Baton Rouge",
        description: "Official National Weather Service alerts and forecasts for Baton Rouge and southeast Louisiana.",
        url: "https://www.weather.gov/lix/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 30.4515,
    lon: -91.1871
  },
  {
    slug: "clearwater",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read Pinellas Emergency Information (displayed update September 25, 2026), Special Needs HTML and Sheriff's Emergency Access Permit requirements. Checked zone/flood-map distinction, registry follow-up and barrier-island permit scope. No visible revision dates on the latter two pages. No address, current order, shelter assignment, pickup, application, bridge or return permission was verified; retained hazard background was not reverified." },
    name: "Clearwater",
    stateCode: "FL",
    stateName: "Florida",
    region: "Pinellas County and Tampa Bay beaches",
    risks: ["Tampa Bay surge", "barrier-island evacuation", "bridge access", "visitor displacement"],
    nearbyCounties: ["Pinellas", "Hillsborough", "Pasco", "Manatee"],
    planningNote:
      "Clearwater residents and visitors should track Pinellas County emergency information, beach and bay surge, bridge access, and hotel or rental instructions before Tampa Bay threats become urgent.",
    overview:
      "Clearwater hurricane risk combines Gulf beach exposure, Tampa Bay surge, barrier-island evacuation timing, bridge routes, high-rise condo planning, and visitor travel pressure. A storm passing near the west coast of Florida can push water into both beach communities and bay-facing neighborhoods, making official zone guidance more useful than distance from the forecast cone.",
    localHazards: [
      {
        heading: "Keep the Evacuation Zone and Flood Zone in Separate Fields",
        body:
          "Pinellas County distinguishes surge-based evacuation zones from FEMA flood zones. Look up the actual home or rental address through Know Your Zone, then record the current local instruction separately. An insurance flood-zone label answers a different question from which evacuation zone an order names. A Clearwater mailing address also does not settle whether a property is on the barrier island. Keep the address, zone result, instruction and checked time together so that a visitor or caregiver can reproduce the lookup without substituting a nearby hotel's result."
      },
      {
        heading: "Confirm Registry Follow-up and Receiving Arrangements",
        body:
          "Pinellas' Special Needs program assigns a shelter type using the application information; applicants do not choose a particular shelter location. The page describes confirmation and annual follow-up, so keep contact and needs information current and respond to the county's requests. If contacted about an evacuation ride, follow the response instructions rather than assuming a vehicle has been dispatched. Document the actual pickup, equipment, caregiver and receiving instructions. A preferred school, an application receipt and the shelter assignment are different entries; use the event's directions to complete the plan."
      },
      {
        heading: "Prepare the Barrier-Island Return Credential Separately",
        body:
          "The Pinellas Sheriff lists Clearwater Beach among the barrier-island communities covered by Emergency Access Permits. The program has eligibility and documentation requirements, distinguishes residential from commercial applications, and states that a request does not guarantee issuance. Check the official process for the actual property and applicant. An issued permit supports the reentry verification process after an evacuation order is lifted; it is not an instruction that the bridge is currently open or the building is habitable. Visitors should also confirm their lodging's return arrangements instead of assuming a host's credential covers every guest."
      },
      {
        heading: "Exercise: Three Records With Different Jobs",
        body: "Fictional example: a beach renter has a FEMA flood-map printout, a special-needs application receipt and a reentry-permit request email. Which establishes the evacuation zone, assigned receiving place and permission to return today? Answer: none establishes all three, and each named decision still needs its own check. Use Pinellas' address lookup and current order for departure; follow the program's assignment and ride instructions for assistance; verify permit issuance and the actual return announcement for reentry. Keep this record separate from building access, elevators and utilities needed by the household. No application or travel status was verified here."
      }
    ],
    evacuationFocus: [
      "Check Pinellas County emergency information and evacuation zones for your address.",
      "Visitors should confirm hotel, rental, airline, and route plans early.",
      "Plan bridge timing before coastal roads, wind, or traffic reduce options.",
      "Prepare for outages with chargers, medicine, documents, pet supplies, and safe generator rules."
    ],
    localSearches: [
      "Clearwater hurricane tracker",
      "Clearwater Beach evacuation",
      "Pinellas County hurricane zone",
      "Clearwater storm surge",
      "Tampa Bay hurricane alerts"
    ],
    faqs: [
      {
        question: "Does Clearwater have both Gulf and Tampa Bay hurricane risk?",
        answer:
          "Yes. Clearwater can face Gulf beach surge, bay flooding, bridge constraints, wind, rain, and outages depending on storm track and wind direction."
      },
      {
        question: "Can I use a FEMA flood zone as my Pinellas evacuation zone?",
        answer: "Pinellas distinguishes the two. Use the actual address in the evacuation-zone lookup and read the current order; the flood-map designation answers a different planning question."
      },
      {
        question: "Does a Clearwater Beach access-permit request allow reentry?",
        answer: "The Sheriff's Office reviews eligibility and says requests do not guarantee issuance. Confirm the issued credential and actual return announcement separately; a request email does not establish current entry permission."
      },
      {
        question: "Should Clearwater Beach visitors leave early?",
        answer:
          "Visitors should follow Pinellas County and local guidance and leave early when advised because beach routes, hotels, fuel, and flights can become constrained."
      },
      {
        question: "Is a high-rise condo always safe during a Clearwater hurricane?",
        answer:
          "Not always. Wind, glass, elevator outages, garage flooding, water pressure, and building-specific rules should be part of the decision."
      }
    ],
    officialResources: [
      {
        name: "Pinellas County Emergency Information",
        description: "Official Pinellas County evacuation zones, shelters, alerts, and Tampa Bay hurricane preparedness resources.",
        url: "https://pinellas.gov/emergency-information/"
      },
      { name: "Pinellas Know Your Zone", description: "Look up the actual address's evacuation zone; read current instructions separately.", url: "https://kyz.pinellascounty.org/" },
      { name: "Pinellas Special Needs", description: "Application, follow-up, shelter-type and transport instructions.", url: "https://pinellas.gov/special-needs/" },
      { name: "Pinellas Sheriff Emergency Access Permits", description: "Barrier-island eligibility, application and post-evacuation entry requirements.", url: "https://www.pinellassheriff.gov/EmergencyAccessPermit" },
      {
        name: "NWS Tampa Bay",
        description: "Official National Weather Service alerts and forecasts for Clearwater and Tampa Bay.",
        url: "https://www.weather.gov/tbw/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 27.9659,
    lon: -82.8001
  },
  {
    slug: "morehead-city",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read Morehead City Fire/EMS Resources, Carteret Emergency Services and NC Emergency Management Know Your Zone HTML. Checked distinct town form entries, county medically fragile registry/CodeRED/public-shelter links and local-order FAQ. No visible article revision dates. Linked forms, registration systems and shelter lists were not reviewed. No eligibility, application, address, opening, ride, road or receiving-care arrangement was verified; retained hazard background was not reverified." },
    name: "Morehead City",
    stateCode: "NC",
    stateName: "North Carolina",
    region: "Crystal Coast and Carteret County",
    risks: ["sound-side flooding", "barrier-island access", "coastal surge", "marine hazards"],
    nearbyCounties: ["Carteret", "Craven", "Pamlico", "Onslow"],
    planningNote:
      "Morehead City residents should watch Crystal Coast water levels, sound-side flooding, barrier-island access, marine conditions, and NWS Newport/Morehead City alerts together.",
    overview:
      "Morehead City hurricane risk is shaped by Bogue Sound, nearby barrier islands, marina and port exposure, coastal surge, river and sound-side flooding, and road access across Carteret County. Tropical systems affecting eastern North Carolina can bring water impacts before and after closest approach, so residents should combine local emergency resources with NWS Newport/Morehead City alerts.",
    localHazards: [
      {
        heading: "Use the Address Before the Crystal Coast Label",
        body:
          "Morehead City, Atlantic Beach and other Crystal Coast communities share regional hazards but do not share every local instruction. Record the household's actual street address and jurisdiction, then use Carteret County's Know Your Zone entry and the applicable official announcement. NC Emergency Management lists Carteret among participating counties and explains that local officials issue orders. A nearby beach's zone result cannot substitute for the home or destination. Keep current NWS Newport/Morehead City water and wind information alongside this location record rather than treating distance from the forecast center as a flood assessment."
      },
      {
        heading: "Ask Which Assistance Process Fits the Need",
        body:
          "The town's Fire/EMS resource page links a Companion Shelter Pre-Registration form and a separate Special Needs Registry form. Carteret County's Emergency Services page has a Medically Fragile Registry entry. These labels identify different processes to ask about; they do not establish equivalent eligibility, acceptance or transport. Contact the responsible program to confirm which current process fits the person's needs before sending private information. Record the reply, application status, required care, transport and receiving arrangements separately. We reviewed the entry pages, not the linked forms, and therefore do not assign eligibility from their names."
      },
      {
        heading: "Connect the County Announcement to an Actual Journey",
        body:
          "Carteret Emergency Services provides separate CodeRED emergency-alert, public-shelter and evacuation-lookup entries. Use the alert channel to obtain instructions and the opening announcement to identify a receiving place, then check the road or bridge legs actually needed. A public-shelter link alone leaves opening time, acceptance and transport unresolved. If a family member is on a barrier island, record that journey separately from a Morehead City trip. Boat and dock preparations also need their own early arrangements; completing a household departure checklist does not confirm marina access or that a vessel can be moved safely."
      },
      {
        heading: "Exercise: A Form Download Is Only the Starting Point",
        body: "Fictional example: a caregiver downloads the town's Companion Shelter form and finds the county's medically fragile signup and public-shelter links. Has a medical receiving place been booked? Answer: no. The link names do not establish eligibility, completed registration, acceptance, care capability or a ride. Ask the responsible program which process applies, then record its actual response and the event's receiving instructions. A CodeRED subscription is a communication arrangement, not a care placement. This exercise uses the real entry-page labels but makes no claim about the unreviewed forms' contents or any currently operating shelter."
      }
    ],
    evacuationFocus: [
      "Check Morehead City and Carteret County emergency resources before a watch becomes urgent.",
      "Plan around bridges, barrier-island routes, low roads, boats, pets, and medicine.",
      "Move vehicles and marine equipment away from flood-prone waterfront areas when advised.",
      "Prepare for outages, road closures, delayed reentry, and changing sound-side water levels."
    ],
    localSearches: [
      "Morehead City hurricane tracker",
      "Carteret County hurricane alerts",
      "Morehead City storm surge",
      "Crystal Coast hurricane evacuation",
      "NWS Newport Morehead City hurricane"
    ],
    faqs: [
      {
        question: "Why does sound-side flooding matter in Morehead City?",
        answer:
          "Wind direction can push water into sounds, canals, marinas, and low roads, so water impacts may differ from the ocean-side surf forecast."
      },
      {
        question: "Are the town's companion shelter and county medical registry interchangeable?",
        answer: "Their entry pages identify separate processes. Ask the responsible program which applies and confirm eligibility, acceptance, transport and care; the linked forms were not reviewed for this guide."
      },
      {
        question: "Does Carteret CodeRED registration book a shelter space?",
        answer: "CodeRED is an emergency-alert entry. Check the event's shelter opening, acceptance and travel arrangements separately; an alert subscription does not establish a receiving placement."
      },
      {
        question: "Do Morehead City residents need to watch barrier-island access?",
        answer:
          "Yes. Nearby beaches and islands depend on bridges and low roads that can be affected by overwash, flooding, evacuation orders, and reentry controls."
      },
      {
        question: "Which weather office covers Morehead City hurricane alerts?",
        answer:
          "Morehead City is covered by NWS Newport/Morehead City, which issues local tropical, coastal flood, wind, and marine hazard information."
      }
    ],
    officialResources: [
      {
        name: "Morehead City Emergency Resources",
        description: "Official Morehead City emergency resource information for residents, visitors, businesses, and storm planning.",
        url: "https://www.moreheadcitync.gov/275/Resources"
      },
      { name: "Carteret County Emergency Services", description: "County emergency management, CodeRED, medically fragile registry and public-shelter entries.", url: "https://www.carteretcountync.gov/138/Emergency-Services" },
      { name: "NC Know Your Zone", description: "Participating coastal counties, address lookup and local evacuation-order FAQ.", url: "https://www.ncdps.gov/our-organization/emergency-management/emergency-preparedness/know-your-zone" },
      {
        name: "NWS Newport/Morehead City",
        description: "Official National Weather Service alerts and forecasts for Morehead City and eastern North Carolina.",
        url: "https://www.weather.gov/mhx/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 34.7229,
    lon: -76.726
  },
  {
    slug: "naples",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read Collier's current Emergency Management, Special Needs and Hazard & Resources Lookup HTML. Checked annual registration, individual placement, care boundaries and distinct map entries. No visible article revision dates. Old emergency URL returned 404. Linked files and maps were not reviewed. No address, order, application, ride, opening or placement was checked; retained hazard background was not reverified." },
    name: "Naples",
    stateCode: "FL",
    stateName: "Florida",
    region: "Southwest Florida Gulf Coast",
    risks: ["Gulf storm surge", "canal and bay flooding", "evacuation route congestion", "extended power outages"],
    nearbyCounties: ["Collier", "Lee", "Hendry", "Monroe"],
    planningNote:
      "Naples households should use official Collier County evacuation zones, NWS Miami alerts, and NHC advisories to compare Gulf surge, canal flooding, road timing, and household needs.",
    overview:
      "Naples hurricane risk is shaped by the shallow Gulf shelf, low coastal neighborhoods, bays, canals, and north-south routes across Collier County. This local tracker page points residents toward official evacuation information, current weather alerts, live storm context, radar, outage planning, and household decision tools without replacing local emergency instructions.",
    localHazards: [
      {
        heading: "Choose the Resource That Answers the Address Question",
        body:
          "Collier's current emergency hub provides a Determine my Evacuation Zone entry, while Hazard & Resources Lookup separately lists storm-surge information, flood maps and historical hurricane tracks. Identify the product before interpreting its colors or lines. A past storm's path answers a historical question; it does not identify today's evacuation instruction for a Naples address. Record the address, the actual lookup result and the applicable local announcement together. This guide reviewed the resource descriptions, not the embedded map results, so use the county's live tools for the property itself."
      },
      {
        heading: "Update the Registry Annually and Confirm Placement Separately",
        body:
          "Collier says Special Needs registration must be completed annually and is reviewed by medical professionals. Registration does not guarantee placement: the county considers individual needs, current conditions and available resources, and may direct a person to a general shelter, special-needs shelter or medical facility. A disability alone does not determine the receiving option. Keep the registration year, contact information, review outcome and event instructions distinct. Residents of nursing homes and assisted living facilities follow their facility's emergency arrangements rather than treating the household registry as a replacement."
      },
      {
        heading: "Match the Receiving Care to the Person, Not the Facility Label",
        body:
          "Collier describes a special-needs shelter as a backup option with basic support, not hospital or complex medical care. It encourages caregivers to accompany people who need their help and tells residents to bring essential equipment and supplies. Ask the clinical team and receiving program about the actual treatment, equipment power, medication and handoff needs. Confirm travel and receiving instructions for the particular event. A named school in standing guidance is not proof that the site is open or suitable today; the county says the location can change."
      },
      {
        heading: "Exercise: Last Year's Registration and a Historic Track",
        body: "Fictional example: a Naples household has last year's registry receipt and a map of a previous hurricane's path. Can it use those to select today's evacuation destination? Answer: no. Collier requires annual registration, and a historical track is not a current zone result, order or care placement. Update the appropriate record, check the address using the intended county resource and follow the actual receiving instructions. Confirm the ride and required care separately. The exercise is about the documents' purposes and does not assign eligibility, a zone or current storm conditions."
      }
    ],
    evacuationFocus: [
      "Check Collier County evacuation zones and emergency updates for your exact address.",
      "Compare NWS Miami alerts with the latest National Hurricane Center advisory context.",
      "Use local roads, bridges, pets, medicine, and mobility needs to decide how much time your household needs.",
      "Prepare outage, cooling, document, communication, and generator safety plans before peak impacts."
    ],
    localSearches: [
      "Naples hurricane tracker",
      "Naples storm surge map",
      "Collier County evacuation zones",
      "Naples Florida hurricane alerts",
      "NWS Miami Naples hurricane"
    ],
    faqs: [
      {
        question: "Is this Naples hurricane tracker an official evacuation source?",
        answer:
          "No. This page organizes Naples hurricane context and links to tools, but official evacuation zones, shelters, road closures, and local orders come from Collier County, NWS Miami, and other public agencies."
      },
      {
        question: "Why is storm surge important for Naples?",
        answer:
          "Naples sits along a low Gulf coast with bays, canals, and nearby islands, so surge can affect roads, homes, marinas, and access points even when the strongest wind is not centered over the city."
      },
      {
        question: "Which weather office covers Naples hurricane alerts?",
        answer:
          "Naples is covered by NWS Miami-South Florida for local weather alerts, while the National Hurricane Center provides official tropical cyclone advisories and forecast cones."
      },
      {
        question: "Does Collier Special Needs registration need updating each year?",
        answer: "The current county page says registration must be completed annually. It also says registration does not guarantee placement; follow the program's review and event instructions."
      },
      {
        question: "Does a disability automatically require a Collier Special Needs Shelter?",
        answer: "No. The county says receiving options depend on individual needs and available resources. Some people can use general shelters or other safe arrangements; complex care may require a medical facility. Confirm the plan with the responsible program and care team."
      }
    ],
    officialResources: [
      {
        name: "Collier County Emergency Management",
        description: "Official Collier County hurricane preparedness, evacuation, shelter, alert, and recovery information for Naples residents.",
        url: "https://www.collier.gov/Public-Safety/Emergency-Management"
      },
      { name: "Collier Special Needs Program", description: "Annual registration, review and receiving-care limits.", url: "https://www.collier.gov/Public-Safety/Emergency-Management/Special-Needs" },
      { name: "Collier Hazard & Resources Lookup", description: "Separate surge, flood and historical-track resource entries; check each product's purpose.", url: "https://www.collier.gov/Public-Safety/Emergency-Management/Hazard-Resources-Lookup" },
      {
        name: "NWS Miami-South Florida",
        description: "Official National Weather Service alerts and forecasts for Naples, Collier County, and South Florida.",
        url: "https://www.weather.gov/mfl/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 26.142,
    lon: -81.7948
  },
  {
    slug: "sarasota",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read the City of Sarasota Hurricane Preparedness HTML for Alert Sarasota County's city selection, center pet scope and Medical Needs entry. City evacuation-level link resolved to a Zone Lookup app shell; no address result reviewed. County emergency entry returned HTTP 403. No visible article revision date. No alert delivery, order, ride, shelter opening, pet acceptance or eligibility was checked; retained hazard background was not reverified." },
    name: "Sarasota",
    stateCode: "FL",
    stateName: "Florida",
    region: "Sarasota Bay and Florida Gulf Coast",
    risks: ["bay and barrier-island surge", "bridge access", "freshwater flooding", "outage recovery"],
    nearbyCounties: ["Sarasota", "Manatee", "Charlotte", "DeSoto"],
    planningNote:
      "Sarasota residents should use official Sarasota County evacuation levels, NWS Tampa Bay alerts, and NHC advisories to understand bayfront, barrier-island, rain, and outage risk.",
    overview:
      "Sarasota Bay, Lido Key, nearby barrier islands and inland drainage create different travel and water hazards across the area. Start with the actual address's evacuation level, then connect the current instruction with a receiving place, transport and any care needs. City notifications and county planning resources have different roles in completing that record.",
    localHazards: [
      {
        heading: "Select City Updates Within the County Alert System",
        body:
          "The City of Sarasota directs residents to Alert Sarasota County and asks them to select the city for updates specific to its area. Review the location and notification preferences for the actual home or lodging rather than assuming a county account includes every municipal update. Keep phone, text or email contacts current and retain another weather-warning channel. A Sarasota mailing address does not by itself resolve municipal boundaries or an evacuation level; check the full address in the relevant lookup and read the actual local instruction."
      },
      {
        heading: "Read Pet Acceptance at the Level of the Animal",
        body:
          "The city's hurricane page describes county evacuation centers as accepting domestic dogs and cats and asks owners to bring a crate and food. Do not stretch that statement into a promise for every species or a claim that all centers are currently open. Confirm the announced receiving location, the animal's acceptance, needed supplies and transport together. Service-animal access is a separate question from ordinary household-pet policy. For a barrier-island trip, add the actual bridge or road leg to this receiving record rather than choosing a center only by straight-line distance."
      },
      {
        heading: "Use the Medical Needs Entry Before Relying on a Center",
        body:
          "Sarasota's city page directs people with qualifying needs to apply in advance for the county Medical Needs Program, which identifies transport and sheltering needs. The page's link is a starting point for the responsible program, not an individual eligibility decision. Ask about current application status, required care, equipment, accompanying help, transport and the receiving instructions. Keep a household alternative with the care team where needed. Our county entry was blocked during this check, so this guide does not supply unverified application criteria or promise a vehicle, powered space or treatment."
      },
      {
        heading: "Exercise: A County Account and an Unconfirmed Pet",
        body: "Fictional example: a city resident has a county alert account, has not checked its city selection, and assumes a 'pet-friendly' center will receive a parrot. What remains unresolved? Answer: the city's notification preference, the receiving center's activation and the specific animal arrangement. The city page's stated ordinary-pet scope is dogs and cats. Confirm the parrot's appropriate receiving option separately, along with the household's transport and current evacuation instruction. No alert delivery, center or species acceptance was tested here."
      }
    ],
    evacuationFocus: [
      "Check Sarasota County evacuation levels and emergency updates for your address.",
      "Compare NWS Tampa Bay alerts with the latest National Hurricane Center advisory.",
      "Use bridge access, pets, medicine, mobility, and shelter needs to estimate household timing.",
      "Keep outage, communication, document, and family contact plans ready before conditions worsen."
    ],
    localSearches: [
      "Sarasota hurricane tracker",
      "Sarasota County evacuation zones",
      "Sarasota storm surge",
      "Siesta Key hurricane evacuation",
      "NWS Tampa Sarasota alerts"
    ],
    faqs: [
      {
        question: "Is this Sarasota hurricane tracker an official alert source?",
        answer:
          "No. HurricaneHub helps organize Sarasota hurricane context and related tools, but official evacuation levels, shelters, road closures, and emergency instructions come from Sarasota County and weather.gov."
      },
      {
        question: "Do Sarasota barrier islands need different hurricane planning?",
        answer:
          "Barrier islands and bayfront areas can face surge, bridge constraints, and local evacuation guidance earlier than inland neighborhoods, so residents should check official county evacuation levels."
      },
      {
        question: "Which weather office covers Sarasota hurricane alerts?",
        answer:
          "Sarasota is covered by NWS Tampa Bay for local alerts and forecasts, while the National Hurricane Center issues official tropical cyclone advisories."
      },
      {
        question: "Should city residents check a preference within Alert Sarasota County?",
        answer: "The city asks subscribers to select the City of Sarasota for city-specific updates. Review the actual registration's locations and contact preferences; delivery was not tested for this guide."
      },
      {
        question: "Does Sarasota's pet-friendly description cover all household species?",
        answer: "The city hurricane page specifies domestic dogs and cats for county evacuation centers. Confirm the event's opening and the actual animal arrangement; do not infer acceptance for another species from that label."
      }
    ],
    officialResources: [
      {
        name: "Sarasota County Emergency Services",
        description: "Official Sarasota County emergency preparedness, evacuation, shelter, alert, and recovery information.",
        url: "https://www.scgov.net/government/emergency-services"
      },
      { name: "City of Sarasota Hurricane Preparedness", description: "Alert location selection, domestic-pet scope and the Medical Needs Program entry.", url: "https://www.sarasotafl.gov/Department-Pages/City-Manager/Communications/Hurricane-Preparedness" },
      {
        name: "NWS Tampa Bay",
        description: "Official National Weather Service alerts and forecasts for Sarasota and the west-central Florida coast.",
        url: "https://www.weather.gov/tbw/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 27.3364,
    lon: -82.5307
  },
  {
    slug: "port-charlotte",
    dateModified: "2026-11-11",
    sourceCheck: { date: "2026-11-11", scope: "Read Charlotte Emergency Management, Know Your Zone, Special Needs Program and Shelter Listing HTML. Checked A-E zones, registration no-guarantee wording, care review and dated 2024 shelter statuses. No visible article revision dates except listed shelter status times. Old public-safety URL returned 404. No address, order, application, ride, shelter opening or care arrangement was verified; retained hazard background was not reverified." },
    name: "Port Charlotte",
    stateCode: "FL",
    stateName: "Florida",
    region: "Charlotte Harbor and Southwest Florida",
    risks: ["Charlotte Harbor surge", "river and canal flooding", "mobile home vulnerability", "power outages"],
    nearbyCounties: ["Charlotte", "Sarasota", "DeSoto", "Lee"],
    planningNote:
      "Port Charlotte residents should use official Charlotte County evacuation zones, NWS Tampa Bay alerts, and NHC advisories to compare harbor, river, housing, and outage risk.",
    overview:
      "Port Charlotte hurricane risk comes from Charlotte Harbor, the Peace River, canals, low roads, and neighborhoods that may face surge, rain flooding, wind damage, or long outages. Start with Charlotte County's evacuation resources for your address, check current local warnings, and confirm transport and a receiving destination before they are needed.",
    localHazards: [
      {
        heading: "Read the Zone Letter With Its Legend",
        body:
          "Charlotte County's Know Your Zone page lists five zones: A red, B orange, C yellow, D green and E purple. It says zone assignment uses more than a home's elevation, including NHC data and evacuation routes, and warns against making the decision from storm category alone. Look up the full address and record the letter as well as the map source; a remembered color or waterfront distance is insufficient. Then read the actual emergency instruction. The zone legend describes planning geography, not a statement that a particular zone has been ordered to leave today."
      },
      {
        heading: "Check the Timestamp Before Using a Shelter Status",
        body:
          "The county Shelter Listing page directs readers to current news releases and shows individual status updates dated October or November 2024. Those timestamps are part of the evidence: neither an old 'Closed' label nor a remembered facility list establishes today's situation. The page also says opening depends on the approaching storm and that local shelters may be unable to open. Confirm a current receiving place and an alternative destination outside the affected area before relying on a listed school. Check the actual journey and acceptance rather than assuming the nearest named site will operate."
      },
      {
        heading: "Separate Planning Registration From Confirmed Support",
        body:
          "Charlotte's Special Needs page explicitly says registration is for planning and does not guarantee shelter space, transport or medical treatment. Applications are reviewed by the county health department; the receiving option depends on the person's needs. The program describes special-needs shelters as different from hospitals or skilled nursing facilities and requires an accompanying caregiver. Confirm the actual care, equipment, supplies, transport and receiving instructions with the program and clinical team. Ordinary pets and service animals also have different arrangements; ask how the specific animal will travel and be received rather than assuming it stays in the same room."
      },
      {
        heading: "Exercise: A 2024 Status and a New Application",
        body: "Fictional example: a Port Charlotte resident has a current registry application receipt but only a shelter screenshot marked October 25, 2024. Has the receiving plan been completed? Answer: no. The status is old, and registration does not guarantee the needed services. Obtain the event's opening and receiving instructions, confirm the suitable ride and caregiver, and check care requirements with the responsible provider. Record the address's zone and current instruction separately. No application, facility opening or current travel condition was verified by this exercise."
      }
    ],
    evacuationFocus: [
      "Check Charlotte County evacuation zones and shelter information for your address.",
      "Compare NWS Tampa Bay alerts with National Hurricane Center storm context.",
      "Plan around canals, bridges, low roads, housing type, pets, medicine, and mobility needs.",
      "Prepare charging, cooling, documents, food safety, and safe generator placement before outages."
    ],
    localSearches: [
      "Port Charlotte hurricane tracker",
      "Charlotte County evacuation zones",
      "Port Charlotte storm surge",
      "Peace River flooding hurricane",
      "NWS Tampa Port Charlotte alerts"
    ],
    faqs: [
      {
        question: "Is this Port Charlotte hurricane tracker official?",
        answer:
          "No. This page helps organize Port Charlotte hurricane context, but official evacuation zones, shelter information, road closures, and emergency orders come from Charlotte County and weather.gov."
      },
      {
        question: "Does Port Charlotte need to worry about surge if it is not on the beach?",
        answer:
          "Yes. Charlotte Harbor, canals, and river-connected areas can bring water impacts inland from open beaches, especially when storm track and wind direction push water into the harbor."
      },
      {
        question: "Which weather office covers Port Charlotte hurricane alerts?",
        answer:
          "Port Charlotte is generally covered by NWS Tampa Bay for local weather alerts, while the National Hurricane Center provides official tropical cyclone advisories."
      },
      {
        question: "Do old status labels on Charlotte's shelter list establish current openings?",
        answer: "No. The reviewed list includes 2024 update times and directs readers to current news releases. Check the actual event's opening and receiving instructions instead of treating an old screenshot as current status."
      },
      {
        question: "Does Charlotte Special Needs registration guarantee transport or medical treatment?",
        answer: "The county explicitly says registration guarantees neither shelter space, transport nor medical treatment. Follow the health-department review and confirm care, caregiver, ride and receiving arrangements for the actual event."
      }
    ],
    officialResources: [
      {
        name: "Charlotte County Emergency Management",
        description: "Official Charlotte County evacuation zones, alerts, shelter, preparedness, and recovery information for Port Charlotte.",
        url: "https://www.charlottecountyfl.gov/departments/emergency-management/"
      },
      { name: "Charlotte Know Your Zone", description: "A-E zone legend and address-lookup entry; current orders are separate.", url: "https://www.charlottecountyfl.gov/departments/emergency-management/know-your-zone.stml" },
      { name: "Charlotte Special Needs Program", description: "Planning registration, review and care/transport limitations.", url: "https://www.charlottecountyfl.gov/departments/emergency-management/special-needs-program.stml" },
      { name: "Charlotte Shelter Listing", description: "Includes older status timestamps; follow its current-news direction to confirm openings.", url: "https://www.charlottecountyfl.gov/departments/emergency-management/shelter-listing.stml" },
      {
        name: "NWS Tampa Bay",
        description: "Official National Weather Service alerts and forecasts for Port Charlotte and the surrounding Southwest Florida area.",
        url: "https://www.weather.gov/tbw/"
      },
      {
        name: "National Hurricane Center",
        description: "Official NHC advisories, forecast cones, watches, warnings, and tropical cyclone updates.",
        url: "https://www.nhc.noaa.gov/"
      }
    ],
    lat: 26.9762,
    lon: -82.0906
  }

];

export function getCityBySlug(slug: string | undefined) {
  return hurricaneCities.find((city) => city.slug === slug);
}
