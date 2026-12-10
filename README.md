# Agriculture Tools (toolvanta-farmcalc.netlify.app)

Agriculture Tools is a free, browser-only field reference and calculator set for farmers, dairy and poultry owners in Pakistan: fertilizer bags per acre, seed rate, irrigation hours, feed per animal, broiler batch profit, theka rent and the crop calendar, in maunds and acres where that is how people count. It is written for the farmer with a phone at the edge of the field and for the agri student or extension worker checking a figure. This README is the build prompt: an AI agent handed only this file must be able to finish the site to a high standard.

## 1. Project at a glance

| Item | Detail |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://toolvanta-farmcalc.netlify.app |
| Category | E. Home, Building & Farm |
| Sister projects | buildcalc (Construction Calculator), homecalc (Home Interior and Moving), solarcalc (Energy and Solar) |
| Local dev port | 4204 (`npm run dev`, http://localhost:4204) |
| Tools ready | 0 of 20 (all coming soon; the site shows the coming-soon page until a tool is `ready: true`) |
| Audience 1: small and medium farmers | Growers with 5 to 50 acres of wheat, rice, cotton or sugarcane in Punjab and Sindh, often reading Urdu on a mid-range Android phone, who want bags per acre, seed per acre and irrigation hours without a sales pitch from a dealer. |
| Audience 2: dairy and livestock keepers | Families with 2 to 30 buffaloes and cows, goat keepers fattening animals for Eid, who need feed per day, milk profit, due dates and weight estimates. |
| Audience 3: poultry and fish farmers | Broiler shed owners running batches of a few thousand birds and pond owners stocking carp, who need batch profit and stocking numbers. |
| Audience 4: students, extension staff and agri dealers | People who know the agronomy and want a quick, sourced check they can show a farmer, plus a crop calendar to look things up. |
| One-line promise | The farm sums you do every season, per acre and per maund, with the source of every figure shown and nothing sent anywhere. |

## 2. Prompt for the AI agent

You are building Agriculture Tools at toolvanta-farmcalc.netlify.app: 20 calculators and references for crops, water, livestock, poultry, fish and farm money, built first for Pakistani farmers. None is finished. Your job is to build all 20, apply the identity in section 5, translate the site into 10 languages and make every page rank.

The users count in acres, kanals, maunds of 40 kg, 50 kg bags and bori. They know their field, their tube well and their animals far better than any calculator. What they want from you is arithmetic they can trust and a reference they can look up quickly: how many bags of urea and DAP for 12 acres of wheat at the recommended dose, how long to run a 1 cusec tube well for 3 inches of water, what a broiler batch earned after feed and chicks, when a buffalo served in March is due. Each tool must work in local units, show the recommendation's source, and never present a dose, rate or price as fact unless it came from an official source and has a date.

The standard to beat is the scattered state of farm information online: PDFs from research institutes that do not work on a phone, dealer posters that recommend their own product, social media posts with copied numbers, and western farm calculators in hectares and bushels. You will be neutral, sourced, mobile-first and in Urdu.

Hard constraints:

- Browser only: no server, no uploads, no database, no paid API. No live price or weather feeds at launch; users type what they see, and reference data is bundled as dated files.
- Next.js static export with `trailingSlash: true`; content rendered at build time, tools as client islands.
- English at the root plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh`, as in section 6.
- The "Field Almanac" identity in section 5: Alegreya and Alegreya Sans, olive `#65A30D` with soil brown, the `reference` layout.
- SEO from sections 7 and 8 and the quality bar in section 9.
- No invented crop figures. Fertilizer doses, seed rates, yields, sowing windows, feed allowances, gestation periods, stocking densities, support prices, loan markups and all prices are "to verify before launch" against the official source type named in each tool, stored with a date and shown with that date on the page.

Order of work:

1. Read `site.config.ts`; set `site.theme.accent` to `#65A30D`; build `app/theme.css`, the reference index and the season strip.
2. Write `lib/units.ts` (acre, kanal, marla, hectare, maund, kg, bori, cusec, litres) with tests, and the data files in `lib/data/` with `source` and `lastChecked` fields left empty until verified.
3. Ship tools in the build order at the end of section 3, each to the definition of done.
4. Add locales in the rollout order, then blog posts, legal pages, logo and the section 10 checklist.

## 3. Tools and features

| Tool | Route | Status | Priority |
|---|---|---|---|
| Crop fertilizer calculator | `/` | Coming soon | P1 (home page tool) |
| Wheat/rice yield estimator | `/wheat-rice-yield-estimator/` | Coming soon | P2 |
| Irrigation water calculator | `/irrigation-water-calculator/` | Coming soon | P1 |
| Tube well solar size calculator | `/tube-well-solar-size-calculator/` | Coming soon | P2 |
| Livestock feed calculator | `/livestock-feed-calculator/` | Coming soon | P1 |
| Milk yield and profit calculator | `/milk-yield-and-profit-calculator/` | Coming soon | P2 |
| Poultry farm profit calculator | `/poultry-farm-profit-calculator/` | Coming soon | P1 |
| Mandi rate tracker | `/mandi-rate-tracker/` | Coming soon | P3 |
| Land lease (theka) calculator | `/land-lease-theka-calculator/` | Coming soon | P2 |
| Pesticide mix calculator | `/pesticide-mix-calculator/` | Coming soon | P1 |
| Goat/sheep Qurbani weight estimator | `/goat-sheep-qurbani-weight-estimator/` | Coming soon | P1 (seasonal) |
| Tractor fuel cost calculator | `/tractor-fuel-cost-calculator/` | Coming soon | P3 |
| Kitchen garden planner | `/kitchen-garden-planner/` | Coming soon | P2 |
| Fish farm stocking calculator | `/fish-farm-stocking-calculator/` | Coming soon | P3 |
| Seed rate calculator | `/seed-rate-calculator/` | Coming soon | P1 |
| Animal pregnancy due date | `/animal-pregnancy-due-date/` | Coming soon | P1 |
| Agri weather planner | `/agri-weather-planner/` | Coming soon | P3 |
| Crop calendar for Pakistan | `/crop-calendar-for-pakistan/` | Coming soon | P1 |
| Farm loan installment calculator | `/farm-loan-installment-calculator/` | Coming soon | P2 |
| Greenhouse cost estimator | `/greenhouse-cost-estimator/` | Coming soon | P3 |

**Reference data, all to verify before launch.** Files in `lib/data/`, each entry with `source`, `url`, `lastChecked` and, where it applies, `province` and `zone`:

- `crops.ts`: recommended N, P and K per acre, seed rates, sowing and harvest windows, by crop, province and zone. Source type: provincial Agriculture Department (Extension) recommendations, Ayub Agricultural Research Institute, the Pakistan Agricultural Research Council (PARC) and Sindh agriculture research bodies.
- `fertilizers.ts`: nutrient grades and bag weights of urea, DAP, SOP, MOP, NP, CAN and others. Source type: product labels and the National Fertilizer Development Centre (NFDC) material.
- `livestock.ts`: feed allowances, dry matter intake, gestation lengths, carcass yield. Source type: provincial Livestock and Dairy Development departments and the University of Veterinary and Animal Sciences, Lahore, or equivalent veterinary references.
- `fish.ts`: stocking densities and species mix. Source type: provincial Fisheries Departments.
- `prices.ts`: placeholders only for fertilizer, diesel, chicks, feed and support prices, with source types (government notified support price, OGRA notified diesel price, dealer quotes). Every money tool asks the user to confirm today's price.

### Crop fertilizer calculator (`/`, Coming soon)

- **Default flow:** wheat, 10 acres, Punjab central zone, irrigated; the detail panel shows nutrients needed per acre, bags of urea and DAP (or other products) per acre and for the whole area, and a split by application stage.
- **Inputs and controls:** crop (wheat, rice, cotton, maize, sugarcane, potato and others in the data file); province and zone; area (acre, kanal, hectare); soil test values for N, P, K if available (optional); recommended N, P2O5, K2O per acre (pre-filled from the data file, editable); available products (tick urea, DAP, SOP, MOP, NP and others) with grades; bag size (default 50 kg); price per bag (optional).
- **Outputs:** nutrients per acre and in total; product bags per acre and total, rounded to half bags with kg shown; split schedule (at sowing, first irrigation, later) as given by the source; cost per acre and total; a nutrient balance bar showing applied versus target; copy, print, share link.
- **Advanced options:** use farmyard manure credit (user-entered nutrient content); compare two product combinations by cost per kg of nutrient.
- **Validation and edge cases:** a product mix that cannot reach the target (for example no potash product ticked) shows which nutrient is missing; area zero gives an empty state; negative soil values refused; doses far above the source recommendation flagged rather than blocked.
- **Presets and examples:** 12 acres of wheat in Faisalabad, 5 acres of basmati rice in Sheikhupura, 25 acres of cotton in Bahawalpur, 3 acres of potato in Okara.
- **Formula or method:** product kg = nutrient needed / nutrient fraction; with DAP first for phosphorus, subtract the N it supplies, then urea for the remaining N; potash from SOP or MOP. Recommendations from provincial Agriculture Department guidance, to verify before launch with dates.
- **Privacy note:** inputs stay in the browser and are saved as `farmcalc:fertilizer:inputs`.

### Wheat/rice yield estimator (`/wheat-rice-yield-estimator/`, Coming soon)

- **Default flow:** wheat, with 3 sample counts of heads per square metre and grains per head; the panel shows estimated yield in maunds per acre and kg per hectare, plus total for the field.
- **Inputs and controls:** crop (wheat, rice); method (crop-cut sample by weight, or count method); for the count method: heads or panicles per m2 (several samples), grains per head, thousand-grain weight in g (default from the data file, editable); for the crop-cut method: sample area in m2 and threshed grain weight in kg; moisture at weighing and target moisture (%); field area; price per maund (optional).
- **Outputs:** yield per acre (maund of 40 kg and kg), per hectare, field total, value; sample spread (lowest, average, highest); copy, print, share.
- **Advanced options:** harvest loss percentage; compare with last year's yield.
- **Validation and edge cases:** samples of zero refused; grains per head beyond plausible ranges flagged; moisture over 30% flagged; at least 3 samples recommended with a note on why.
- **Presets and examples:** good wheat crop in central Punjab, a late-sown field, basmati in the rice belt.
- **Formula or method:** count method yield (kg/ha) = heads per m2 x grains per head x TGW (g) / 100; moisture correction = weight x (100 minus moisture) / (100 minus target moisture); 1 acre = 4,046.86 m2. Standard agronomy method, cite an extension or FAO reference.
- **Privacy note:** saved as `farmcalc:yield:samples`.

### Irrigation water calculator (`/irrigation-water-calculator/`, Coming soon)

- **Default flow:** 1 acre to receive 3 inches of water from a tube well of 1 cusec; the panel shows hours needed, water volume and running cost.
- **Inputs and controls:** area (acre, kanal); water depth (inches or mm) or crop and growth stage (pre-filled requirement from the data file, editable); source (tube well, canal turn (warabandi), both); flow (cusec, litres per second, or "measure by filling a drum" helper); field efficiency (%, default to verify); fuel or electricity cost per hour.
- **Outputs:** volume in acre-inches, cubic metres and litres; hours and minutes; hours for the whole farm; cost per irrigation and per season; warabandi turn check (is your canal turn long enough); copy, print, share.
- **Advanced options:** seasonal schedule (number of irrigations per crop from the data file); laser-levelled versus not (efficiency change); drip or sprinkler.
- **Validation and edge cases:** flow zero refused; depths over 6 inches per irrigation flagged; drum-measure helper rejects fill times under 2 seconds as inaccurate.
- **Presets and examples:** wheat first irrigation, rice nursery, sugarcane summer irrigation.
- **Formula or method:** 1 acre-inch = 3,630 cubic feet; 1 cusec for 1 hour = 3,600 cubic feet, so hours = acre-inches x 3,630 / (cusecs x 3,600) / efficiency. Crop water needs from FAO-56 style crop coefficients or provincial irrigation guidance, to verify.
- **Privacy note:** saved as `farmcalc:irrigation:inputs`.

### Tube well solar size calculator (`/tube-well-solar-size-calculator/`, Coming soon)

- **Default flow:** a 20 hp diesel tube well with 60 ft water level; the panel shows required pump kW, solar array kW, panel count, VFD (solar pump inverter) size and diesel saved per year.
- **Inputs and controls:** current pump power (hp or kW) or required flow and total head; water table depth and drawdown (ft); daily pumping hours wanted; city (sun hours from solarcalc's dataset); panel wattage; array oversizing factor (to verify with installers); current diesel or electricity use per hour and price.
- **Outputs:** pump kW, array kW, panel count, land or roof area, VFD size, daily water delivered by month, diesel litres and money saved per year, simple payback if a system price is entered; copy, print, share.
- **Advanced options:** hybrid with grid; tracking mount; compare 3 system price quotes.
- **Validation and edge cases:** head beyond pump curves offered flags a submersible; array area larger than the stated land flagged; zero hours refused.
- **Presets and examples:** 15 hp and 25 hp tube wells in Punjab, a small 3 hp kitchen garden pump.
- **Formula or method:** pump kW = density x g x flow x head / pump efficiency; array kW = pump kW x oversizing factor; water per day from sun hours. Links to solarcalc's Solar panel count calculator for panel detail.
- **Privacy note:** saved as `farmcalc:tubewell:inputs`.

### Livestock feed calculator (`/livestock-feed-calculator/`, Coming soon)

- **Default flow:** one buffalo of 500 kg giving 10 litres a day; the panel shows dry matter needed, green fodder kg, wanda (concentrate) kg and straw kg per day, and daily and monthly cost.
- **Inputs and controls:** species (buffalo, cow, goat, sheep, calf); body weight (kg, with a link to estimate from measurements); milk yield (litres/day) and fat %; stage (dry, lactating, pregnant); available feeds (berseem, maize fodder, sorghum, wheat straw (toori), silage, wanda, cotton seed cake (khal)) with dry matter % and price (from the data file, editable); number of animals.
- **Outputs:** dry matter intake, kg of each feed per animal per day, herd totals per day and month, cost; a ration table; copy, print, share.
- **Advanced options:** least-cost ration from the feeds ticked, meeting dry matter, protein and energy targets; seasonal fodder gap planner.
- **Validation and edge cases:** body weights far outside species ranges flagged; rations that miss the protein target show by how much; zero animals refused.
- **Presets and examples:** a Nili-Ravi buffalo, a Sahiwal cow, a Beetal goat being fattened for Eid.
- **Formula or method:** dry matter intake as a percentage of body weight plus an allowance per litre of milk, from livestock department or NRC-style feeding standards, to verify before launch; feed fresh weight = dry matter share / feed DM fraction.
- **Privacy note:** saved as `farmcalc:feed:inputs`.

### Milk yield and profit calculator (`/milk-yield-and-profit-calculator/`, Coming soon)

- **Default flow:** 10 buffaloes averaging 8 litres a day, 300 days in milk; the panel shows monthly milk, income, feed and other costs, and profit per animal and per litre.
- **Inputs and controls:** animals in milk and dry; litres per day per animal; lactation length (days); milk price per litre or per maund (40 kg) of milk; feed cost per animal per day (or import from the Livestock feed calculator); labour, vet and medicine, electricity, rent; calf sales; dung sales; animal purchase price and expected life for depreciation.
- **Outputs:** monthly and yearly milk, income, costs by line, profit, profit per animal, cost to produce a litre, break-even milk price; a cost bar chart; copy, CSV, print, share.
- **Advanced options:** fat-based pricing; mortality allowance; loan repayments from the Farm loan installment calculator.
- **Validation and edge cases:** more animals in milk than owned refused; zero price shows cost only; very high yields (over 40 litres per buffalo per day) flagged.
- **Presets and examples:** a 5-buffalo household dairy, a 30-cow shed near Lahore, a milk collection centre seller.
- **Formula or method:** income = litres x price + sales; profit = income minus costs; cost per litre = costs / litres. Prices user-entered.
- **Privacy note:** saved as `farmcalc:dairy:inputs`.

### Poultry farm profit calculator (`/poultry-farm-profit-calculator/`, Coming soon)

- **Default flow:** a broiler batch of 5,000 chicks, 35 days, 4% mortality; the panel shows birds sold, total live weight, feed used, costs, income and profit per batch and per bird.
- **Inputs and controls:** chicks placed; chick price; mortality %; days to sale; average live weight at sale (kg); feed conversion ratio (FCR) or total feed bags; feed price per bag; vaccines and medicine; litter, gas or coal for brooding, electricity, labour, shed rent; sale price per kg live weight.
- **Outputs:** birds sold, live weight, feed kg and bags, FCR, cost per kg produced, income, profit per batch and per bird, European Production Efficiency Factor (EPEF); cost chart; batch history table; copy, CSV, print, share.
- **Advanced options:** layer flock mode (eggs per day, egg price, feed per bird); multiple batches per year.
- **Validation and edge cases:** mortality over 100% refused; FCR under 1 flagged as a likely typo; zero sale price shows cost per kg only.
- **Presets and examples:** a winter batch in an open shed, a summer batch in an environment-controlled shed.
- **Formula or method:** feed = live weight sold x FCR (or entered); profit = income minus costs; EPEF = (liveability % x live weight kg) / (age days x FCR) x 100, a standard industry index.
- **Privacy note:** batch history saved as `farmcalc:poultry:batches` with delete per batch.

### Mandi rate tracker (`/mandi-rate-tracker/`, Coming soon)

- **Default flow:** an empty personal price log with one example row (wheat, Okara, per 40 kg); the user adds prices they see and gets a chart per crop and city with per-kg conversions.
- **Inputs and controls:** date; crop; city or mandi; unit (per 40 kg maund, per 100 kg, per kg); price; quality note; optional government support price for that crop and season (user-entered, with a link to the official notification).
- **Outputs:** price chart over time, latest price by city, per-kg and per-maund conversion, difference from support price, best city for a given date; CSV export and import; print.
- **Advanced options:** transport cost per maund to compare selling in a farther mandi; reminders as an ICS file.
- **Validation and edge cases:** prices of zero refused; duplicate entries for the same crop, mandi and date merged with a prompt; units mixed in one chart converted to per 40 kg.
- **Presets and examples:** wheat after harvest in Punjab mandis, cotton phutti in south Punjab, onions in Swat.
- **Formula or method:** unit conversion only; no prices are fetched. A link list points to official sources such as the Punjab Agriculture Marketing Information Service; a bundled snapshot is added only if the source's terms allow it, decided before launch.
- **Privacy note:** the log is the user's own and is saved as `farmcalc:mandi:log`; export lets them keep a copy.

### Land lease (theka) calculator (`/land-lease-theka-calculator/`, Coming soon)

- **Default flow:** 12 acres on theka for one year at a rent per acre; the panel shows rent total, rent per season (Rabi and Kharif) and a comparison with the expected profit from farming the land yourself.
- **Inputs and controls:** area (acre, kanal); rent per acre per year (or per season); lease length (years); yearly increase (%); payment schedule (in advance, per season, after harvest); for comparison: crops planned per season, expected yield (maund per acre) and price, input costs per acre (or import from other tools).
- **Outputs:** total rent by year and season, payment dates, owner's income, tenant's expected margin, break-even yield; a two-column comparison (lease out versus self-cultivate); copy, print, share.
- **Advanced options:** batai (share-cropping) mode with crop shares and cost sharing; tube well and canal water charges.
- **Validation and edge cases:** zero rent allowed (family land) with a note; lease longer than 20 years flagged; yields of zero show the loss case.
- **Presets and examples:** a year's theka in central Punjab, a 3-year lease with yearly increase, batai of wheat and rice.
- **Formula or method:** rent schedule with compounding increase; margin = expected income minus costs minus rent. Rents and yields are user-entered; typical ranges are not given unless verified.
- **Privacy note:** saved as `farmcalc:theka:inputs`.

### Pesticide mix calculator (`/pesticide-mix-calculator/`, Coming soon)

- **Default flow:** label dose 250 ml per acre, spray volume 100 litres per acre, 16 litre knapsack; the panel shows ml per tank, tanks per acre and total product for the field.
- **Inputs and controls:** product form (liquid ml, powder g, granules kg); label dose per acre (from the product label only); spray volume per acre (litres, from the label or sprayer calibration); tank size (16 L knapsack, 20 L, 100 L, boom sprayer custom); area; product pack size and price.
- **Outputs:** product per tank, tanks per acre and total, packs to buy, cost per acre; a calibration helper (walk a measured strip, measure litres used, get spray volume per acre); copy, print.
- **Advanced options:** tank mix of two products (both doses scaled), adjuvant per tank.
- **Validation and edge cases:** the tool never suggests a dose; empty dose shows "Enter the dose from the label"; doses entered per hectare converted; partial last tank shown exactly; a safety box (gloves, mask, wind and re-entry period from the label) on every result.
- **Presets and examples:** knapsack spray on 2 acres of cotton, boom spray on 20 acres of wheat, a garden spray in 1 litre.
- **Formula or method:** product per tank = label dose per acre x tank litres / spray litres per acre; tanks per acre = spray litres per acre / tank litres.
- **Privacy note:** saved as `farmcalc:spray:inputs`.

### Goat/sheep Qurbani weight estimator (`/goat-sheep-qurbani-weight-estimator/`, Coming soon)

- **Default flow:** a goat with heart girth 30 in and body length 28 in; the panel shows estimated live weight in kg, estimated meat yield range and value at a price per kg, with a diagram of where to measure.
- **Inputs and controls:** species (goat, sheep, also cattle and buffalo as an extra mode); heart girth and body length (inches or cm); breed group (small, medium, large) if the source formula uses it; price per kg live weight or the seller's asking price.
- **Outputs:** live weight estimate with a range; meat yield range (dressing percentage from the data file); price per kg implied by the asking price; a measuring diagram; copy, share.
- **Advanced options:** compare up to 4 animals side by side at the mandi; save measurements.
- **Validation and edge cases:** girth and length outside realistic ranges for the species flagged; units mixed refused; the result always shows that tape estimates can differ from a scale.
- **Presets and examples:** a Beetal goat, a Kajli sheep, a Sahiwal bull for shared Qurbani.
- **Formula or method:** heart girth based live weight formula (for example the Schaeffer style girth squared times length divided by a constant), with the constant and any species correction taken from a published livestock department or university study and tested against its worked example; to verify before launch.
- **Privacy note:** saved as `farmcalc:qurbani:animals`.

### Tractor fuel cost calculator (`/tractor-fuel-cost-calculator/`, Coming soon)

- **Default flow:** ploughing 10 acres with a 75 hp tractor; the panel shows litres of diesel, fuel cost per acre and total, and compares owning with hiring.
- **Inputs and controls:** operation (ploughing, cultivator, rotavator, disc harrow, planking, sowing drill, threshing, haulage); tractor hp; method A: litres per acre for the operation (default from the data file, editable); method B: hours per acre and litres per hour; area; diesel price (user-entered); driver wage; hiring rate per acre for comparison.
- **Outputs:** litres per acre and total, fuel cost per acre and total, cost including driver and wear allowance, own versus hire difference; table of operations for a season; copy, CSV, print, share.
- **Advanced options:** repair and maintenance per hour; depreciation for an owned tractor; seasonal plan across all operations for a crop.
- **Validation and edge cases:** zero hp refused; litres per acre far above typical flagged; hire rate zero shows own cost only.
- **Presets and examples:** wheat seedbed preparation, rice puddling, sugarcane haulage.
- **Formula or method:** litres = area x litres per acre (or hours x litres per hour); cost = litres x price plus wages and allowances. Litres per operation from provincial agricultural engineering or farm machinery institute guidance, to verify.
- **Privacy note:** saved as `farmcalc:tractor:inputs`.

### Kitchen garden planner (`/kitchen-garden-planner/`, Coming soon)

- **Default flow:** a 10 x 20 ft garden in Lahore in October; the panel shows what to sow this month, a bed layout, plants per bed and seed needed.
- **Inputs and controls:** location zone (plains of Punjab, Sindh, Khyber Pakhtunkhwa plains, hills, Balochistan); month (default the current month); garden size (ft or m) or pots and terrace containers; vegetables chosen from a filterable list (tomato, chilli, spinach (palak), coriander, okra (bhindi), bottle gourd (lauki), radish, carrot, peas and others); family size.
- **Outputs:** sowing list for the month, a bed layout with spacing, seeds or seedlings needed, expected harvest window; a 12-month planner; print, share.
- **Advanced options:** succession sowing; container sizes for terraces; companion planting notes from the source.
- **Validation and edge cases:** a vegetable out of season is shown greyed with its right months; tiny gardens suggest containers; zero area refused.
- **Presets and examples:** rooftop pots in Karachi, a lawn corner in Islamabad, a winter vegetable bed in Multan.
- **Formula or method:** sowing months and spacing from the provincial Agriculture Department's kitchen gardening guidance (to verify); plants per bed = floor(bed length / row spacing) x floor(bed width / plant spacing).
- **Privacy note:** saved as `farmcalc:garden:plan`.

### Fish farm stocking calculator (`/fish-farm-stocking-calculator/`, Coming soon)

- **Default flow:** a 1 acre pond, 5 ft deep, carp polyculture; the panel shows fingerlings per species, feed per day by month and expected harvest weight.
- **Inputs and controls:** pond area (acre, kanal, m2) and depth; species mix (rohu, thaila (catla), mori (mrigal), grass carp, silver carp) with shares (default from the data file); stocking density per acre (from the Fisheries Department guidance, to verify); fingerling size and price; expected survival %; feed rate (% of body weight) and feed price; growing period (months); sale price per kg.
- **Outputs:** fingerlings per species, total fingerlings and cost, feed by month, expected harvest kg, income, profit; copy, CSV, print, share.
- **Advanced options:** fertilisation of the pond (organic and inorganic) per the source; aeration hours; two harvests.
- **Validation and edge cases:** shares not adding to 100% normalised with a note; depth under 3 ft flagged; very high densities flagged as needing aeration.
- **Presets and examples:** a 1 acre carp pond in Punjab, a 2 kanal pond on a mixed farm, a tilapia mode only if verified guidance exists.
- **Formula or method:** fingerlings = area x density x species share; harvest = fingerlings x survival x expected weight; feed from biomass x feed rate.
- **Privacy note:** saved as `farmcalc:fish:inputs`.

### Seed rate calculator (`/seed-rate-calculator/`, Coming soon)

- **Default flow:** wheat, drill sowing, 10 acres; the panel shows seed kg per acre, total kg and bags, adjusted for germination and grain size.
- **Inputs and controls:** crop; sowing method (drill, broadcast, bed planting, transplanting nursery for rice); sowing date (late sowing adjustment from the source); area; recommended seed rate (from the data file, editable) or target plant population per m2; thousand-grain weight (g); germination % (from the seed bag or a home test); field emergence allowance; seed bag size and price.
- **Outputs:** seed per acre and total, bags, cost; for rice, nursery area needed; a home germination test guide (100 seeds on a wet cloth); copy, print, share.
- **Advanced options:** seed treatment dose per kg from the label; maize and cotton by plants per acre and row spacing.
- **Validation and edge cases:** germination under 70% flagged with advice to change the seed lot; zero area refused; broadcast rates higher than drill shown with the reason.
- **Presets and examples:** wheat after rice, late-sown wheat, rice nursery for 5 acres, maize spring crop.
- **Formula or method:** seed kg per hectare = target plants per m2 x TGW (g) / (germination % x emergence %) x 10 / 100, converted to per acre; or the recommended rate adjusted by germination.
- **Privacy note:** saved as `farmcalc:seed:inputs`.

### Animal pregnancy due date (`/animal-pregnancy-due-date/`, Coming soon)

- **Default flow:** a buffalo served on today's date; the panel shows the expected calving date, a range, the dry-off date and check-up dates on a small timeline.
- **Inputs and controls:** species (cow, buffalo, goat, sheep, also mare and camel if verified data exists); breed group where the source differs; service or insemination date; animal name or tag (free text).
- **Outputs:** expected due date, range, pregnancy check date, dry-off date, preparation reminders; an ICS export; a herd list with upcoming dates sorted; print.
- **Advanced options:** repeat service if not conceived (21-day cycle reminders, from the source); a herd calendar view.
- **Validation and edge cases:** service dates in the future refused; dates more than a full gestation ago show "overdue, consult your vet"; leap years handled by date arithmetic, not day counts in months.
- **Presets and examples:** a Nili-Ravi buffalo, a Holstein cross cow, a Beetal goat.
- **Formula or method:** due date = service date + average gestation days for the species; range from the source's variation. Gestation figures to verify before launch from provincial Livestock Department or veterinary university references.
- **Privacy note:** herd list saved as `farmcalc:herd:records` with export and delete.

### Agri weather planner (`/agri-weather-planner/`, Coming soon)

- **Default flow:** the user enters the next 3 days' forecast from the Pakistan Meteorological Department (rain chance, wind speed, temperature, humidity); the panel marks each half-day as good, caution or avoid for spraying, irrigating and harvesting.
- **Inputs and controls:** forecast rows (date, period, rain probability %, expected rain mm, wind km/h, temperature C, humidity %); activities to plan (spray, irrigate, fertilise, harvest, sow); thresholds per activity (pre-filled from pesticide label guidance and extension advice, to verify, editable).
- **Outputs:** a 3 to 7 day grid with good, caution and avoid marked by icon and text (not colour alone), and the reason for each ("wind above the label limit"); a printable plan; copy.
- **Advanced options:** optional "Fill from a forecast service" button, only if the owner approves a free, keyless service whose terms allow this use; it runs in the browser and is off by default.
- **Validation and edge cases:** missing values leave that cell "unknown"; rain probability over 100 refused; wind in m/s converted.
- **Presets and examples:** spraying cotton in a hot week, irrigating wheat before expected rain, harvesting wheat in April.
- **Formula or method:** rule checks against thresholds; every threshold carries its source.
- **Privacy note:** forecasts typed by the user stay in the browser, saved as `farmcalc:weather:plan`; nothing is fetched unless the user presses the optional button.

### Crop calendar for Pakistan (`/crop-calendar-for-pakistan/`, Coming soon)

- **Default flow:** a searchable table of crops with sowing and harvest windows for the selected province; the current month column is highlighted and the detail panel opens on wheat.
- **Inputs and controls:** search box; filter chips for season (Rabi, Kharif, Zaid), type (cereal, pulse, oilseed, fibre, vegetable, fodder, fruit), province and zone; month picker.
- **Outputs:** a 12-month Gantt-style row per crop (sowing, growing, harvest), detail panel with recommended varieties only if listed by the source, seed rate and fertiliser links, source and date; print one crop or the whole season; share link with filters.
- **Advanced options:** "What can I sow this month" view; export a crop's dates as ICS.
- **Validation and edge cases:** crops with no data for a zone show "no verified data" instead of a guess; windows crossing the new year displayed correctly.
- **Presets and examples:** Rabi in central Punjab, Kharif in Sindh, vegetables in Khyber Pakhtunkhwa.
- **Formula or method:** reference data from provincial Agriculture Departments and research institutes, to verify before launch, with each crop row citing its source document and date.
- **Privacy note:** only filter choices are saved, as `farmcalc:calendar:filters`.

### Farm loan installment calculator (`/farm-loan-installment-calculator/`, Coming soon)

- **Default flow:** a crop loan of a set principal at a markup rate for 6 months with bullet repayment after harvest; the panel shows markup, total repayable and the repayment date.
- **Inputs and controls:** loan type (crop production, tractor or machinery, livestock, tube well or solar); principal; markup rate % per year (user-entered; scheme rates from ZTBL, commercial banks, the State Bank of Pakistan's agricultural credit schemes or provincial Kissan Card programmes are to verify before launch and shown only with a date); tenure (months); repayment pattern (bullet at harvest, half-yearly, monthly, equal instalment); grace period; processing fee.
- **Outputs:** instalment amount, schedule table with dates, total markup, total cost of credit, an annualised rate including fees; chart of principal versus markup; CSV, print, share.
- **Advanced options:** early repayment; compare two loan offers; link repayments to expected harvest income from the yield and mandi tools.
- **Validation and edge cases:** zero rate allowed (interest-free scheme) with a clear label; tenure zero refused; grace longer than tenure refused; markup computed on the declining balance or flat as the user chooses, with the difference explained.
- **Presets and examples:** a Rabi crop loan, a 5-year tractor loan, a solar tube well loan.
- **Formula or method:** equal instalment = P x r / (1 minus (1 + r) ^ -n) with r per period; bullet = P x (1 + rate x days / 365) for simple markup; schedules generated period by period.
- **Privacy note:** loan details stay in the browser, saved as `farmcalc:loan:inputs`.

### Greenhouse cost estimator (`/greenhouse-cost-estimator/`, Coming soon)

- **Default flow:** 1 acre of walk-in tunnels for off-season cucumber; the panel shows structure, plastic, drip, labour and input costs, expected yield and income, and payback in seasons.
- **Inputs and controls:** tunnel type (low tunnel, walk-in tunnel, high tunnel, net house); area (acre, kanal); structure cost per acre or per tunnel; plastic sheet (gauge, life in seasons, price); drip system; seeds or seedlings; fertiliser and sprays; labour; crop (cucumber, tomato, capsicum, chilli); expected yield per acre and price per kg (user-entered; any default to verify against Agriculture Department tunnel farming guidance).
- **Outputs:** setup cost, running cost per season, income, profit per season, payback seasons; a cost breakdown chart; CSV, print, share.
- **Advanced options:** subsidy amount if a government scheme applies (user-entered); loan link to the Farm loan installment calculator; second crop in the same season.
- **Validation and edge cases:** plastic life of 0 refused; yields far above typical flagged; zero price shows cost only.
- **Presets and examples:** low tunnels for chillies in Punjab, walk-in tunnels for cucumber near Lahore, a small net house.
- **Formula or method:** setup cost amortised over structure and plastic life; profit per season = yield x price minus running costs minus amortisation.
- **Privacy note:** saved as `farmcalc:tunnel:inputs`.

### Build order

1. Crop fertilizer calculator and Seed rate calculator: highest demand each season, share the crop data file.
2. Crop calendar for Pakistan: the core reference, feeds other tools.
3. Pesticide mix calculator and Irrigation water calculator: simple maths, frequent use.
4. Animal pregnancy due date and Livestock feed calculator.
5. Poultry farm profit calculator and Milk yield and profit calculator.
6. Goat/sheep Qurbani weight estimator, timed to be live at least 8 weeks before Eid ul Adha.
7. Wheat/rice yield estimator and Land lease (theka) calculator.
8. Farm loan installment calculator and Tractor fuel cost calculator.
9. Kitchen garden planner and Fish farm stocking calculator.
10. Tube well solar size calculator and Greenhouse cost estimator.
11. Mandi rate tracker and Agri weather planner.

## 4. UI and UX

**Home page (reference index).** The Crop fertilizer calculator is open in the detail panel at the top. Beside it, an index of all 20 tools with a search box and filter chips, grouped into five named groups:

- **Crops and soil:** Crop fertilizer calculator, Seed rate calculator, Pesticide mix calculator, Wheat/rice yield estimator, Crop calendar for Pakistan.
- **Water and power:** Irrigation water calculator, Tube well solar size calculator, Agri weather planner.
- **Livestock and dairy:** Livestock feed calculator, Milk yield and profit calculator, Animal pregnancy due date, Goat/sheep Qurbani weight estimator.
- **Poultry, fish and gardens:** Poultry farm profit calculator, Fish farm stocking calculator, Kitchen garden planner, Greenhouse cost estimator.
- **Money and market:** Mandi rate tracker, Land lease (theka) calculator, Tractor fuel cost calculator, Farm loan installment calculator.

Then "Sources and dates" (every reference file with its last-checked date), the blog posts, FAQ and sponsors.

**Tool page anatomy (reference):** the season strip under the header; on desktop a slim index column on the inline start (search plus the 20 tools by group, current tool highlighted); the detail panel in the centre with H1, intro, inputs, results and the source line; below it "How it is worked out", "How to use", FAQ and related tools; the sponsor list as a right rail on wide screens, below the tool on narrow screens.

**States:**

- **Empty state:** each tool opens with a real example (wheat on 10 acres, one buffalo, a 5,000 bird batch) and a "Start with my own" button.
- **Loading:** calculations are instant; the crop calendar's search and filters run on a pre-built index; least-cost ration solving runs in a Web Worker with a small progress note.
- **Errors:** next to the field, plain and practical: "Enter the dose written on the product label. This tool does not suggest doses."
- **Success:** the result names the thing to buy or do ("Buy 10 bags of DAP and 18 bags of urea") and links the next step ("Work out seed for the same field").

**Mobile at 360 px:** the index column becomes a "All tools" button opening a full-screen searchable list; the season strip shrinks to the current season and month; inputs stack, number fields use large steppers for counts; results sit directly under the inputs, with tables scrolling inside their box.

**Accessibility (WCAG 2.2 AA):** labels with units on every field; results announced through `aria-live`; the season strip and calendar rows have text equivalents ("Sowing: 1 November to 30 November"); good, caution and avoid in the weather planner use icons and words, not colour alone; keyboard filters with visible focus in olive on paper.

**Autosave and reset:** each tool saves to `farmcalc:<tool>:...`; logs and herd records have export, import and delete; every tool has "Reset to example" and "Clear saved data".

**Undo:** for list tools (mandi log, herd records, batches, garden plan) with undo and redo.

**Sharable URLs:** calculator inputs and calendar filters encoded in the URL so a dealer or extension worker can send a link on WhatsApp.

**Print:** a field sheet layout: large type, results, source and date, and blank lines for notes; the crop calendar prints as a one-page season chart.

**Performance budget:** under 150 KB gzip JS per tool route, LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms. Reference data is split per tool; the calendar index is built at build time.

## 5. Visual identity

**Theme name: Field Almanac.** An old farmer's almanac on good paper: olive green crops, soil brown ink, clear tables and margin notes. Practical, trustworthy and unhurried, like an extension worker's reference book that has been kept up to date.

**Fonts** (exactly two families):

| Role | Family | Weights | Use |
|---|---|---|---|
| Headings and group titles | Alegreya | 500, 700 | H1 to H3, panel titles, big result numbers |
| Body, tables, labels | Alegreya Sans | 400, 500 | Text, inputs, tables with `tabular-nums` |

Both have `latin`, `latin-ext` and `cyrillic` subsets (checked in font-data.json), so Russian keeps both. They are a designed pair, which keeps the reference pages coherent.

```ts
import { Alegreya, Alegreya_Sans } from "next/font/google";

export const heading = Alegreya({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--tk-font-heading",
});

export const body = Alegreya_Sans({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
  variable: "--tk-font-body",
});
```

**Colour tokens** (`app/theme.css`; change `site.theme.accent` from `#89ea7b` to `#65A30D`):

| Token | Light | Dark | Role |
|---|---|---|---|
| `--tk-brand` | `#65A30D` | `#65A30D` | Field olive: primary buttons, active chip, season strip fill |
| `--tk-brand-ink` | `#0F1A03` | `#0F1A03` | Dark text on olive (white on olive fails at 3.09:1) |
| `--tk-accent-2` | `#7C4A1E` | `#D6A36B` | Soil brown: links, source lines, table headers |
| `--tk-bg` | `#F7F4EC` | `#1A1611` | Paper |
| `--tk-surface` | `#FFFFFF` | `#241F18` | Detail panel and cards |
| `--tk-ink` | `#2A2118` | `#EFE9DC` | Body text |
| `--tk-muted` | `#5E5245` | `#B3A893` | Hints, units, margin notes |
| `--tk-border` | `#DCD3C2` | `#3D342A` | Table rules and furrow lines |
| `--tk-success` | `#3F6212` | `#A3D977` | Good to go, profit |
| `--tk-warning` | `#A16207` | `#E8B04B` | Caution, check source |
| `--tk-danger` | `#B91C1C` | `#F2876F` | Avoid, loss, errors |

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 14.37:1 | 14.88:1 |
| muted on bg | 6.90:1 | 7.66:1 |
| accent-2 on bg | 6.69:1 | 7.98:1 |
| accent-2 on surface | 7.35:1 | 7.25:1 |
| brand-ink on brand | 5.81:1 | 5.81:1 |
| success / warning / danger on surface | 7.08 / 4.92 / 6.47:1 | 9.93 / 8.37 / 6.60:1 |

Olive is used as a fill with `#0F1A03` text, never as text on paper.

**Layout: `reference`.**

- **Header:** paper-coloured with a 2 px soil-brown rule under it; logo at the inline start with "Agriculture Tools" in Alegreya 700; a search field in the header that filters all 20 tools and calendar crops; the language switcher at the inline end as a select listing languages in their own names.
- **Home page:** the fertilizer calculator in the detail panel, the searchable grouped index beside it, then sources and dates, blog, FAQ, sponsors.
- **Tool page grid:** 3 columns on desktop (index 240 px, detail panel up to 720 px, sponsor rail 260 px); 1 column on mobile.
- **Panels and cards:** radius 6 px, 1 px `--tk-border`, no shadows; tables with soil-brown header text and alternating paper rows; filter chips as pill outlines that fill olive when active. Icons are hand-drawn style line icons at 1.75 px stroke with slightly rounded ends (wheat ear, drop, cow, hen, fish, tractor, calendar, rupee note).
- **Signature detail: the season strip.** A thin 12-month band runs under the header on every page, divided into Rabi and Kharif with the current month marked by a small wheat-ear tick. On each tool, the months relevant to it (sowing window, Eid ul Adha month for the Qurbani tool, brooding season for poultry) are filled olive. Panel headers carry faint furrow lines, three parallel curved rules echoing the logo. No other project has a calendar strip.
- **Motion:** filter results fade and reflow over 160 ms; the detail panel slides 8 px in over 200 ms when switching tools; the season strip tick does not move. With `prefers-reduced-motion: reduce`, all transitions are instant.

**How this differs from its sisters.** buildcalc (Construction Calculator) is stone grey and hazard yellow with condensed type and a measured drawing canvas; homecalc (Home Interior and Moving) is terracotta and linen with a serif magazine layout and swatch-tag results; solarcalc (Energy and Solar) is a midnight blue dashboard with chamfered solar-cell tiles. Agriculture Tools is the only paper-toned, table-led reference site, with a searchable index, soil-brown ink and the season strip.

**Logo prompt:**

> A flat vector logo mark: a single wheat ear rising straight up from the centre of three curved furrow rows that sweep from bottom-left to bottom-right like ploughed soil. Wheat ear in field olive #65A30D with six grains drawn as simple leaf shapes, furrows in soil brown #7C4A1E, on a paper background #F7F4EC. Simple, geometric with a slight hand-drawn warmth, 2 px stroke at 64 px with rounded ends, no gradients, no shadows, no text. Must read at 16 px: at that size the ear becomes a single olive spike above two brown arcs.

Negative prompt: no letters, no words, no sun, no tractor, no farmer figure, no barn, no 3D, no gradient, no photorealism, no clip art, no extra colours.

Variants:

- **Favicon:** the wheat ear and two furrows on paper, at 16, 32 and 48 px.
- **Horizontal lockup:** the mark plus "Agriculture Tools" in Alegreya 700 in `#2A2118`.
- **Dark mode:** furrows in `#D6A36B`, ear in `#A3D977`, on `#1A1611`.

Deliverables in `public/brand/`: `mark.svg`, `lockup.svg`, `mark-dark.svg`, `favicon.ico`, `apple-touch-icon.png` (180), `og-default.png` (1200 x 630, paper background, season strip and lockup). Copy `icon.png` (512) and `apple-icon.png` (180) into `app/`.

## 6. Languages

English at the root; ten prefixed locales: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing:** `app/[locale]/...` with `generateStaticParams`; English served at the root from shared components; English slugs everywhere (`/ur/seed-rate-calculator/`; the fertilizer tool is the locale home, `/ur/`). No automatic redirects; a dismissible suggestion bar, choice saved as `farmcalc:locale`.

**Messages:** typed JSON in `messages/<locale>.json`; missing keys fall back to English and fail CI; a locale is published only when the whole page is translated, including source notes.

**Formatting:** `Intl.NumberFormat` and `Intl.DateTimeFormat` for every number, price and date. `ar` offers Arabic-Indic or Latin digits as a user setting; `ur` offers lakh and crore grouping for PKR, and Urdu month names alongside Gregorian months in the calendar; `hi` uses lakh grouping (`en-IN` style).

**RTL for `ar` and `ur`:** `dir="rtl"`, logical properties, mirrored chevrons, the index column moves to the inline start (right); the season strip, calendar rows, charts and number inputs stay LTR because months run January to December left to right.

**Fonts per script:** Arabic uses Noto Naskh Arabic; Urdu uses Noto Nastaliq Urdu for headings and short UI with Noto Naskh Arabic for tables and labels and line height 1.9; Hindi uses Noto Sans Devanagari with Alegreya for Latin headings; Chinese uses the system stack; Russian keeps Alegreya and Alegreya Sans (both have Cyrillic).

**Localised content beyond words:**

| Tool | What changes |
|---|---|
| Crop fertilizer, Seed rate, Crop calendar | Pakistani recommendations only; other locales show a clear "Pakistan data" label and let users enter their own recommendation until local data is verified. |
| Wheat/rice yield, Mandi rate tracker | Maund (40 kg) in `ur` and `hi`; kg, quintal or tonne elsewhere; acre versus hectare by locale. |
| Goat/sheep Qurbani weight estimator | Most relevant in `ur`, `ar`, `id`, `hi`, `fr` (West Africa); examples use local breeds only where the source covers them. |
| Farm loan installment calculator | Pakistani scheme names only in `ur` and English; generic loan mode elsewhere. |
| Kitchen garden planner | Pakistani zones at launch; other locales get a generic climate-zone mode only after verified data exists. |
| Irrigation water calculator | Cusec and acre-inch in `ur` and `hi`; litres per second and mm elsewhere. |

**Rollout order:**

| Order | Locale | Reason |
|---|---|---|
| 1 | `ur` | Home market; most farmers read Urdu. |
| 2 | `hi` | Same crops, units (maund, acre) and livestock. |
| 3 | `id` | Large farming population, rice and poultry. |
| 4 | `es` | Latin American farmers, poultry and dairy. |
| 5 | `pt` | Brazil, large agriculture sector. |
| 6 | `fr` | West Africa: livestock, Tabaski weights. |
| 7 | `ar` | Egypt and MENA farming, Eid weights. |
| 8 | `ru` | Central Asia wheat and livestock. |
| 9 | `de` | Smaller fit; hobby gardens and small farms. |
| 10 | `zh` | Lowest fit for the local data; last. |

**SEO per locale:** native titles, descriptions, H1, intros and FAQs built around local terms (for example "کھاد کیلکولیٹر" and "گندم کی بوائی کا وقت" in Urdu, "बीज दर कैलकुलेटर" in Hindi, "calculadora de fertilizantes" in Spanish), hreflang for all 11 plus `x-default`, and a locale sitemap.

## 7. Technical SEO

- **Rendering:** static export; H1, intro, method, sources, steps, FAQ and JSON-LD in server `page.tsx`; tools as client islands. The crop calendar table is rendered as static HTML at build time so it is fully crawlable and usable without JavaScript; filters enhance it.
- **URLs:** `trailingSlash: true`, lowercase, one canonical per page; filter and calculator state in the query string are excluded from canonicals.
- **Robots and sitemap:** `robots.txt` allows all and points to the sitemap; `sitemap.xml` lists ready tools, posts and site pages with hreflang alternates and real dates; coming-soon tools stay `noindex` and out of the sitemap.
- **Metadata:** Open Graph and Twitter cards; generated OG image per tool on paper with the season strip and the tool name in Alegreya.
- **JSON-LD:** `WebSite` and `Organization` (plus `ItemList`) on home; `WebApplication` per tool (`applicationCategory: "UtilitiesApplication"`, `operatingSystem: "Any"`, price 0); `BreadcrumbList`; `FAQPage` only with visible FAQs; `HowTo` on the fertilizer, seed rate, pesticide mix and irrigation pages where steps are shown.
- **Error pages:** a custom 404 ("This field is fallow") with a client-side search over tools and calendar crops.
- **Performance:** `next/font` with `display: "swap"`, preload only Alegreya; inline SVG icons; any raster image AVIF or WebP with width and height; reference data split per route; the ration solver worker and chart module loaded on demand.
- **Headers (`netlify.toml`):** immutable caching for `/_next/static/*`; HTML revalidated; CSP for a static site with GA4 (`script-src 'self' https://www.googletagmanager.com`, Google Analytics hosts in `connect-src` and `img-src`, `frame-ancestors 'none'`; if the optional forecast button is approved, its single host is added to `connect-src`), `nosniff`, `strict-origin-when-cross-origin`, a restrictive `Permissions-Policy`.
- **Internal links:** fertilizer to seed rate, calendar and pesticide mix; feed to milk profit and pregnancy due date; tube well solar to solarcalc's panel and pump tools; each tool to its group and blog post; footer to buildcalc, homecalc and solarcalc.
- **Monitoring:** Search Console and Bing verification files, Lighthouse CI 95 or above in every category, link checker in CI, and a CI warning when any `lib/data/` entry's `lastChecked` is older than 12 months.

## 8. On-page SEO

### Crop fertilizer calculator (`/`)

- **Intent:** bags of fertilizer per acre for a crop.
- **Keywords:** fertilizer calculator per acre, urea dap per acre wheat, khad calculator, fertilizer for wheat per acre, npk calculator.
- Title (49 chars): Fertilizer Calculator: Urea and DAP Bags per Acre
- Meta description (145 chars): Work out urea, DAP and potash bags per acre and for your whole field from the recommended dose, with a split by stage and cost. Free and private.
- **H1:** Crop Fertilizer Calculator
- **Intro:** Choose your crop, zone and area to get the bags of urea, DAP and potash to buy, per acre and in total. The recommended dose and its source are shown, and you can change them to match your soil test.
- **How to use:** 1. Choose crop and zone. 2. Enter area. 3. Check the recommended dose or enter your soil test. 4. Tick the products you can buy. 5. Read bags per acre and the split.
- **FAQ:** How many bags of DAP per acre for wheat? When should urea be applied? Can I use NP instead of DAP? Do I need potash? How is a soil test used?
- **Related:** Seed rate calculator, Crop calendar for Pakistan, Pesticide mix calculator.

### Wheat/rice yield estimator (`/wheat-rice-yield-estimator/`)

- **Intent:** estimate grain yield before harvest.
- **Keywords:** wheat yield per acre calculator, rice yield estimation, maund per acre calculator, crop yield estimator, wheat production per acre.
- Title (47 chars): Wheat and Rice Yield Estimator: Maunds per Acre
- Meta description (146 chars): Estimate wheat or rice yield per acre in maunds from head counts or a crop-cut sample, with moisture correction and field total. Free and private.
- **H1:** Wheat and Rice Yield Estimator
- **Intro:** Count heads and grains in a few sample spots, or weigh a crop-cut sample, to estimate yield in maunds per acre. The method and sample spread are shown so you know how firm the estimate is.
- **How to use:** 1. Choose crop and method. 2. Enter samples. 3. Enter grain weight and moisture. 4. Enter field area. 5. Read maunds per acre.
- **FAQ:** How do I count heads per square metre? How many samples should I take? What is thousand-grain weight? Why correct for moisture? How accurate is this?
- **Related:** Mandi rate tracker, Crop fertilizer calculator, Land lease (theka) calculator.

### Irrigation water calculator (`/irrigation-water-calculator/`)

- **Intent:** hours of tube well or canal water per acre.
- **Keywords:** irrigation water calculator, tube well hours per acre, acre inch to hours, cusec calculator, irrigation time per acre.
- Title (47 chars): Irrigation Calculator: Tube Well Hours per Acre
- Meta description (150 chars): Find how many hours of tube well or canal water an acre needs for a given depth, from your flow in cusecs, with cost per irrigation. Free and private.
- **H1:** Irrigation Water Calculator
- **Intro:** Enter your area, the depth of water and your tube well flow to get hours per acre and per field. See the cost of each irrigation and whether your canal turn is long enough.
- **How to use:** 1. Enter area. 2. Choose depth or crop stage. 3. Enter flow or measure it. 4. Set efficiency. 5. Read hours and cost.
- **FAQ:** How many hours to irrigate one acre? What is an acre-inch? How do I measure my tube well flow? Does laser levelling save water? How many irrigations does wheat need?
- **Related:** Tube well solar size calculator, Agri weather planner, Crop calendar for Pakistan.

### Tube well solar size calculator (`/tube-well-solar-size-calculator/`)

- **Intent:** size a solar system for a tube well.
- **Keywords:** solar tube well calculator, solar system for tube well, solar pump size for agriculture, 20 hp solar tube well, solar vfd size.
- Title (51 chars): Tube Well Solar Size Calculator: Panels and Pump kW
- Meta description (147 chars): Size a solar tube well: pump kW, solar array kW, panel count and inverter, with water per day and diesel saved each year. Free and runs in browser.
- **H1:** Tube Well Solar Size Calculator
- **Intro:** Enter your tube well's power or flow and water depth to get the solar array and pump inverter you need. See water per day by month and how much diesel you would save.
- **How to use:** 1. Enter pump power or flow and head. 2. Enter water depth. 3. Choose city. 4. Pick panel wattage. 5. Read array size and savings.
- **FAQ:** How many panels for a 20 hp tube well? What is a VFD? Will it work in winter? How much land do panels need? How much diesel will I save?
- **Related:** Irrigation water calculator, Tractor fuel cost calculator, Farm loan installment calculator.

### Livestock feed calculator (`/livestock-feed-calculator/`)

- **Intent:** daily feed for an animal.
- **Keywords:** buffalo feed calculator, cow feed per day, wanda per litre of milk, livestock ration calculator, goat feed per day.
- Title (51 chars): Livestock Feed Calculator: Fodder and Wanda per Day
- Meta description (148 chars): Work out green fodder, straw and wanda per day for buffaloes, cows and goats by weight and milk, with daily and monthly feed cost. Free and private.
- **H1:** Livestock Feed Calculator
- **Intro:** Enter the animal, its weight and its milk to get how much green fodder, straw and wanda it needs each day. Choose the feeds you have and see the cost per day and per month.
- **How to use:** 1. Choose species and weight. 2. Enter milk and stage. 3. Tick available feeds. 4. Enter prices. 5. Read the daily ration.
- **FAQ:** How much feed does a buffalo need per day? How much wanda per litre of milk? Is straw enough in winter? How much does a goat eat? What is dry matter?
- **Related:** Milk yield and profit calculator, Animal pregnancy due date, Goat/sheep Qurbani weight estimator.

### Milk yield and profit calculator (`/milk-yield-and-profit-calculator/`)

- **Intent:** dairy profit per animal and per litre.
- **Keywords:** dairy farm profit calculator, milk profit per buffalo, cost of milk per litre, dairy farming calculator pakistan, milk yield calculator.
- Title (48 chars): Milk Yield and Profit Calculator for Dairy Farms
- Meta description (144 chars): Calculate milk income, feed and other costs, profit per animal and the cost of producing one litre for your buffaloes or cows. Free and private.
- **H1:** Milk Yield and Profit Calculator
- **Intro:** Enter your animals, daily milk and costs to see monthly profit and what each litre costs you to produce. Find the milk price you need to break even.
- **How to use:** 1. Enter animals in milk and dry. 2. Enter litres per day. 3. Enter milk price. 4. Add feed and other costs. 5. Read profit and cost per litre.
- **FAQ:** How much profit from one buffalo? What does a litre of milk cost to produce? How do dry animals affect profit? Should I count calf sales? What is break-even price?
- **Related:** Livestock feed calculator, Animal pregnancy due date, Farm loan installment calculator.

### Poultry farm profit calculator (`/poultry-farm-profit-calculator/`)

- **Intent:** broiler batch profit.
- **Keywords:** broiler profit calculator, poultry farm profit per batch, fcr calculator broiler, poultry cost per kg, control shed profit.
- Title (47 chars): Poultry Profit Calculator: Broiler Batch Profit
- Meta description (151 chars): Work out broiler batch profit from chicks, mortality, FCR, feed and sale price, with cost per kg, EPEF and a history of past batches. Free and private.
- **H1:** Poultry Farm Profit Calculator
- **Intro:** Enter chicks, mortality, feed and sale price to get the profit of a broiler batch and the cost of each kg produced. Keep a history of batches to see what changed.
- **How to use:** 1. Enter chicks and price. 2. Enter mortality and days. 3. Enter weight and FCR. 4. Add costs. 5. Read profit and save the batch.
- **FAQ:** What is a good FCR? How is EPEF calculated? How does mortality change profit? Open shed or control shed? Can I use it for layers?
- **Related:** Livestock feed calculator, Farm loan installment calculator, Mandi rate tracker.

### Mandi rate tracker (`/mandi-rate-tracker/`)

- **Intent:** keep track of crop prices across mandis.
- **Keywords:** mandi rates today, wheat rate per 40 kg, crop price tracker, mandi bhav, grain market price log.
- Title (43 chars): Mandi Rate Tracker: Log Crop Prices by City
- Meta description (148 chars): Keep your own log of mandi prices by crop and city, convert per maund and per kg, compare with the support price and chart the trend. Free, private.
- **H1:** Mandi Rate Tracker
- **Intro:** Record the prices you see in each mandi and watch the trend for your crop. Convert between per maund and per kg and compare cities, including transport cost.
- **How to use:** 1. Add a price with date and mandi. 2. Choose the unit. 3. Add more over the weeks. 4. Read the chart and best city. 5. Export your log.
- **FAQ:** Does this show live mandi rates? Where can I find official rates? How do I convert per 40 kg to per kg? Is my log saved? Can I compare with the support price?
- **Related:** Wheat/rice yield estimator, Land lease (theka) calculator, Farm loan installment calculator.

### Land lease (theka) calculator (`/land-lease-theka-calculator/`)

- **Intent:** yearly theka rent and lease-or-farm comparison.
- **Keywords:** theka calculator, land lease per acre calculator, theka rate per acre, batai calculator, agricultural land rent calculator.
- Title (51 chars): Theka Calculator: Land Lease Rent per Acre and Year
- Meta description (148 chars): Work out theka rent per acre by year and season, plan payments and compare leasing out with farming the land yourself or on batai. Free and private.
- **H1:** Land Lease (Theka) Calculator
- **Intro:** Enter the area, rent and lease length to get rent by year and season with payment dates. Compare leasing your land with farming it yourself or on batai.
- **How to use:** 1. Enter area. 2. Enter rent per acre. 3. Set lease years and increase. 4. Add crop plans to compare. 5. Read the comparison.
- **FAQ:** How is theka paid? What is batai? Should rent rise every year? How do I compare with farming myself? Are water charges included?
- **Related:** Wheat/rice yield estimator, Mandi rate tracker, Farm loan installment calculator.

### Pesticide mix calculator (`/pesticide-mix-calculator/`)

- **Intent:** product per spray tank.
- **Keywords:** pesticide mixing calculator, spray per tank calculator, ml per 16 litre tank, sprayer calibration, spray dose per acre.
- Title (48 chars): Pesticide Mix Calculator: Product per Spray Tank
- Meta description (146 chars): Turn the label dose per acre into ml or grams per knapsack or boom tank, tanks per acre and packs to buy, with a sprayer calibration helper. Free.
- **H1:** Pesticide Mix Calculator
- **Intro:** Enter the dose from the product label, your spray volume and tank size to get how much product goes in each tank. A calibration helper finds your real spray volume per acre.
- **How to use:** 1. Enter the label dose. 2. Enter spray volume per acre. 3. Choose tank size. 4. Enter area. 5. Read product per tank.
- **FAQ:** How much product in a 16 litre tank? How do I calibrate my sprayer? Can I mix two products? What if the label gives dose per hectare? When should I not spray?
- **Related:** Agri weather planner, Crop fertilizer calculator, Crop calendar for Pakistan.

### Goat/sheep Qurbani weight estimator (`/goat-sheep-qurbani-weight-estimator/`)

- **Intent:** estimate animal weight from a tape measure.
- **Keywords:** goat weight calculator, bakra weight by measurement, qurbani animal weight, sheep weight formula, cow weight calculator by tape.
- Title (46 chars): Goat Weight Calculator: Qurbani Weight by Tape
- Meta description (148 chars): Estimate a goat, sheep or bull's live weight from heart girth and length, with meat yield range and price per kg at the asking price. Free, private.
- **H1:** Goat and Sheep Qurbani Weight Estimator
- **Intro:** Measure the heart girth and body length with a tape to estimate the animal's live weight and likely meat. Enter the asking price to see what you pay per kg.
- **How to use:** 1. Choose species. 2. Measure heart girth. 3. Measure body length. 4. Enter the asking price. 5. Compare animals.
- **FAQ:** How do I measure heart girth? How accurate is a tape estimate? How much meat does a goat give? How do I compare two animals? Does breed matter?
- **Related:** Livestock feed calculator, Animal pregnancy due date, Milk yield and profit calculator.

### Tractor fuel cost calculator (`/tractor-fuel-cost-calculator/`)

- **Intent:** diesel cost per acre for field operations.
- **Keywords:** tractor diesel per acre, tractor fuel consumption calculator, ploughing cost per acre, tractor running cost, rotavator diesel per acre.
- Title (45 chars): Tractor Fuel Cost Calculator: Diesel per Acre
- Meta description (150 chars): Calculate diesel litres and cost per acre for ploughing, rotavator, harrow and sowing, and compare owning a tractor with hiring one. Free and private.
- **H1:** Tractor Fuel Cost Calculator
- **Intro:** Pick the operation and tractor size to get diesel per acre and the cost for your field. Compare running your own tractor with the hire rate in your area.
- **How to use:** 1. Choose operation. 2. Enter tractor hp. 3. Enter litres per acre or hours. 4. Enter diesel price. 5. Compare with hiring.
- **FAQ:** How much diesel to plough one acre? Rotavator or cultivator? Is hiring cheaper? How do I measure litres per hour? What about repairs?
- **Related:** Irrigation water calculator, Tube well solar size calculator, Land lease (theka) calculator.

### Kitchen garden planner (`/kitchen-garden-planner/`)

- **Intent:** what to grow this month and how to lay out beds.
- **Keywords:** kitchen garden planner, vegetables to grow this month pakistan, sabzi kab lagayen, home garden calendar, rooftop vegetable garden.
- Title (46 chars): Kitchen Garden Planner: What to Sow This Month
- Meta description (145 chars): See which vegetables to sow this month for your zone, lay out beds or pots with spacing and plan seed and harvest for the year. Free and private.
- **H1:** Kitchen Garden Planner
- **Intro:** Choose your zone and month to see which vegetables to sow now. Lay out beds or pots with the right spacing and plan the whole year.
- **How to use:** 1. Choose zone. 2. Choose month. 3. Enter garden size or pots. 4. Pick vegetables. 5. Read layout and seed list.
- **FAQ:** What vegetables can I sow in October? Can I grow tomatoes in pots? How far apart should plants be? What grows in summer heat? How much seed do I need?
- **Related:** Crop calendar for Pakistan, Greenhouse cost estimator, Agri weather planner.

### Fish farm stocking calculator (`/fish-farm-stocking-calculator/`)

- **Intent:** fingerlings per pond and expected harvest.
- **Keywords:** fish stocking calculator, fish per acre pond, carp polyculture stocking, fish farm profit calculator, rohu stocking density.
- Title (46 chars): Fish Stocking Calculator: Fingerlings per Pond
- Meta description (147 chars): Work out carp fingerlings per species for your pond, feed by month and expected harvest and profit, using Fisheries Department guidance. Free tool.
- **H1:** Fish Farm Stocking Calculator
- **Intro:** Enter your pond size and species mix to get fingerlings per species and feed by month. See the harvest and profit you can expect at your survival rate and price.
- **How to use:** 1. Enter pond area and depth. 2. Choose species mix. 3. Check stocking density. 4. Enter survival, feed and prices. 5. Read numbers and profit.
- **FAQ:** How many fish per acre? What is polyculture? How deep should a pond be? How much feed per day? When can I harvest?
- **Related:** Irrigation water calculator, Farm loan installment calculator, Poultry farm profit calculator.

### Seed rate calculator (`/seed-rate-calculator/`)

- **Intent:** seed per acre adjusted for germination.
- **Keywords:** seed rate calculator, wheat seed per acre, rice nursery seed rate, seed rate per acre, germination test.
- Title (44 chars): Seed Rate Calculator: Seed per Acre and Bags
- Meta description (145 chars): Find seed per acre and bags for wheat, rice, maize and more, adjusted for germination, grain size and sowing date, with a germination test guide.
- **H1:** Seed Rate Calculator
- **Intro:** Choose the crop and sowing method to get seed per acre and bags for your field. Adjust for germination and grain size so you sow the right number of plants.
- **How to use:** 1. Choose crop and method. 2. Enter area and sowing date. 3. Enter germination %. 4. Enter grain weight. 5. Read seed and bags.
- **FAQ:** How much wheat seed per acre? Why adjust for germination? How do I do a germination test? Is late sowing different? How much rice nursery for one acre?
- **Related:** Crop fertilizer calculator, Crop calendar for Pakistan, Wheat/rice yield estimator.

### Animal pregnancy due date (`/animal-pregnancy-due-date/`)

- **Intent:** expected calving or kidding date.
- **Keywords:** buffalo pregnancy calculator, cow due date calculator, goat pregnancy period, calving date calculator, gestation calculator animals.
- Title (53 chars): Animal Pregnancy Calculator: Cow and Buffalo Due Date
- Meta description (148 chars): Enter the service date to get the expected calving or kidding date for cows, buffaloes and goats, with dry-off and check-up dates. Free and private.
- **H1:** Animal Pregnancy Due Date Calculator
- **Intro:** Enter the species and service date to get the expected due date and a range. Dry-off and check-up dates are added, and you can keep a list for your whole herd.
- **How to use:** 1. Choose species. 2. Enter service date. 3. Add a name or tag. 4. Read the due date. 5. Export to your calendar.
- **FAQ:** How long is a buffalo pregnant? When should I dry off a cow? How long is goat pregnancy? What if she does not conceive? Can I track my whole herd?
- **Related:** Livestock feed calculator, Milk yield and profit calculator, Goat/sheep Qurbani weight estimator.

### Agri weather planner (`/agri-weather-planner/`)

- **Intent:** decide when to spray, irrigate or harvest from the forecast.
- **Keywords:** when to spray pesticide weather, spraying wind speed limit, irrigation before rain, farm weather planner, agri weather pakistan.
- Title (47 chars): Agri Weather Planner: When to Spray or Irrigate
- Meta description (146 chars): Enter the forecast to see which days suit spraying, irrigating, sowing or harvesting, with the reason for each and limits from label advice. Free.
- **H1:** Agri Weather Planner
- **Intro:** Type in the forecast for the next few days to see which half-days are good, borderline or bad for spraying, irrigating and harvesting. Each mark tells you why.
- **How to use:** 1. Enter forecast rows. 2. Choose activities. 3. Check thresholds. 4. Read the grid. 5. Print the plan.
- **FAQ:** Can I spray if rain is expected? What wind is too strong for spraying? Should I irrigate before rain? Does this fetch the forecast? Where do the limits come from?
- **Related:** Pesticide mix calculator, Irrigation water calculator, Crop calendar for Pakistan.

### Crop calendar for Pakistan (`/crop-calendar-for-pakistan/`)

- **Intent:** sowing and harvest months by crop and province.
- **Keywords:** crop calendar pakistan, wheat sowing time pakistan, rabi and kharif crops, sowing time of crops in punjab, fasal calendar.
- Title (46 chars): Crop Calendar for Pakistan: Sowing and Harvest
- Meta description (150 chars): Search sowing and harvest months for wheat, rice, cotton, maize, vegetables and fodder by province and zone, with sources and dates. Free and private.
- **H1:** Crop Calendar for Pakistan
- **Intro:** Find the sowing and harvest window for each crop in your province and zone. Filter by Rabi or Kharif, see what to sow this month, and check the source behind each row.
- **How to use:** 1. Choose province and zone. 2. Filter by season or type. 3. Search a crop. 4. Open the detail panel. 5. Print the season chart.
- **FAQ:** When is wheat sown in Punjab? What are Rabi and Kharif crops? What can I sow this month? Is Sindh different from Punjab? Where does this data come from?
- **Related:** Seed rate calculator, Crop fertilizer calculator, Kitchen garden planner.

### Farm loan installment calculator (`/farm-loan-installment-calculator/`)

- **Intent:** instalments and cost of an agricultural loan.
- **Keywords:** kissan loan calculator, agriculture loan installment calculator, ztbl loan calculator, tractor loan calculator, crop loan markup.
- Title (46 chars): Farm Loan Calculator: Kissan Loan Installments
- Meta description (149 chars): Work out instalments, markup and a full schedule for crop, tractor, livestock or solar loans, with harvest-time repayment and fees. Free and private.
- **H1:** Farm Loan Installment Calculator
- **Intro:** Enter the loan amount, markup and tenure to get each instalment and the full schedule. Choose repayment at harvest or monthly, and see the real cost with fees.
- **How to use:** 1. Choose loan type. 2. Enter amount and markup. 3. Set tenure and repayment pattern. 4. Add fees and grace. 5. Read the schedule.
- **FAQ:** How is markup calculated on a crop loan? What is bullet repayment? Flat or declining markup? What does the Kissan Card offer? Can I repay early?
- **Related:** Tube well solar size calculator, Greenhouse cost estimator, Milk yield and profit calculator.

### Greenhouse cost estimator (`/greenhouse-cost-estimator/`)

- **Intent:** cost and payback of tunnel farming.
- **Keywords:** tunnel farming cost per acre, greenhouse cost calculator, walk in tunnel cost, tunnel farming profit, off season vegetable farming.
- Title (50 chars): Greenhouse Cost Estimator: Tunnel Farming per Acre
- Meta description (145 chars): Estimate tunnel farming setup and running costs per acre, expected yield and income, and payback in seasons for cucumber, tomato or chilli. Free.
- **H1:** Greenhouse and Tunnel Farming Cost Estimator
- **Intro:** Choose the tunnel type, area and crop to get setup and running costs per acre. Enter your expected yield and price to see profit per season and payback.
- **How to use:** 1. Choose tunnel type. 2. Enter area. 3. Enter structure and plastic costs. 4. Enter crop, yield and price. 5. Read profit and payback.
- **FAQ:** How much does tunnel farming cost per acre? How long does tunnel plastic last? Which crops pay best in tunnels? Is there a subsidy? Walk-in or low tunnel?
- **Related:** Kitchen garden planner, Farm loan installment calculator, Crop calendar for Pakistan.

### Site pages

| Page | Title (chars) | Description (chars) |
|---|---|---|
| Home | Agriculture Tools: Fertilizer, Seed, Feed and Farm Sums (55) | Free farm calculators and a crop calendar for Pakistan: fertilizer bags, seed rate, irrigation hours, feed, broiler profit and theka, with sources shown. (153) |
| About | About Agriculture Tools and Our Sources (39) | Who builds Agriculture Tools, why every calculator runs in your browser, and which official sources the crop, livestock and fish figures come from. (147) |
| Contact | Contact Agriculture Tools (25) | Email Shoaib Arif about Agriculture Tools: report a figure that needs updating, suggest a tool or ask about a result. Links to GitHub, LinkedIn and portfolio. (158) |
| Privacy | Privacy Policy - Agriculture Tools (34) | How Agriculture Tools handles data: field, herd and price logs stay in your browser, settings sit in localStorage, and analytics wait for your consent. (151) |
| Cookies | Cookie Policy - Agriculture Tools (33) | Every cookie and localStorage key used by Agriculture Tools, what each stores, how long it lasts and how to clear your farm logs and settings at any time. (154) |
| Sponsors | Sponsor Agriculture Tools (25) | Place your brand beside free calculators used by farmers, dairy and poultry owners. Plain text slots with no tracking pixels, no pop-ups and no ad networks. (156) |

### Blog post outlines

**1. `fertilizer-for-wheat-per-acre`**

- **Angle:** one 12-acre wheat field in central Punjab, from the soil test to the last urea split, using the current Agriculture Department recommendation and the calculator.
- **Sections:** reading a soil test report; the recommended N, P and K for the zone; turning nutrients into DAP, urea and potash bags; timing the splits with irrigations; common mistakes (all urea at sowing, skipping potash, guessing bag counts); FAQ.
- **Links to:** Crop fertilizer calculator, Seed rate calculator, Crop calendar for Pakistan; sister site solarcalc for tube well running costs.
- **Verify first:** the zone recommendation from the latest provincial Agriculture Department advisory with its date, nutrient grades from bags, any bag prices from two dealers with the date; a real soil test report used with the owner's permission.

**2. `broiler-batch-profit-what-changes-it`**

- **Angle:** two real broiler batches from the same shed, winter and summer, and what moved the profit: mortality, FCR, sale price and brooding cost.
- **Sections:** the two batches side by side; mortality and its cost; FCR and feed price; sale timing and price per kg; EPEF as a single score; common mistakes (counting dead birds in weight, ignoring brooding fuel); FAQ.
- **Links to:** Poultry farm profit calculator, Farm loan installment calculator, Livestock feed calculator; sister site solarcalc for shed electricity and generator cost.
- **Verify first:** batch records from a real farm with permission, feed and chick prices with dates, the EPEF formula from an industry reference.

## 9. Quality bar: not vibe coded

**Writing:**

- No em dashes or en dashes anywhere, including calendar notes and source lines.
- None of the banned phrases from `docs/PROJECT_RULES.md`: "unlock", "seamless", "elevate", "delve", "robust", "in today's fast-paced world" and the rest.
- No fake testimonials, "used by 10,000 farmers" lines, yield promises or invented statistics.
- A plain, respectful voice that uses farmers' words (khad, bori, theka, batai, wanda, toori, warabandi) and explains each once; real places (Okara, Sahiwal, Bahawalpur, Larkana, Mardan) and real situations (a late wheat sowing after cotton, a buffalo dry in summer).
- Every result shows its source and date; doses are never suggested where only the label may decide.

**Design:**

- No gradient hero, no stock photos of smiling farmers, no emoji icons, no lorem ipsum.
- No default component-library look: the season strip, paper background, soil-brown tables and the searchable index on every page.
- 4 px base spacing (4, 8, 12, 16, 24, 32, 48), generous table row height (44 px) for thumbs.
- Real empty states with a worked example loaded.

**Code:**

- Typed; pure functions in `lib/` (`units.ts`, `fertilizer.ts`, `seed.ts`, `irrigation.ts`, `feed.ts`, `dairy.ts`, `poultry.ts`, `fish.ts`, `loan.ts`, `lease.ts`, `spray.ts`, `weight.ts`, `gestation.ts`, `calendar.ts`, `tunnel.ts`) with tests from real worked examples: 1 cusec for 1 hour on 1 acre gives about 0.99 acre-inch; 46 kg of N needs 100 kg of urea; an equal-instalment loan matched against a bank's published example once verified; a due date across a leap year.
- Edge cases: zero, negative, impossible mixes, germination over 100%, service dates in the future, schedules crossing the year.
- No dead code, no commented-out blocks; bundle check passes.

**Accuracy:**

- Each formula has a test and a source comment.
- All doses, rates, windows, gestation periods, densities, prices and loan markups live in dated files under `lib/data/` with `lastChecked` shown on the page. Until a figure is verified, the tool asks the user to enter it.
- Disclaimer on every tool: "For planning. Follow the product label, your local extension office and your vet."

## 10. Definition of done

- [ ] All 20 tools finished and `ready: true` with `h1`, `intro`, `keywords`, `related` and `lastModified`.
- [ ] Every file in `lib/data/` verified from the named official sources, dated, and shown on the page.
- [ ] All 11 locales published with native review; RTL checked for `ar` and `ur`; missing-key check at 0.
- [ ] hreflang with `x-default` and locale sitemaps.
- [ ] Titles, descriptions, H1s, intros, steps and FAQs from section 8; JSON-LD validated.
- [ ] `robots.txt`, `sitemap.xml`, per-tool OG images, custom 404 with search.
- [ ] Cache and security headers in `netlify.toml`.
- [ ] Field Almanac identity applied: fonts, tokens, reference layout, season strip, `site.theme.accent` = `#65A30D`.
- [ ] Logo files in `public/brand/` and icons in `app/`.
- [ ] Accessibility checks pass (axe clean, keyboard filters, screen reader pass on the calendar).
- [ ] `npm test`, typecheck, build and bundle check pass.
- [ ] Lighthouse CI 95 or more in all categories on home and three tool pages.
- [ ] Legal pages, cookie policy listing every `farmcalc:` key, sponsor list on every tool.
- [ ] Two blog posts published with verified figures.
- [ ] Deployed to https://toolvanta-farmcalc.netlify.app and checked on a phone.
