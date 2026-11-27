// Deal data: every price below was read in this session on 27 Nov 2026
// (checked field) from the named source. The discount shown on the site
// is always computed from sale and usual, never typed in. Links are the
// exact store or product-page URLs returned by web search in this session.

export const CHECKED = "27 Nov 2026, 15:54 WIB";

export const DEALS = [
  {
    id: "airpods-pro-3-amazon",
    name: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    sale: 149.0,
    usual: 249.0,
    url: "https://www.amazon.com/dp/B0FQFB8FMG/ref=mp_s_a_1_7",
    source: "MacRumors, 26 Nov 2026; CNN Underscored, 26 Nov 2026",
    verdict: "NEW LOW",
    evidence:
      "MacRumors calls it a new low at $100 off; CNN reports the same $149 price at Amazon and Walmart.",
    compare: "airpods-pro-3",
    note: "No code needed."
  },
  {
    id: "sony-xm5-silver-amazon",
    name: "Sony WH-1000XM5 headphones, Silver",
    store: "Amazon",
    category: "Audio",
    sale: 179.0,
    usual: 299.99,
    url: "https://www.amazon.com/dp/B09XSDMT4F/ref=cm_sw_r_as_gl_apa_gl_i_EVSM48RC07B486GAZRMW",
    source: "Densky deal roundup, 26 Nov 2026",
    verdict: "STRONG",
    evidence:
      "Roundup lists $179 against a usual $299; another tracker reported $169.99, so $179 is listed conservatively.",
    compare: "sony-xm5",
    note: "Colour variant of the same model."
  },
  {
    id: "sony-xm5-blue-amazon",
    name: "Sony WH-1000XM5 headphones, Midnight Blue",
    store: "Amazon",
    category: "Audio",
    sale: 179.0,
    usual: 299.99,
    url: "https://www.amazon.com/dp/B0BXYCS74H/ref=cm_sw_r_as_gl_apa_gl_i_XYNRZ0RCN42CHX7KJRFE",
    source: "Densky deal roundup, 26 Nov 2026",
    verdict: "STRONG",
    evidence:
      "Same $179 / $299.99 pairing reported for the XM5; Midnight Blue is the same model, different colour.",
    compare: "sony-xm5",
    note: "Colour variant of the same model."
  },
  {
    id: "bose-qc-ultra-black-amazon",
    name: "Bose QuietComfort Ultra headphones, Black",
    store: "Amazon",
    category: "Audio",
    sale: 299.99,
    usual: 429.0,
    url: "https://www.amazon.com/dp/B0CCZ1L489/ref=sr_1_35",
    source: "Densky deal roundup, 26 Nov 2026",
    verdict: "STRONG",
    evidence:
      "Roundup reports $299.99, down from $429 at Best Buy; the Amazon listing is the same model.",
    compare: "bose-qc-ultra",
    note: "24-hour battery, spatial audio."
  },
  {
    id: "bose-qc-ultra-sandstone-bestbuy",
    name: "Bose QuietComfort Ultra headphones, Sandstone",
    store: "Best Buy",
    category: "Audio",
    sale: 299.0,
    usual: 399.0,
    url: "https://www.bestbuy.com/product/bose-quietcomfort-ultra-wireless-noise-cancelling-over-the-ear-headphones-sandstone/J7C5V6T2ZC",
    source: "Best Buy product page",
    verdict: "STRONG",
    evidence:
      "Best Buy's own page shows $299.00, save $100 against a $399.00 comparable value.",
    compare: "bose-qc-ultra",
    note: "Sold and shipped by a marketplace seller on Best Buy."
  },
  {
    id: "watch-se3-40-bestbuy",
    name: "Apple Watch SE 3 (GPS) 40mm, Starlight",
    store: "Best Buy",
    category: "Wearables",
    sale: 199.0,
    usual: 249.0,
    url: "https://www.bestbuy.com/product/apple-watch-se-3-gps-40mm-aluminum-case-with-sand-sport-band-s-m-starlight-2026/JJGCQP36RT/sku/6572718?utm_source=meta&utm_medium=feed&fs=tox3vd",
    source: "Best Buy product page",
    verdict: "STRONG",
    evidence:
      "Best Buy's own page shows $199.00, save $50 against a $249.00 comparable value.",
    compare: "watch-se3-40",
    note: "S/M sport band."
  },
  {
    id: "watch-se3-44-bestbuy",
    name: "Apple Watch SE 3 (GPS) 44mm, Midnight",
    store: "Best Buy",
    category: "Wearables",
    sale: 229.0,
    usual: 279.0,
    url: "https://www.bestbuy.com/product/apple-watch-se-3-gps-44mm-aluminum-case-with-navy-blue-sport-band-m-l-midnight-2026/JJGCQP3QF6/sku/6572725?utm_source=meta&utm_medium=feed&fs=tox5wj",
    source: "Best Buy product page",
    verdict: "STRONG",
    evidence:
      "Best Buy's own page shows $229.00, save $50 against a $279.00 comparable value.",
    compare: "watch-se3-44",
    note: "M/L sport band."
  },
  {
    id: "watch-se3-40-costco",
    name: "Apple Watch SE 3 (GPS) 40mm, Starlight",
    store: "Costco",
    category: "Wearables",
    sale: 199.99,
    usual: 249.99,
    url: "https://www.costco.com/opt/gifts-for-active-seniors",
    source: "Costco gift guide listing",
    verdict: "ROUTINE",
    evidence:
      "Costco lists $199.99, which is $0.99 more than Best Buy's $199.00 for the same watch; no extra saving.",
    compare: "watch-se3-40",
    note: "Costco membership needed. Link is the Costco guide page where this price was listed."
  },
  {
    id: "watch-se3-44-costco",
    name: "Apple Watch SE 3 (GPS) 44mm",
    store: "Costco",
    category: "Wearables",
    sale: 229.99,
    usual: 279.99,
    url: "https://www.costco.com/p/-/apple-watch-se-3-gps-44mm-case-with-sport-band-size-ml/4000444416?langId=-1",
    source: "Costco product page",
    verdict: "ROUTINE",
    evidence:
      "Costco page lists $229.99; Best Buy lists the same size at $229.00. Check availability: the page crawl showed OutOfStock.",
    compare: "watch-se3-44",
    note: "Check stock before travelling or ordering."
  },
  {
    id: "airtag-2-amazon",
    name: "Apple AirTag (2nd generation), 1-pack",
    store: "Amazon",
    category: "Wearables",
    sale: 18.0,
    usual: 29.0,
    url: "https://www.amazon.com/dp/B0GJTFXNRX/ref=cm_sw_r_cso_cp_apin_dp_RYGH3FMJ9P95R1ZYANCY",
    source: "MacRumors, 26 Nov 2026",
    verdict: "NEW LOW",
    evidence:
      "MacRumors: a new all-time low that beats the previous low price by $5.",
    compare: "airtag-2",
    note: "Single tracker."
  },
  {
    id: "macbook-air-m5-amazon",
    name: "Apple MacBook Air 13-inch, M5, 16GB, 512GB",
    store: "Amazon",
    category: "Computing",
    sale: 999.99,
    usual: 1299.0,
    url: "https://www.amazon.com/dp/B0GR62G81P/ref=mp_s_a_1_1",
    source: "MacRumors, 26 Nov 2026",
    verdict: "STRONG",
    evidence:
      "MacRumors reports $999.99, a $299 discount on the 512GB 13-inch M5 Air. Confirm the exact configuration on the linked listing before buying.",
    compare: "macbook-air-m5",
    note: "Confirm configuration on the listing."
  },
  {
    id: "ipad-air-m4-amazon",
    name: "Apple iPad Air 11-inch (M4), 128GB Wi-Fi",
    store: "Amazon",
    category: "Computing",
    sale: 649.0,
    usual: 749.0,
    url: "https://www.amazon.com/dp/B0GQVPX1PJ/ref=cm_sw_r_apin_ct_AH727MGWDCYTEQ3HVZJV",
    source: "MacRumors, 26 Nov 2026",
    verdict: "STRONG",
    evidence:
      "MacRumors: $100 off nearly every M4 iPad Air model, the best prices since Apple's summer price rises.",
    compare: "ipad-air-m4",
    note: "Space Gray listing found in search."
  },
  {
    id: "frame-2025-bestbuy",
    name: "Samsung The Frame 65-inch (2025), LS03FA",
    store: "Best Buy",
    category: "TVs",
    sale: 899.99,
    usual: 1599.99,
    url: "https://www.bestbuy.com/product/samsung-65-class-ls03fa-the-frame-series-qled-4k-uhd-art-mode-samsungvision-ai-smart-tv-w-wall-mount-2025/J3ZYGXCV3T?%3FsubId1=main",
    source: "Best Buy product page",
    verdict: "STRONG",
    evidence:
      "Best Buy's own page shows $899.99 and save $700, which gives the $1,599.99 usual price.",
    compare: "frame-2025",
    note: "2025 model; wall mount included."
  },
  {
    id: "frame-2026-bestbuy",
    name: "Samsung The Frame 65-inch (2026), LS03H",
    store: "Best Buy",
    category: "TVs",
    sale: 999.99,
    usual: 1499.99,
    url: "https://www.bestbuy.com/product/samsung-65-class-ls03h-series-the-frame-4k-uhd-samsungvision-ai-smart-tizen-tv-2026/JJGRF3HJXQ/sku/6671650",
    source: "MacRumors TV roundup, 16 Nov 2026; Best Buy product page",
    verdict: "NEW LOW",
    evidence:
      "MacRumors calls the 65-inch 2026 Frame at $999.99, $500 off, a new low price; Best Buy's page shows the same $999.99.",
    compare: "frame-2026-65",
    note: "2026 model."
  },
  {
    id: "frame-pro-2026-bestbuy",
    name: "Samsung The Frame Pro 65-inch (2026), LS03HW",
    store: "Best Buy",
    category: "TVs",
    sale: 1499.99,
    usual: 1999.99,
    url: "https://www.bestbuy.com/product/samsung-65-class-ls03hw-series-the-frame-pro-4k-uhd-samsungvision-ai-smart-tizen-tv-2026/JJGRF3QH8H?irclickid=&irgwc=1&afsrc=1&ref=198&loc=RTINGS.com&acampID=&mpid=1989377&affgroup=%22Content%22",
    source: "Best Buy product page; MacRumors TV roundup",
    verdict: "STRONG",
    evidence:
      "Best Buy's page shows $1,499.99; MacRumors lists the same model $500 off at $1,499.99.",
    compare: "frame-pro-2026-65",
    note: "Pro model with Neo QLED."
  },
  {
    id: "frame-2026-samsung",
    name: "Samsung The Frame 65-inch (2026), LS03HE",
    store: "Samsung",
    category: "TVs",
    sale: 999.99,
    usual: 1499.99,
    url: "https://www.samsung.com/us/lifestyle-tvs/the-frame/65-inch-the-frame-qled-4k-tv-ls03he-sku-qn65ls03hefxza/?CID=afl-ecomm-rkt-cha-040122-url_MacRumors.com&utm_source=url_MacRumors.com&utm_medium=affiliate&utm_campaign=1&utm_content=1345549&rktevent=MacRumors.com_J2shFQg6J_U-dbQMksIp0kpVlNJIY.Jh7w&ranMID=47773&ranEAID=J2shFQg6J%2FU&ranSiteID=J2shFQg6J_U-dbQMksIp0kpVlNJIY.Jh7w",
    source: "Samsung product page; MacRumors TV roundup",
    verdict: "NEW LOW",
    evidence:
      "Samsung's own page shows a $999.99 one-time payment; MacRumors calls this price a new low.",
    compare: "frame-2026-65",
    note: "Same TV as the Best Buy row, sold direct."
  },
  {
    id: "frame-pro-2026-samsung",
    name: "Samsung The Frame Pro 65-inch (2026), LS03HW",
    store: "Samsung",
    category: "TVs",
    sale: 1499.99,
    usual: 1999.99,
    url: "https://www.samsung.com/us/lifestyle-tvs/the-frame/65-inch-the-frame-pro-neo-qled-4k-tv-ls03hw-sku-qn65ls03hwfxza/?cid=us_pd_social_fam_tvmul_no-phase_36729690_457848334_soc_conv_tff",
    source: "Samsung product page",
    verdict: "STRONG",
    evidence:
      "Samsung's product listing shows $1,499.99 in stock; the $1,999.99 usual price is the MacRumors/Best Buy pairing for this model.",
    compare: "frame-pro-2026-65",
    note: "Same TV as the Best Buy row, sold direct."
  },
  {
    id: "lg-c6-55-bestbuy",
    name: "LG C6 OLED evo 55-inch 4K TV",
    store: "Best Buy",
    category: "TVs",
    sale: 1199.99,
    usual: 1999.99,
    url: "https://www.bestbuy.com/product/lg-55-class-c6-oled-evo-ai-4k-smart-webos-tv-with-perfect-black-perfect-color-and-brightness-booster-2026/JJ8VPZKKP3/sku/12661045",
    source: "Best Buy product page",
    verdict: "STRONG",
    evidence:
      "Best Buy's own listing shows $1,199.99, save $800 against a $1,999.99 comparable value. A marketplace seller on the same page showed $999.99; this row uses Best Buy's own price.",
    compare: "lg-c6-55",
    note: "Best Buy's own price, not the marketplace seller's."
  },
  {
    id: "switch2-bundle-amazon",
    name: "Nintendo Switch 2 + Mario Kart World bundle",
    store: "Amazon",
    category: "Gaming",
    sale: 499.99,
    usual: 549.99,
    url: "https://www.amazon.com/dp/B0FC5FJZ9Z/ref=mp_s_a_1_3_so_VIDEO_GAME_CONSOLE",
    source: "Hitechreports console guide, 26 Nov 2026",
    verdict: "STRONG",
    evidence:
      "Nintendo's own sale price $499.99 (normally $549.99), 22 Nov to 5 Dec, reported across Amazon, Best Buy, GameStop, Target and Walmart.",
    compare: "switch2-bundle",
    note: "Full game download included."
  },
  {
    id: "dualsense-white-gamestop",
    name: "Sony DualSense wireless controller, White",
    store: "GameStop",
    category: "Gaming",
    sale: 54.99,
    usual: 74.99,
    url: "https://www.gamestop.com/gaming-accessories/controllers/playstation-5/products/sony-dualsense-wireless-controller-for-playstation-5---white/222310.html?utm_source=rakutenls&utm_medium=affiliate&utm_content=GameSpot&utm_campaign=10&utm_id=2424817&utm_kxconfid=tebx5rmj3&cid=afl_10000087&affID=77777&sourceID=VZfI20jEa0c-6l8LeRx5AsJveBzMIXq.Rw&ranMID=24348&ranEAID=VZfI20jEa0c&ranSiteID=VZfI20jEa0c-6l8LeRx5AsJveBzMIXq.Rw",
    source: "GameStop product page; FullCleared gaming roundup",
    verdict: "STRONG",
    evidence:
      "GameStop's page shows $54.99 new; FullCleared lists the DualSense at $54.00 against $74.99. Sony's own sale runs 16 Nov to 7 Dec.",
    compare: "dualsense",
    note: "New condition, not pre-owned."
  },
  {
    id: "dualsense-edge-amazon",
    name: "PlayStation DualSense Edge wireless controller",
    store: "Amazon",
    category: "Gaming",
    sale: 178.15,
    usual: 199.0,
    url: "https://www.amazon.com/dp/B0BSYFB99D/ref=tsm_1_fb_lk",
    source: "Amazon product page",
    verdict: "ROUTINE",
    evidence:
      "Amazon's listing shows $178.15 with 10% savings against a $199.00 new-condition price. A small cut on a premium controller; FullCleared reported $169.00 elsewhere, so this is not the cheapest sighting.",
    compare: "dualsense",
    note: "Premium controller; small discount."
  },
  {
    id: "kitchenaid-deluxe-walmart",
    name: "KitchenAid Deluxe 4.5-quart stand mixer, Contour Silver",
    store: "Walmart",
    category: "Kitchen",
    sale: 279.0,
    usual: 449.99,
    url: "https://www.walmart.com/ip/KitchenAid-Deluxe-4-5-Stand-Mixer-Contour-Silver/5152138331",
    source: "Walmart product page",
    verdict: "STRONG",
    evidence:
      "Walmart's page shows Contour Silver $279.00, was $449.99. Other colours show different was-prices, so the saving is for this colour.",
    compare: "kitchenaid-deluxe",
    note: "Contour Silver colour only for this was-price."
  },
  {
    id: "ninja-af100-walmart",
    name: "Ninja Air Fryer 4-quart, AF100, Black/Gray",
    store: "Walmart",
    category: "Kitchen",
    sale: 59.0,
    usual: 89.0,
    url: "https://www.walmart.com/ip/Ninja-4Qt-Air-Fryer-Nonstick-Basket-with-Crisper-Plate-1550-Watts-White/5226743170",
    source: "Walmart product page",
    verdict: "STRONG",
    evidence:
      "Walmart's page shows Black/Gray $59.00, was $89.00. The White colour shows $59.00 with no was-price on the same page.",
    compare: "ninja-af100",
    note: "Black/Gray colour for this was-price."
  },
  {
    id: "ninja-crispi-3in1-walmart",
    name: "Ninja Crispi glass air fryer 4-quart, 3-in-1, Denim Blue",
    store: "Walmart",
    category: "Kitchen",
    sale: 89.0,
    usual: 139.0,
    url: "https://www.walmart.com/ip/20054074604",
    source: "Walmart product page",
    verdict: "STRONG",
    evidence:
      "Walmart's page shows Denim Blue $89.00, was $139.00, in stock.",
    compare: "ninja-crispi",
    note: "Glass container, 3-in-1 functions."
  },
  {
    id: "ninja-crispi-4in1-walmart",
    name: "Ninja Crispi 4-in-1 glass air fryer, Cyberspace",
    store: "Walmart",
    category: "Kitchen",
    sale: 159.95,
    usual: 179.99,
    url: "https://www.walmart.com/ip/Ninja-Crispi-4-in-1-Portable-Glass-Air-Fryer-Cooking-System-FN101PK1-1500W-Air-Fryer-4QT-6-Cup-Glass-Containers-Bake-ReCrisp-Max-Crisp-Cherry-Blossom/20370717802",
    source: "Walmart product page",
    verdict: "ROUTINE",
    evidence:
      "Walmart's page shows Cyberspace $159.95, was $179.99: only 11% off, and the Cherry Blossom colour on the same page is $175.00.",
    compare: "ninja-crispi",
    note: "Small cut; the 3-in-1 sibling above is the better value."
  },
  {
    id: "dyson-v12-walmart",
    name: "Dyson V12 Detect Slim cordless vacuum",
    store: "Walmart",
    category: "Home",
    sale: 429.99,
    usual: 729.99,
    url: "https://www.walmart.com/ip/20092957067",
    source: "Walmart product page; Koupon Walmart roundup",
    verdict: "STRONG",
    evidence:
      "Walmart's page showed $429.99 current; Koupon lists the $729.99 list price. Another Walmart crawl days earlier showed $399.99, so this price has moved: confirm at checkout.",
    compare: "dyson-v12",
    note: "Price moved between crawls; confirm at checkout."
  },
  {
    id: "lego-hogwarts-target",
    name: "LEGO Harry Potter Hogwarts Castle and Grounds 76419",
    store: "Target",
    category: "Toys",
    sale: 136.99,
    usual: 169.99,
    url: "https://www.target.com/p/lego-harry-potter-hogwarts-castle-and-grounds-wizarding-building-set-76419/-/A-87830693&",
    source: "Target product page; Koupon Walmart roundup",
    verdict: "STRONG",
    evidence:
      "Target's page lists $136.99 in stock; Koupon lists the same set at $169.99, was-price $169.99.",
    compare: "lego-hogwarts",
    note: "Display model."
  }
];

export const CATEGORIES = [...new Set(DEALS.map((d) => d.category))].sort();
export const STORES = [...new Set(DEALS.map((d) => d.store))].sort();
export const VERDICTS = ["NEW LOW", "STRONG", "ROUTINE", "INFLATED"];
