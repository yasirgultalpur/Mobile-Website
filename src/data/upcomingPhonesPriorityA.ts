import { UpcomingPhone } from '../types/smartphone';

/**
 * Priority A upcoming & newly announced smartphone additions (42 unique entries).
 * Skips 5 existing slugs (apple-iphone-18, redmi-note-18, redmi-note-18-pro,
 * redmi-note-18-pro-max, xiaomi-18-pro) without overwriting existing records.
 * Rumoured and low-confidence entries are flagged noindex and excluded from sitemap.
 * Predicted PKR prices are displayed as "Expected (not official)" with no Offer in JSON-LD.
 */
export const UPCOMING_PHONES_PRIORITY_A: UpcomingPhone[] = [
  {
    "id": "upcoming-apple-iphone-air-2",
    "brand": "Apple",
    "brandSlug": "apple",
    "model": "iPhone Air 2",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "March-April 2027 (expected)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Titanium frame, ~5.4mm thin, IP68 (expected)",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 495,000 – 545,000",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "If imported into Pakistan, buyers should confirm official PTA approval status and current FBR tax charges separately before purchase.",
    "summaryNote": "iPhone Air 2 is tracked ahead of launch with an anticipated window of March-April 2027 (expected). Listed specifications point to a 6.5-inch LTPO Super Retina XDR OLED display, Apple A20 Pro, a ~3,500mAh silicon-anode battery. Expected (not official) Pakistan price outlook: Rs. 495,000 – 545,000.",
    "highlightSpecs": [
      {
        "value": "6.5-inch LTPO Super Retina XDR OLED",
        "level": "Expected"
      },
      {
        "value": "Apple A20 Pro ",
        "level": "Rumoured"
      },
      {
        "value": "Dual 48MP main (f/1.6",
        "level": "Expected"
      },
      {
        "value": "~3,500mAh silicon-anode",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.5-inch LTPO Super Retina XDR OLED, 2736x1260, 1-120Hz ProMotion, 3,000 nits peak (expected, carried over)",
        "level": "Expected"
      },
      "chipset": {
        "value": "Apple A20 Pro (2nm, rumoured, possibly reduced-GPU variant) + Apple C2 modem",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB / 512GB / 1TB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "Dual 48MP main (f/1.6, sensor-shift OIS)",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "48MP ultra-wide (rumoured; fixes Air 1's single-camera weakness)",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "18MP Center Stage (expected)",
        "level": "Expected"
      },
      "battery": {
        "value": "~3,500mAh silicon-anode (rumoured, up from 3,149mAh)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "30W wired, 20W MagSafe/Qi2 wireless (expected; thin body caps charging heat)",
        "level": "Expected"
      },
      "os": {
        "value": "iOS 27 (expected)",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "iPhone Air",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Device and spring-2027 window are well reported; exact month (March vs April), thickness and charging wattage are unconfirmed. No Air 3 is evidenced in 2027-2028 roadmaps.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "9to5mac.com — iPhone Air 2",
          "url": "https://9to5mac.com/2026/12/22/iphone-air-2-is-coming-heres-everything-we-know-so-far/",
          "type": "publication"
        },
        {
          "label": "gizmochina.com — iPhone Air 2",
          "url": "https://www.gizmochina.com/2026/11/25/iphone-air-2-everything-we-know/",
          "type": "publication"
        },
        {
          "label": "geeky-gadgets.com — iPhone Air 2",
          "url": "https://www.geeky-gadgets.com/iphone-air-2-leaks-dual-cameras-a20-pro-spring-2027/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-samsung-galaxy-a18-5g",
    "brand": "Samsung",
    "brandSlug": "samsung",
    "model": "Galaxy A18 5G",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "Early January 2027 (expected)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Plastic body, IP54/IP64 (unconfirmed), side fingerprint",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 104,999 – 119,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Samsung Galaxy A18 5G is tracked ahead of launch with an anticipated window of Early January 2027 (expected). Listed specifications point to a 6.7-inch FHD+ (1080x2340) Super AMOLED display, Snapdragon 4 Gen 6 class, a 5,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 104,999 – 119,999.",
    "highlightSpecs": [
      {
        "value": "6.7-inch FHD+ (1080x2340) Super AMOLED",
        "level": "Rumoured"
      },
      {
        "value": "Snapdragon 4 Gen 6 class ",
        "level": "Rumoured"
      },
      {
        "value": "50MP main (OIS)",
        "level": "Expected"
      },
      {
        "value": "5,000mAh",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.7-inch FHD+ (1080x2340) Super AMOLED, 90Hz, 1,200 nits peak, U-notch (rumoured)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Snapdragon 4 Gen 6 class (SM4875, rumoured)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "4GB / 6GB / 8GB",
        "level": "Expected"
      },
      "storage": {
        "value": "128GB / 256GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "50MP main (OIS)",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "5MP ultra-wide",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "13MP (rumoured)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "5,000mAh (rumoured)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "25W wired (certified), no wireless",
        "level": "Expected"
      },
      "os": {
        "value": "Android 17, One UI 9 (expected)",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Samsung Galaxy A18 4G / Galaxy A17 5G",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Chipset identity unconfirmed (Snapdragon SM4875 leak vs Exynos reports); some placeholder listings claim 6,000mAh/16MP selfie, conflicting with SamMobile-sourced 5,000mAh/13MP.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "sammobile.com — Galaxy A18 5G",
          "url": "https://www.sammobile.com/news/galaxy-a18-5g-battery-charging-speed-certification",
          "type": "publication"
        },
        {
          "label": "phonearena.com — Galaxy A18 5G",
          "url": "https://www.phonearena.com/news/samsungs-next-budget-phone-could-signal-a-much-bigger-change_id185446",
          "type": "publication"
        },
        {
          "label": "justmobile.com.pk — Galaxy A18 5G",
          "url": "https://www.justmobile.com.pk/samsung-galaxy-a18-5g-colours-25w-snapdragon-launch-pakistan/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-samsung-galaxy-s27-pro",
    "brand": "Samsung",
    "brandSlug": "samsung",
    "model": "Galaxy S27 Pro",
    "isSamsungFlagship": true,
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "January-February 2027 (expected)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Aluminium/titanium frame, ~190g, IP68, no S Pen (rumoured)",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 369,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "If imported into Pakistan, buyers should confirm official PTA approval status and current FBR tax charges separately before purchase.",
    "summaryNote": "Samsung Galaxy S27 Pro is tracked ahead of launch with an anticipated window of January-February 2027 (expected). Listed specifications point to a 6.47-inch QHD+ (3120x1440) Dynamic AMOLED 2X M16 OLED display, Snapdragon 8 Elite Gen 6, a ~5,200mAh silicon-carbon battery. Expected (not official) Pakistan price outlook: Rs. 369,999.",
    "highlightSpecs": [
      {
        "value": "6.47-inch QHD+ (3120x1440) Dynamic AMOLED 2X M16 OLED",
        "level": "Rumoured"
      },
      {
        "value": "Snapdragon 8 Elite Gen 6 ",
        "level": "Rumoured"
      },
      {
        "value": "200MP ISOCELL HP6 main (OIS)",
        "level": "Expected"
      },
      {
        "value": "~5,200mAh silicon-carbon",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.47-inch QHD+ (3120x1440) Dynamic AMOLED 2X M16 OLED, 1-120Hz, ~3,000 nits peak, Privacy Display (rumoured)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Snapdragon 8 Elite Gen 6 (2nm) / Exynos 2700 by region (rumoured)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB / 16GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB / 512GB / 1TB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "200MP ISOCELL HP6 main (OIS)",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "50MP ultra-wide",
        "level": "Expected"
      },
      "telephotoCamera": {
        "value": "10MP 3x telephoto (rumoured)",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "16MP autofocus (rumoured)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "~5,200mAh silicon-carbon (5,087mAh rated in filings, rumoured)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "60W wired, 25W Qi2 magnetic wireless (rumoured)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 17, One UI 9.5 (expected)",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "New tier; Galaxy S26 Plus / S26 Ultra class",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Price ordering oddity: WhatMobile expected Rs 369,999 is below its S27 Plus estimate of Rs 384,999 despite Pro sitting above Plus in the lineup; treat both as placeholder estimates.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "timesofindia.indiatimes.com — Galaxy S27 Pro",
          "url": "https://timesofindia.indiatimes.com/technology/mobiles-tabs/samsung-galaxy-s27-series-expected-features-specifications-camera-upgrades-launch-date-and-price/articleshowprint/136127444.cms",
          "type": "publication"
        },
        {
          "label": "geeky-gadgets.com — Galaxy S27 Pro",
          "url": "https://www.geeky-gadgets.com/samsung-galaxy-s27-pro-rumors-3/",
          "type": "publication"
        },
        {
          "label": "techtapreview.com — Galaxy S27 Pro",
          "url": "https://techtapreview.com/galaxy-s27-pro-5-rumored-upgrades-which-are-really-new",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-samsung-galaxy-xcover8-pro-scan",
    "brand": "Samsung",
    "brandSlug": "samsung",
    "model": "Galaxy XCover8 Pro Scan",
    "status": "Rumoured",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "H1 2027 (expected)",
    "expectedLaunchLevel": "Rumoured",
    "pakistanPriceStatus": "Not Announced",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Reinforced corners, IP65/IP68, 2.4m drop, -20 to 50C (rumoured)",
    "specStatus": "Rumored / Partial Specs",
    "hasDetailedSpecs": true,
    "expectedPriceLevel": "Not available yet",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Samsung Galaxy XCover8 Pro Scan is currently rumoured with an indicative window of H1 2027 (expected); hardware details may change. Listed specifications point to a ~6.0-inch FHD+ LCD display, Qualcomm Dragonwing Q-6690 enterprise SoC with on-chip UHF RFID, a 5,000mAh hot-swappable removable battery. Official Pakistan pricing has not been announced yet.",
    "highlightSpecs": [
      {
        "value": "~6.0-inch FHD+ LCD",
        "level": "Rumoured"
      },
      {
        "value": "Qualcomm Dragonwing Q-6690 enterprise SoC with o",
        "level": "Rumoured"
      },
      {
        "value": "50MP main",
        "level": "Rumoured"
      },
      {
        "value": "5,000mAh hot-swappable remov",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "~6.0-inch FHD+ LCD, 800 nits, glove touch (rumoured)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Qualcomm Dragonwing Q-6690 enterprise SoC with on-chip UHF RFID (rumoured)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "8GB",
        "level": "Rumoured"
      },
      "storage": {
        "value": "128GB",
        "level": "Rumoured"
      },
      "mainCamera": {
        "value": "50MP main",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "12MP secondary",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "12MP (rumoured, unconfirmed)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "5,000mAh hot-swappable removable (rumoured)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Charging cradle/dock + USB-C (wattage unconfirmed, ~25W class estimated)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 16, One UI 8.5 test firmware; 8 OS / 10yr security tipped (rumoured)",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Samsung Galaxy XCover7 Pro (enterprise line)",
      "rumoredFields": [
        "status",
        "specs"
      ],
      "expectedFields": [],
      "estimatedFields": [],
      "confidence": "medium",
      "forceNoIndex": true,
      "verificationNote": "No plain XCover8 Pro evidenced; this Scan model is the enterprise variant. Camera roles and charging wattage unconfirmed.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "sammobile.com — Galaxy XCover8 Pro Scan",
          "url": "https://www.sammobile.com/news/galaxy-xcover-8-pro-scan-design-features-revealed",
          "type": "publication"
        },
        {
          "label": "andro-news.com — Galaxy XCover8 Pro Scan",
          "url": "https://andro-news.com/en/samsung-galaxy-xcover-8-pro-scan-clears-fcc/",
          "type": "publication"
        },
        {
          "label": "notebookcheck.net — Galaxy XCover8 Pro Scan",
          "url": "https://www.notebookcheck.net/Samsung-Galaxy-smartphone-leaks-with-10-years-of-updates-and-unusual-features.1481891.0.html",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-google-pixel-11a",
    "brand": "Google Pixel",
    "brandSlug": "google-pixel",
    "model": "Pixel 11a",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "Early 2027 (expected February-March 2027)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "IP68, Gorilla Glass Victus front, plastic/composite back (expected)",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 179,999 – 189,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "If imported into Pakistan, buyers should confirm official PTA approval status and current FBR tax charges separately before purchase.",
    "summaryNote": "Google Pixel 11a is tracked ahead of launch with an anticipated window of Early 2027 (expected February-March 2027). Listed specifications point to a 6.3-inch p-OLED display, Google Tensor G6 + MediaTek M90 modem, a 5,100mAh battery. Expected (not official) Pakistan price outlook: Rs. 179,999 – 189,999.",
    "highlightSpecs": [
      {
        "value": "6.3-inch p-OLED",
        "level": "Rumoured"
      },
      {
        "value": "Google Tensor G6 + MediaTek M90 modem ",
        "level": "Rumoured"
      },
      {
        "value": "48MP main (f/1.7",
        "level": "Expected"
      },
      {
        "value": "5,100mAh",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.3-inch p-OLED, 1080x2424, 60-120Hz, 3,350 nits peak (leaked)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Google Tensor G6 + MediaTek M90 modem (leaked)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "8GB",
        "level": "Expected"
      },
      "storage": {
        "value": "128GB / 256GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "48MP main (f/1.7, OIS)",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "13MP ultra-wide (leaked carry-over)",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "13MP (leaked; some reports 10.5MP)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "5,100mAh (leaked)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "30W wired, 10W wireless (leaked; no magnets)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 17, 7 years updates (expected)",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Google Pixel 10a",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Pakistan price is a grey-import estimate only; Google has no official Pakistan channel, and PTA tax status will affect the final price. Launch month uncertain (Jan vs Feb-Mar 2027). Storage type (UFS 3.1 vs 4.0) and front camera resolution conflict across leaks.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gadgets360.com — Pixel 11a",
          "url": "https://www.gadgets360.com/mobiles/news/google-pixel-11a-upgrade-tensor-g6-hardware-specifications-12427665",
          "type": "publication"
        },
        {
          "label": "mygsm.com.pk — Pixel 11a",
          "url": "https://mygsm.com.pk/posts/262/google-pixel-11a-price-pakistan",
          "type": "publication"
        },
        {
          "label": "androidauthority.com — Pixel 11a",
          "url": "https://www.androidauthority.com/pixel-11a-spec-leak-3688924/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-redmi-note-17-aura-edition",
    "brand": "Redmi",
    "brandSlug": "redmi",
    "model": "Redmi Note 17 Aura Edition",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "5 January 2027 (India)",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Vegan leather back, red/green, IP65/IP66 (leaked)",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 105,000",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Redmi Note 17 Aura Edition is officially announced (5 January 2027 (India)) and tracked here for Pakistan release updates. Listed specifications point to a 6.77-inch curved FHD+ AMOLED display, Snapdragon 6 Gen 3, a 5,800mAh silicon-carbon battery. Expected (not official) Pakistan price outlook: Rs. 105,000.",
    "highlightSpecs": [
      {
        "value": "6.77-inch curved FHD+ AMOLED",
        "level": "Rumoured"
      },
      {
        "value": "Snapdragon 6 Gen 3 ",
        "level": "Rumoured"
      },
      {
        "value": "108MP OIS main",
        "level": "Officially Announced"
      },
      {
        "value": "5,800mAh silicon-carbon",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.77-inch curved FHD+ AMOLED, 120Hz, 3,200 nits (leaked)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Snapdragon 6 Gen 3 (leaked)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "6GB / 8GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "128GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "108MP OIS main",
        "level": "Officially Announced"
      },
      "ultrawideCamera": {
        "value": "8MP ultrawide (leaked; 108MP confirmed in renders)",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "20MP (leaked)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "5,800mAh silicon-carbon (leaked)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "45W wired, 18W reverse (leaked)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 16, HyperOS 3 (leaked)",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Redmi Note 15 SE / Note 17",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Pakistan availability not confirmed.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gadgets360.com — Redmi Note 17 Aura Edition",
          "url": "https://www.gadgets360.com/mobiles/news/redmi-note-17-aura-edition-india-launch-date-design-amazon-12498340",
          "type": "publication"
        },
        {
          "label": "propakistani.pk — Redmi Note 17 Aura Edition",
          "url": "https://propakistani.pk/2026/12/23/xiaomis-next-redmi-phone-could-outshine-the-pro-but-at-a-cost/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-redmi-a8-pro",
    "brand": "Redmi",
    "brandSlug": "redmi",
    "model": "Redmi A8 Pro",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "11 January 2027 (India, confirmed); Pakistan launch not announced",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Black, green (leaf pattern) and purple/pink (marble pattern) colour options (confirmed in teasers; exact third colour name varies by report)",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 45,000 – 55,000",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Redmi A8 Pro is officially announced (11 January 2027 (India, confirmed); Pakistan launch not announced) and tracked here for Pakistan release updates. Listed specifications point to a Not announced yet (official reveal scheduled 6 January 2027) display, Qualcomm Snapdragon, a Not announced yet battery. Expected (not official) Pakistan price outlook: Rs. 45,000 – 55,000.",
    "highlightSpecs": [
      {
        "value": "Not announced yet (official reveal scheduled 6 January 2",
        "level": "Officially Announced"
      },
      {
        "value": "Qualcomm Snapdragon ",
        "level": "Officially Announced"
      },
      {
        "value": "Single 50MP AI rear camera (confirmed in officia",
        "level": "Officially Announced"
      },
      {
        "value": "Not announced yet",
        "level": "Officially Announced"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Not announced yet (official reveal scheduled 6 January 2027); predecessor Redmi A7 Pro 5G: 6.9-inch HD+ LCD 120Hz. Unofficial listings claim 6.9-inch HD+ (unconfirmed)",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon (confirmed by Xiaomi; exact model to be named 30 December 2026). Unofficial listings claim Snapdragon 4 Gen 5 (unconfirmed). NOTE: replaces Unisoc T8300 of predecessor - earlier estimated Unisoc spec was wrong",
        "level": "Officially Announced"
      },
      "ram": {
        "value": "Not available yet",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "Not available yet",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "Single 50MP AI rear camera (confirmed in official teasers)",
        "level": "Officially Announced"
      },
      "ultrawideCamera": {
        "value": "Not available yet",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "Not available yet",
        "level": "Not available yet"
      },
      "battery": {
        "value": "Not announced yet (official reveal 1 January 2027); predecessor 6,300mAh. Unofficial listings claim 7,900mAh (unconfirmed)",
        "level": "Officially Announced"
      },
      "charging": {
        "value": "Not announced yet; unofficial listings claim 45W (unconfirmed)",
        "level": "Officially Announced"
      },
      "os": {
        "value": "Android with HyperOS (expected; version not announced)",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Redmi A7 Pro",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "verificationNote": "Corrected 2026-12-29: was 'expected Feb-Jun 2027' with estimated Unisoc/FHD+ specs; Xiaomi India announced 28 Dec 2026 launch 11 Jan 2027, Snapdragon chip, 50MP single camera. India price not announced (predecessor A7 Pro 5G launched INR 11,499-12,499, now listed INR 15,999). Pakistan price range Rs 45,000-55,000 kept as labelled estimate only. Update after each staged reveal.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gadgets360.com — Redmi A8 Pro",
          "url": "https://www.gadgets360.com/mobiles/news/redmi-a8-pro-india-launch-date-announced-design-specifications-features-12520664",
          "type": "publication"
        },
        {
          "label": "notebookcheck.net — Redmi A8 Pro",
          "url": "https://www.notebookcheck.net/New-budget-5G-smartphone-with-Snapdragon-processor-and-50-MP-camera-gets-launch-date.1490081.0.html",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-oneplus-16r",
    "brand": "OnePlus",
    "brandSlug": "oneplus",
    "model": "16R",
    "status": "Rumoured",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "December 2026 - Q1 2027 (India first)",
    "expectedLaunchLevel": "Rumoured",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Metal frame, IP69K, ultrasonic in-display fingerprint, IR blaster (leaked)",
    "specStatus": "Rumored / Partial Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 175,000 – 210,000",
    "expectedPriceLevel": "Rumored",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "If imported into Pakistan, buyers should confirm official PTA approval status and current FBR tax charges separately before purchase.",
    "summaryNote": "OnePlus 16R is currently rumoured with an indicative window of December 2026 - Q1 2027 (India first); hardware details may change. Listed specifications point to a 6.83-inch flat LTPO OLED display, Qualcomm Snapdragon 8 Gen 5, a 8,700mAh silicon-carbon battery. Expected (not official) Pakistan price outlook: Rs. 175,000 – 210,000.",
    "highlightSpecs": [
      {
        "value": "6.83-inch flat LTPO OLED",
        "level": "Rumoured"
      },
      {
        "value": "Qualcomm Snapdragon 8 Gen 5 ",
        "level": "Rumoured"
      },
      {
        "value": "200MP Samsung ISOCELL HP5 main",
        "level": "Rumoured"
      },
      {
        "value": "8,700mAh silicon-carbon",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.83-inch flat LTPO OLED, 1.5K 1272 x 2772, 185Hz, 4,500 nits peak (leaked)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 8 Gen 5 (leaked)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB / 16GB",
        "level": "Rumoured"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Rumoured"
      },
      "mainCamera": {
        "value": "200MP Samsung ISOCELL HP5 main, OIS",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "8MP ultrawide (leaked); earlier triple-50MP leak conflicts",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "16MP (Estimated)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "8,700mAh silicon-carbon (leaked); 9,000mAh in China Turbo 7 Pro",
        "level": "Rumoured"
      },
      "charging": {
        "value": "100W SUPERVOOC wired, 10W reverse wired (leaked)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 17, OxygenOS 17 global / ColorOS 17 China (leaked)",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "OnePlus 15R",
      "rumoredFields": [
        "status",
        "specs"
      ],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "forceNoIndex": true,
      "verificationNote": "OnePlus has no official Pakistan channel; any Pakistan price is a grey-import/kit estimate only, with no official warranty. Rebadge identity unconfirmed; camera leak conflicts with earlier triple-50MP report.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "technosports.co.in — 16R",
          "url": "https://technosports.co.in/oneplus-16r-bis-cph2945/",
          "type": "publication"
        },
        {
          "label": "mobile.androidauthority.com — 16R",
          "url": "https://mobile.androidauthority.com/oneplus-16r-specs-firmware-leak-3748480/",
          "type": "publication"
        },
        {
          "label": "gadgets360.com — 16R",
          "url": "https://www.gadgets360.com/mobiles/news/oneplus-16r-turbo-7-pro-realme-17-ultra-could-share-hardware-leak-12483867/amp",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-oneplus-nord-7",
    "brand": "OnePlus",
    "brandSlug": "oneplus",
    "model": "Nord 7",
    "status": "Rumoured",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "Spring 2027",
    "expectedLaunchLevel": "Rumoured",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Glass back, IP65, optical in-display fingerprint, vertical RGB light strip in camera module (leaked)",
    "specStatus": "Rumored / Partial Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 181,999",
    "expectedPriceLevel": "Rumored",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "If imported into Pakistan, buyers should confirm official PTA approval status and current FBR tax charges separately before purchase.",
    "summaryNote": "OnePlus Nord 7 is currently rumoured with an indicative window of Spring 2027; hardware details may change. Listed specifications point to a 6.78-inch flat Super AMOLED display, MediaTek Dimensity 8500, a 9,000mAh silicon-carbon battery. Expected (not official) Pakistan price outlook: Rs. 181,999.",
    "highlightSpecs": [
      {
        "value": "6.78-inch flat Super AMOLED",
        "level": "Rumoured"
      },
      {
        "value": "MediaTek Dimensity 8500 ",
        "level": "Rumoured"
      },
      {
        "value": "50MP main",
        "level": "Rumoured"
      },
      {
        "value": "9,000mAh silicon-carbon",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.78-inch flat Super AMOLED, 1.5K 1272 x 2800, 144Hz, 3,600 nits peak; 144Hz (leaked), size/resolution/nits (Estimated)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "MediaTek Dimensity 8500 (leaked)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "8GB / 12GB",
        "level": "Rumoured"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Rumoured"
      },
      "mainCamera": {
        "value": "50MP main, OIS",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "8MP ultrawide (Estimated); dual-camera design (leaked)",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "50MP (Estimated)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "9,000mAh silicon-carbon (leaked)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "80W SUPERVOOC wired (leaked)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 17, OxygenOS 17 global / ColorOS 17 China (Estimated)",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "OnePlus Nord 6",
      "rumoredFields": [
        "status",
        "specs"
      ],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "forceNoIndex": true,
      "verificationNote": "OnePlus has no official Pakistan channel; any Pakistan price is a grey-import/kit estimate only, with no official warranty. Live-image leak 24 Nov 2026; only chip/display-rate/battery/charging leaked, rest expected.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "mobile.androidauthority.com — Nord 7",
          "url": "https://mobile.androidauthority.com/oneplus-nord-7-leak-3739177/",
          "type": "publication"
        },
        {
          "label": "notebookcheck.net — Nord 7",
          "url": "https://www.notebookcheck.net/OnePlus-Nord-7-leaks-with-9-000-mAh-battery-RGB-lighting-and-two-downgrades.1459140.0.html",
          "type": "publication"
        },
        {
          "label": "whichmobile.pk — Nord 7",
          "url": "https://www.whichmobile.pk/oneplus/oneplus-nord-7",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-oppo-a7-pro-max",
    "brand": "Oppo",
    "brandSlug": "oppo",
    "model": "A7 Pro Max",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "Announced globally August 2026; Pakistan launch unconfirmed",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "IP66/IP68/IP69/IP69K, drop-resistant",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 94,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Oppo A7 Pro Max is officially announced (Announced globally August 2026; Pakistan launch unconfirmed) and tracked here for Pakistan release updates. Listed specifications point to a 6.78-inch AMOLED display, Snapdragon 4 Gen 5, a 10,000mAh silicon-carbon battery. Expected (not official) Pakistan price outlook: Rs. 94,999.",
    "highlightSpecs": [
      {
        "value": "6.78-inch AMOLED",
        "level": "Officially Announced"
      },
      {
        "value": "Snapdragon 4 Gen 5",
        "level": "Officially Announced"
      },
      {
        "value": "50MP main (OIS)",
        "level": "Officially Announced"
      },
      {
        "value": "10,000mAh silicon-carbon",
        "level": "Officially Announced"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.78-inch AMOLED, 1272 x 2772, 120Hz",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "Snapdragon 4 Gen 5",
        "level": "Officially Announced"
      },
      "ram": {
        "value": "8GB / 12GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "128GB / 256GB / 512GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "50MP main (OIS)",
        "level": "Officially Announced"
      },
      "ultrawideCamera": {
        "value": "2MP secondary",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "50MP ultrawide selfie",
        "level": "Officially Announced"
      },
      "battery": {
        "value": "10,000mAh silicon-carbon",
        "level": "Officially Announced"
      },
      "charging": {
        "value": "80W wired, 27W reverse wired",
        "level": "Officially Announced"
      },
      "os": {
        "value": "Android 16 / ColorOS 16 expected",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Oppo A7 Pro",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "verificationNote": "Oppo sells A/Reno officially in Pakistan, but this model has no confirmed PK launch; PTA status unconfirmed.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "mymobile.com.pk — A7 Pro Max",
          "url": "https://mymobile.com.pk/oppo/oppo-a7-pro-max-5g",
          "type": "publication"
        },
        {
          "label": "propakistani.pk — A7 Pro Max",
          "url": "https://propakistani.pk/2026/08/05/oppo-a7-pro-max-launched-with-the-brands-biggest-battery-ever/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-oppo-find-n7",
    "brand": "Oppo",
    "brandSlug": "oppo",
    "model": "Find N7",
    "status": "Rumoured",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "February - March 2027 (after Chinese New Year)",
    "expectedLaunchLevel": "Rumoured",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Wide book-style foldable, horizontal camera bar, near-invisible-crease hinge, 4.2mm unfolded / 8.7mm folded, 232g, IPX8/IPX9 (leaked design; dimensions estimated)",
    "specStatus": "Rumored / Partial Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 430,000 – 510,000",
    "expectedPriceLevel": "Rumored",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Oppo Find N7 is currently rumoured with an indicative window of February - March 2027 (after Chinese New Year); hardware details may change. Listed specifications point to a 7.6-inch wide foldable LTPO AMOLED inner display display, Snapdragon 8 Elite Gen 6, 2nm, a 6,500mAh silicon-carbon battery. Expected (not official) Pakistan price outlook: Rs. 430,000 – 510,000.",
    "highlightSpecs": [
      {
        "value": "7.6-inch wide foldable LTPO AMOLED inner display",
        "level": "Rumoured"
      },
      {
        "value": "Snapdragon 8 Elite Gen 6, 2nm ",
        "level": "Rumoured"
      },
      {
        "value": "200MP Hasselblad main",
        "level": "Rumoured"
      },
      {
        "value": "6,500mAh silicon-carbon",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "7.6-inch wide foldable LTPO AMOLED inner display, 2480 x 2200, 1-120Hz, 4,000 nits peak + 5.5-inch LTPO AMOLED cover display, 1600 x 1400, 1-120Hz, 3,600 nits peak (leaked sizes; resolution/nits estimated)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Snapdragon 8 Elite Gen 6, 2nm (leaked)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB / 16GB",
        "level": "Rumoured"
      },
      "storage": {
        "value": "256GB / 512GB / 1TB",
        "level": "Rumoured"
      },
      "mainCamera": {
        "value": "200MP Hasselblad main, f/1.6, OIS",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide, f/2.0, autofocus",
        "level": "Rumoured"
      },
      "telephotoCamera": {
        "value": "50MP periscope telephoto, 3x optical zoom, f/2.6, OIS",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "20MP inner selfie camera + 20MP cover selfie camera (estimated gap-fill)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "6,500mAh silicon-carbon (leaked)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "80W SUPERVOOC wired + 50W wireless + 10W reverse wireless (leaked)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 17 / ColorOS 17 (estimated)",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Oppo Find N6",
      "rumoredFields": [
        "status",
        "specs"
      ],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "forceNoIndex": true,
      "verificationNote": "Oppo A/Reno sell officially in Pakistan; Find models only occasionally, so PK launch is not guaranteed.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "phonearena.com — Find N7",
          "url": "https://www.phonearena.com/news/oppo-find-n7-release-window_id185769",
          "type": "publication"
        },
        {
          "label": "gadgets360.com — Find N7",
          "url": "https://www.gadgets360.com/mobiles/news/oppo-find-n7-launch-timeline-wide-flagship-smartphone-pocket-gimbal-camera-leak-weibo-12497883",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-oppo-reno-18-pro-5g",
    "brand": "Oppo",
    "brandSlug": "oppo",
    "model": "Reno 18 Pro 5G",
    "status": "Rumoured",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "H1 2027 (China; May-June tipped)",
    "expectedLaunchLevel": "Rumoured",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Metal frame, 7.5mm, 194g, IP68/IP69 (leaked; dimensions estimated)",
    "specStatus": "Rumored / Partial Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 185,000 – 215,000",
    "expectedPriceLevel": "Rumored",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Oppo Reno 18 Pro 5G is currently rumoured with an indicative window of H1 2027 (China; May-June tipped); hardware details may change. Listed specifications point to a 6.35-inch compact wide 16:9 LTPO AMOLED display, MediaTek Dimensity 8600, 3nm, a 7,250mAh silicon-carbon battery. Expected (not official) Pakistan price outlook: Rs. 185,000 – 215,000.",
    "highlightSpecs": [
      {
        "value": "6.35-inch compact wide 16:9 LTPO AMOLED",
        "level": "Rumoured"
      },
      {
        "value": "MediaTek Dimensity 8600, 3nm ",
        "level": "Rumoured"
      },
      {
        "value": "200MP main",
        "level": "Rumoured"
      },
      {
        "value": "7,250mAh silicon-carbon",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.35-inch compact wide 16:9 LTPO AMOLED, 2560 x 1440, 1-120Hz, 3,600 nits peak (leaked size/format; resolution/nits estimated)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "MediaTek Dimensity 8600, 3nm (leaked)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB / 16GB",
        "level": "Rumoured"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Rumoured"
      },
      "mainCamera": {
        "value": "200MP main, f/1.6, gimbal-style OIS",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide, f/2.0, autofocus (leaked)",
        "level": "Rumoured"
      },
      "telephotoCamera": {
        "value": "50MP periscope telephoto, 3x optical zoom, f/2.6, OIS",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "68MP square 1:1 selfie camera, f/2.2, autofocus (leaked)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "7,250mAh silicon-carbon (estimated gap-fill, compact-body tier below Reno 18)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "80W SUPERVOOC wired (estimated)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 17 / ColorOS 17 (estimated)",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Oppo Reno 17 Pro 5G",
      "rumoredFields": [
        "status",
        "specs"
      ],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "forceNoIndex": true,
      "verificationNote": "Oppo Reno sells officially in Pakistan, but Pro models may stay China-only.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "digit.in — Reno 18 Pro 5G",
          "url": "https://www.digit.in/news/mobile-phones/oppo-reno-18-pro-specs-leaked-ahead-of-oppo-reno-17-series-launch-here-is-what-to-expect-from-the-phone.html/amp/",
          "type": "publication"
        },
        {
          "label": "mymobileindia.com — Reno 18 Pro 5G",
          "url": "https://www.mymobileindia.com/oppo-reno-18-widescreen-tipped-with-200mp-camera-and-6-35-inch-169-display/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-vivo-x500-fe",
    "brand": "Vivo",
    "brandSlug": "vivo",
    "model": "X500 FE",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "January to early 2027 (certified Nov-Dec 2026; Pakistan unconfirmed)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Leaked/rumoured (unconfirmed): 7.99mm, 191g, metal frame, IP68/IP69",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 199,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Vivo X500 FE is tracked ahead of launch with an anticipated window of January to early 2027 (certified Nov-Dec 2026; Pakistan unconfirmed). Listed specifications point to a Leaked/rumoured (unconfirmed): 6.31-inch LTPO AMOLED display, Leaked/rumoured, a Leaked/rumoured battery. Expected (not official) Pakistan price outlook: Rs. 199,999.",
    "highlightSpecs": [
      {
        "value": "Leaked/rumoured (unconfirmed): 6.31-inch LTPO AMOLED",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured ",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured (unconfirmed): 50MP Sony IMX921 ",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Leaked/rumoured (unconfirmed): 6.31-inch LTPO AMOLED, 1216x2640, 120Hz, 4,500 nits peak",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Leaked/rumoured (unconfirmed): Snapdragon 8 Gen 5",
        "level": "Rumoured"
      },
      "ram": {
        "value": "8GB / 12GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "Leaked/rumoured (unconfirmed): 50MP Sony IMX921 main OIS",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "8MP ultrawide, ZEISS optics",
        "level": "Expected"
      },
      "telephotoCamera": {
        "value": "50MP Sony IMX882 periscope telephoto 3x OIS",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "Leaked/rumoured (unconfirmed): 50MP autofocus",
        "level": "Rumoured"
      },
      "battery": {
        "value": "Leaked/rumoured (unconfirmed): 6,500mAh silicon-carbon",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Leaked/rumoured (unconfirmed): 90W FlashCharge wired, 40W wireless",
        "level": "Rumoured"
      },
      "os": {
        "value": "Leaked/rumoured (unconfirmed): Android 17 with OriginOS 7 (global: Funtouch OS 17)",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Vivo X300 FE",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Existence/window high from certifications; specs/PK price lower. Tracker placeholder specs conflict - do not present as confirmed.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "m.gsmarena.com — X500 FE",
          "url": "https://m.gsmarena.com/vivo_x500_fe_and_v80_fe_pick_up_more_certifications_ahead_of_launch-news-75334.php",
          "type": "publication"
        },
        {
          "label": "gadgets360.com — X500 FE",
          "url": "https://www.gadgets360.com/mobiles/news/vivo-x500-fe-oppo-a7-redmi-pad-3-4g-sirim-listing-expected-launch-12378753",
          "type": "publication"
        },
        {
          "label": "phonebolee.com — X500 FE",
          "url": "https://phonebolee.com/Vivo-X500-FE-Price-in-Pakistan/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-vivo-x500-ultra",
    "brand": "Vivo",
    "brandSlug": "vivo",
    "model": "X500 Ultra",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "March-April 2027, China first (Vivo VP window); Pakistan unconfirmed",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Leaked/rumoured (unconfirmed): 8.4mm, 225g, metal frame, IP68/IP69",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 364,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Vivo X500 Ultra is tracked ahead of launch with an anticipated window of March-April 2027, China first (Vivo VP window); Pakistan unconfirmed. Listed specifications point to a Leaked/rumoured (unconfirmed): 6.85-inch flat BOE LTPO AMOLED display, Leaked/rumoured, a Leaked/rumoured battery. Expected (not official) Pakistan price outlook: Rs. 364,999.",
    "highlightSpecs": [
      {
        "value": "Leaked/rumoured (unconfirmed): 6.85-inch flat BOE LTPO A",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured ",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured (unconfirmed): 50MP Sony LYT-L91",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Leaked/rumoured (unconfirmed): 6.85-inch flat BOE LTPO AMOLED, 1440x3168, 144Hz, 5,000 nits peak",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Leaked/rumoured (unconfirmed): Snapdragon 8 Elite Extreme Gen 6",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB / 16GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB / 512GB / 1TB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "Leaked/rumoured (unconfirmed): 50MP Sony LYT-L910 main OIS 35mm LOFIC",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide",
        "level": "Expected"
      },
      "telephotoCamera": {
        "value": "200MP periscope telephoto 3.7x OIS, ZEISS APO optics",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "Leaked/rumoured (unconfirmed): 50MP autofocus",
        "level": "Rumoured"
      },
      "battery": {
        "value": "Leaked/rumoured (unconfirmed): 7,500mAh silicon-carbon",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Leaked/rumoured (unconfirmed): 120W FlashCharge wired, 50W wireless",
        "level": "Rumoured"
      },
      "os": {
        "value": "Leaked/rumoured (unconfirmed): Android 17 with OriginOS 7",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Vivo X300 Ultra",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Window high (Vivo-stated); specs leaked only, battery/camera conflict. PK likely import-led.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gizmochina.com — X500 Ultra",
          "url": "https://www.gizmochina.com/2026/11/26/vivo-x500-ultra-everything-we-know-about-vivos-next-camera-flagship/",
          "type": "publication"
        },
        {
          "label": "91mobiles.com — X500 Ultra",
          "url": "https://www.91mobiles.com/hub/vivo-x500-ultra-global-launch-eec-certification/",
          "type": "publication"
        },
        {
          "label": "justmobile.com.pk — X500 Ultra",
          "url": "https://www.justmobile.com.pk/phone/vivo-x500-ultra/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-vivo-x500s",
    "brand": "Vivo",
    "brandSlug": "vivo",
    "model": "X500s",
    "status": "Rumoured",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "March-April 2027, China (leaked, alongside X500 Ultra); Pakistan unconfirmed",
    "expectedLaunchLevel": "Rumoured",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Leaked/rumoured (unconfirmed): 8.1mm, 218g, metal mid-frame, IP68/IP69, circle-plus-matrix camera layout",
    "specStatus": "Rumored / Partial Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 224,999",
    "expectedPriceLevel": "Rumored",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Vivo X500s is currently rumoured with an indicative window of March-April 2027, China (leaked, alongside X500 Ultra); Pakistan unconfirmed; hardware details may change. Listed specifications point to a Leaked/rumoured (unconfirmed): 6.85-inch flat BOE LTPO OLED display, Leaked/rumoured, a Leaked/rumoured battery. Expected (not official) Pakistan price outlook: Rs. 224,999.",
    "highlightSpecs": [
      {
        "value": "Leaked/rumoured (unconfirmed): 6.85-inch flat BOE LTPO O",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured ",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured (unconfirmed): 50MP Sony LYT-828",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Leaked/rumoured (unconfirmed): 6.85-inch flat BOE LTPO OLED, 1260x2800, 144Hz, 5,000 nits peak",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Leaked/rumoured (unconfirmed): MediaTek Dimensity 9600 Pro",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB / 16GB",
        "level": "Rumoured"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Rumoured"
      },
      "mainCamera": {
        "value": "Leaked/rumoured (unconfirmed): 50MP Sony LYT-828 main OIS",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide",
        "level": "Rumoured"
      },
      "telephotoCamera": {
        "value": "64MP Sony LYT-610 periscope telephoto 3x OIS with telemacro, ZEISS optics",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "Leaked/rumoured (unconfirmed): 50MP autofocus",
        "level": "Rumoured"
      },
      "battery": {
        "value": "Leaked/rumoured (unconfirmed): 8,000mAh silicon-carbon",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Leaked/rumoured (unconfirmed): 90W FlashCharge wired, 40W wireless",
        "level": "Rumoured"
      },
      "os": {
        "value": "Leaked/rumoured (unconfirmed): Android 17 with OriginOS 7",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Vivo X300s",
      "rumoredFields": [
        "status",
        "specs"
      ],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "forceNoIndex": true,
      "verificationNote": "Single tipster chain (DCS engineering sample). Zeiss branding unconfirmed.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gadgets360.com — X500s",
          "url": "https://www.gadgets360.com/mobiles/news/vivo-x500s-design-expected-new-rear-camera-layout-features-weibo-leak-12478861/amp",
          "type": "publication"
        },
        {
          "label": "gizmochina.com — X500s",
          "url": "https://www.gizmochina.com/2026/12/17/vivo-x500s-design-leak-reveals-flat-2k-display-and-new-rear-camera-layout/",
          "type": "publication"
        },
        {
          "label": "pricepk.asia — X500s",
          "url": "https://pricepk.asia/vivo-x500s-price-in-pakistan/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-realme-17-ultra",
    "brand": "Realme",
    "brandSlug": "realme",
    "model": "17 Ultra",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "January 2027, India confirmed; Pakistan unconfirmed",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Leaked/rumoured (unconfirmed): all-metal body, built-in cooling fan and gaming chip reported",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 279,999 – 319,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Realme 17 Ultra is officially announced (January 2027, India confirmed; Pakistan unconfirmed) and tracked here for Pakistan release updates. Listed specifications point to a Leaked/rumoured (unconfirmed): 6.78-inch flat OLED display, Leaked/rumoured, a Leaked/rumoured battery. Expected (not official) Pakistan price outlook: Rs. 279,999 – 319,999. Regional variants and final Pakistan availability remain subject to confirmation.",
    "highlightSpecs": [
      {
        "value": "Leaked/rumoured (unconfirmed): 6.78-inch flat OLED",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured ",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured (unconfirmed): 200MP Samsung ISO",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/rumoured",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Leaked/rumoured (unconfirmed): 6.78-inch flat OLED, 1.5K, 165Hz (185Hz gaming reported)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Leaked/rumoured (unconfirmed): Snapdragon 8 Gen 5 (Geekbench-linked RMX5341/RMX5343)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "Leaked/rumoured (unconfirmed): 200MP Samsung ISOCELL HP5 main OIS",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "ultrawide (ultrawide presence disputed)",
        "level": "Officially Announced"
      },
      "telephotoCamera": {
        "value": "50MP periscope telephoto 3.5x",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "Leaked/rumoured (unconfirmed): 50MP, 4K 60fps reported",
        "level": "Rumoured"
      },
      "battery": {
        "value": "Leaked/rumoured (unconfirmed): 8,700mAh or 9,000mAh silicon-carbon (reports conflict)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Leaked/rumoured (unconfirmed): 100W wired; wireless reportedly absent due to metal back",
        "level": "Rumoured"
      },
      "os": {
        "value": "Leaked/rumoured (unconfirmed): Android 17 with ColorOS 17",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Realme 16 Pro Plus (numbered top model; GT reportedly paused)",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Existence/India window high; specs leaked, battery/ultrawide conflict. May be renamed 17 Pro Plus identity.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gsmarena.com — 17 Ultra",
          "url": "https://www.gsmarena.com/realme_17_ultra_will_have_a_very_special_case-news-76041.php",
          "type": "publication"
        },
        {
          "label": "notebookcheck.net — 17 Ultra",
          "url": "https://www.notebookcheck.net/Realme-17-Ultra-said-to-feature-all-metal-body-200-MP-camera-and-9-000-mAh-battery.1463248.0.html",
          "type": "publication"
        },
        {
          "label": "gadgets.beebom.com — 17 Ultra",
          "url": "https://gadgets.beebom.com/mobile/realme-17-ultra",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-motorola-razr-flex-27",
    "brand": "Motorola",
    "brandSlug": "motorola",
    "model": "Razr Flex 27",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "6 January 2027 (CES 2027)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Book-style foldable; Pantone Coriander / Dark Botanical (leaked)",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 499,999 – 549,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "If imported into Pakistan, buyers should confirm official PTA approval status and current FBR tax charges separately before purchase.",
    "summaryNote": "Motorola Razr Flex 27 is tracked ahead of launch with an anticipated window of 6 January 2027 (CES 2027). Listed specifications point to a 6.92-inch LTPO AMOLED inner display, Qualcomm Snapdragon 8 Gen 5 Advanced, a 5,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 499,999 – 549,999.",
    "highlightSpecs": [
      {
        "value": "6.92-inch LTPO AMOLED inner",
        "level": "Rumoured"
      },
      {
        "value": "Qualcomm Snapdragon 8 Gen 5 Advanced ",
        "level": "Rumoured"
      },
      {
        "value": "50MP main (Sony LYT-910 LOFIC",
        "level": "Rumoured"
      },
      {
        "value": "5,000mAh",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.92-inch LTPO AMOLED inner, 2364 x 1728, 165Hz; 4.97-inch cover OLED, 1736 x 1140, up to 7,000 nits (leaked)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 8 Gen 5 Advanced (SM8845 Pro, unannounced variant; leaked/certification)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "50MP main (Sony LYT-910 LOFIC, f/1.68, OIS, leaked)",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide/macro (f/2.0, leaked)",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "32MP cover + 32MP inner (leaked)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "5,000mAh (leaked)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "60W wired, 30W wireless (leaked)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 17 (expected)",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Motorola Razr Fold (2026)",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Alias Razr Flex 2027. Model XT2761 in certification reports. Price converted from leaked EU/US pricing; no Pakistan price announced.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "notebookcheck.net — Razr Flex 27",
          "url": "https://www.notebookcheck.net/Motorola-Razr-Flex-27-makes-a-surprising-chipset-choice-with-an-unannounced-Snapdragon-chip.1482241.0.html",
          "type": "publication"
        },
        {
          "label": "notebookcheck.net — Razr Flex 27",
          "url": "https://www.notebookcheck.net/Motorola-Razr-Flex-27-mini-foldable-appears-in-major-leak-with-huge-LOFIC-camera-sensor.1480049.0.html",
          "type": "publication"
        },
        {
          "label": "gadgets360.com — Razr Flex 27",
          "url": "https://www.gadgets360.com/mobiles/news/motorola-razr-flex-27-price-leak-features-expected-launch-report-12492655",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-motorola-razr-27",
    "brand": "Motorola",
    "brandSlug": "motorola",
    "model": "Razr 27",
    "status": "Rumoured",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "January-spring 2027 (expected)",
    "expectedLaunchLevel": "Rumoured",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Flip foldable, ~195g, 14.6mm closed (leaked); IPX8/IPX9 + IP4X (leaked)",
    "specStatus": "Rumored / Partial Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 239,999 – 279,999",
    "expectedPriceLevel": "Rumored",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "If imported into Pakistan, buyers should confirm official PTA approval status and current FBR tax charges separately before purchase.",
    "summaryNote": "Motorola Razr 27 is currently rumoured with an indicative window of January-spring 2027 (expected); hardware details may change. Listed specifications point to a 6.9-inch OLED inner display, MediaTek Dimensity 7550X, a 5,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 239,999 – 279,999.",
    "highlightSpecs": [
      {
        "value": "6.9-inch OLED inner",
        "level": "Rumoured"
      },
      {
        "value": "MediaTek Dimensity 7550X ",
        "level": "Rumoured"
      },
      {
        "value": "Dual 50MP main",
        "level": "Rumoured"
      },
      {
        "value": "5,000mAh",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.9-inch OLED inner, 2640 x 1080, 144Hz, HDR10+; 4.0-inch OLED cover, 1272 x 1080, 120Hz (leaked)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "MediaTek Dimensity 7550X (leaked, unannounced)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "8GB",
        "level": "Rumoured"
      },
      "storage": {
        "value": "256GB",
        "level": "Rumoured"
      },
      "mainCamera": {
        "value": "Dual 50MP main",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide (leaked; one report said 13MP ultrawide)",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "32MP (leaked)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "5,000mAh (leaked)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "45W wired, 15W wireless (leaked)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 17 (leaked)",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Motorola Razr 70",
      "rumoredFields": [
        "status",
        "specs"
      ],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "forceNoIndex": true,
      "verificationNote": "Aliases Razr 2027 / Razr 80. Timing conflicts: Jan 2027 leak vs spring/Q2 expectation.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "mymobileindia.com — Razr 27",
          "url": "https://www.mymobileindia.com/motorola-razr-27-name-confirmed-via-tdra-listing-key-specs-leaked/",
          "type": "publication"
        },
        {
          "label": "notebookcheck.net — Razr 27",
          "url": "https://www.notebookcheck.net/Motorola-Razr-2027-full-spec-sheet-leaks-arriving-much-earlier-than-expected-with-key-upgrade.1459124.0.html",
          "type": "publication"
        },
        {
          "label": "smartphones.gadgethacks.com — Razr 27",
          "url": "https://smartphones.gadgethacks.com/news/motorola-razr-2027-release-date-leak-specs-vs-fcc-facts/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-motorola-moto-g88",
    "brand": "Motorola",
    "brandSlug": "motorola",
    "model": "Moto G88",
    "status": "Rumoured",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "April-May 2027 (expected)",
    "expectedLaunchLevel": "Rumoured",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "164.74 x 76.64 x 8.64mm, 202g; IP66/IP68/IP69, MIL-STD-810H (leaked)",
    "specStatus": "Rumored / Partial Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 119,999 – 144,999",
    "expectedPriceLevel": "Rumored",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "If imported into Pakistan, buyers should confirm official PTA approval status and current FBR tax charges separately before purchase.",
    "summaryNote": "Motorola Moto G88 is currently rumoured with an indicative window of April-May 2027 (expected); hardware details may change. Listed specifications point to a 6.83-inch Extreme AMOLED display, Qualcomm Snapdragon 6 Gen 5, a 6,500mAh battery. Expected (not official) Pakistan price outlook: Rs. 119,999 – 144,999.",
    "highlightSpecs": [
      {
        "value": "6.83-inch Extreme AMOLED",
        "level": "Rumoured"
      },
      {
        "value": "Qualcomm Snapdragon 6 Gen 5 ",
        "level": "Rumoured"
      },
      {
        "value": "50MP Sony LYT-710 main",
        "level": "Rumoured"
      },
      {
        "value": "6,500mAh",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.83-inch Extreme AMOLED, 1260 x 2800, 144Hz, up to 7,000 nits, Gorilla Glass 7i (leaked)",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 6 Gen 5 (leaked)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "4GB / 6GB",
        "level": "Rumoured"
      },
      "storage": {
        "value": "128GB / 256GB",
        "level": "Rumoured"
      },
      "mainCamera": {
        "value": "50MP Sony LYT-710 main, OIS",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "8MP ultrawide (leaked)",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "50MP (leaked)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "6,500mAh (leaked)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "45W TurboPower wired (leaked)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Android 17 with Hello UI (leaked)",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Motorola Moto G86 / Moto G87 class",
      "rumoredFields": [
        "status",
        "specs"
      ],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "forceNoIndex": true,
      "verificationNote": "Reports say it succeeds Moto G87 (parent listed G86/G77 class).",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gsmarena.com — Moto G88",
          "url": "https://www.gsmarena.com/moto_g88s_complete_specs_and_colors_revealed_in_new_leak-news-76045.php",
          "type": "publication"
        },
        {
          "label": "91mobiles.com — Moto G88",
          "url": "https://www.91mobiles.com/hub/moto-g88-specifications-design-leaked/",
          "type": "publication"
        },
        {
          "label": "themobileindian.com — Moto G88",
          "url": "https://themobileindian.com/news/moto-g88-5g-specifications-design-leaked-in-full",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-honor-x10-note",
    "brand": "HONOR",
    "brandSlug": "honor",
    "model": "X10 Note",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "China pre-orders 25 December 2026; first sales 30 December 2026; Pakistan/global launch not announced",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "177 x 101 x 7.9mm, 278g; Obsidian Black, Moonlight White, Lucky Red (confirmed)",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 101,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Honor X10 Note is officially announced (China pre-orders 25 December 2026; first sales 30 December 2026; Pakistan/global launch not announced) and tracked here for Pakistan release updates. Listed specifications point to a 7.5-inch LTPS LCD display, Qualcomm Snapdragon 4 Gen 4, a 9,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 101,999.",
    "highlightSpecs": [
      {
        "value": "7.5-inch LTPS LCD",
        "level": "Officially Announced"
      },
      {
        "value": "Qualcomm Snapdragon 4 Gen 4 ",
        "level": "Officially Announced"
      },
      {
        "value": "50MP single rear camera (confirmed)",
        "level": "Officially Announced"
      },
      {
        "value": "9,000mAh",
        "level": "Officially Announced"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "7.5-inch LTPS LCD, 1920 x 1080, 120Hz, 16:9, up to 750 nits, 295 PPI (confirmed, China listing)",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 4 Gen 4 (4nm) (confirmed)",
        "level": "Officially Announced"
      },
      "ram": {
        "value": "6GB / 8GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "128GB / 256GB / 512GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "50MP single rear camera (confirmed)",
        "level": "Officially Announced"
      },
      "ultrawideCamera": {
        "value": "Not available yet",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "5MP front camera (confirmed)",
        "level": "Officially Announced"
      },
      "battery": {
        "value": "9,000mAh (confirmed)",
        "level": "Officially Announced"
      },
      "charging": {
        "value": "45W wired (confirmed)",
        "level": "Officially Announced"
      },
      "os": {
        "value": "MagicOS 11 (reported; Android base to verify on official sheet)",
        "level": "Officially Announced"
      }
    },
    "internalResearch": {
      "basedOnModel": "Honor X9 series (new phablet/tablet line)",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Updated 2026-12-29: China pre-orders opened 25 Dec 2026, first sales 30 Dec 2026. China prices CNY 1,899 / 2,099 / 2,399 / 2,799 by variant (subsidy price CNY 1,614.15 China-only). Specs previously marked leaked are now confirmed in listing reports. Pakistan price Rs 101,999 remains an unverified aggregator estimate, NOT announced. Global availability not announced.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gsmarena.com — X10 Note",
          "url": "https://www.gsmarena.com/the_honor_tablet_x10_note_is_going_on_sale_before_the_year_ends-news-76063.php",
          "type": "publication"
        },
        {
          "label": "notebookcheck.net — X10 Note",
          "url": "https://www.notebookcheck.net/Affordable-7-5-inch-Snapdragon-tablet-with-9-000-mAh-battery-and-up-to-512-GB-storage-up-for-pre-order.1488265.0.html",
          "type": "publication"
        },
        {
          "label": "propakistani.pk — X10 Note",
          "url": "https://propakistani.pk/2026/12/26/honors-new-pocket-hybrid-packs-a-battery-bigger-than-most-tablets/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-honor-play-11m",
    "brand": "HONOR",
    "brandSlug": "honor",
    "model": "Play 11m",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "China 20-21 December 2026; Pakistan expected February 2027 (not officially announced)",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "163.9 x 75.9 x 8.29mm, 205g; Aquamarine, Inkstone Black, Floating Gold",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 59,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Honor Play 11m is officially announced (China 20-21 December 2026; Pakistan expected February 2027 (not officially announced)) and tracked here for Pakistan release updates. Listed specifications point to a 6.61-inch TFT LCD display, Qualcomm Snapdragon 4 Gen 4, a 7,500mAh battery. Expected (not official) Pakistan price outlook: Rs. 59,999.",
    "highlightSpecs": [
      {
        "value": "6.61-inch TFT LCD",
        "level": "Officially Announced"
      },
      {
        "value": "Qualcomm Snapdragon 4 Gen 4 ",
        "level": "Officially Announced"
      },
      {
        "value": "13MP rear camera",
        "level": "Officially Announced"
      },
      {
        "value": "7,500mAh",
        "level": "Officially Announced"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.61-inch TFT LCD, 1604 x 720, 120Hz, 1,010 nits peak",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 4 Gen 4 (4nm), Adreno 613",
        "level": "Officially Announced"
      },
      "ram": {
        "value": "6GB / 8GB / 12GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "128GB / 256GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "13MP rear camera, f/1.8",
        "level": "Officially Announced"
      },
      "ultrawideCamera": {
        "value": "Not available yet",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "5MP front camera",
        "level": "Officially Announced"
      },
      "battery": {
        "value": "7,500mAh",
        "level": "Officially Announced"
      },
      "charging": {
        "value": "45W wired SuperCharge, reverse wired charging",
        "level": "Officially Announced"
      },
      "os": {
        "value": "MagicOS 10 based on Android 16",
        "level": "Officially Announced"
      }
    },
    "internalResearch": {
      "basedOnModel": "Honor Play 11",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Announced specs from China listing; Pakistan date/price are expected only.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gsmarena.com — Play 11m",
          "url": "https://www.gsmarena.com/honor_play11m_goes_official_with_a_snapdragon_4_gen_4_chipset_and_7500mah_battery-news-75998.php",
          "type": "publication"
        },
        {
          "label": "propakistani.pk — Play 11m",
          "url": "https://propakistani.pk/2026/12/21/honors-six-year-battery-claim-comes-with-a-surprising-price-tag/",
          "type": "publication"
        },
        {
          "label": "x.whatmobile.com.pk — Play 11m",
          "url": "https://x.whatmobile.com.pk/Honor_Play-11m",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-honor-magic9-pro-max",
    "brand": "HONOR",
    "brandSlug": "honor",
    "model": "Magic9 Pro Max",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "UK/Europe January 2027; released in China 28 September 2026; Pakistan not announced",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "161.64 x 76.98 x 8.59mm, 233g; IP68/IP69/IP69K; Shadow Black, Glacier Silver, Moss Green",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 312,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Honor Magic9 Pro Max is tracked ahead of launch with an anticipated window of UK/Europe January 2027; released in China 28 September 2026; Pakistan not announced. Listed specifications point to a 6.8-inch LTPO OLED display, Qualcomm Snapdragon 8 Elite Extreme Gen 6, a 8,800mAh silicon-carbon battery. Expected (not official) Pakistan price outlook: Rs. 312,999.",
    "highlightSpecs": [
      {
        "value": "6.8-inch LTPO OLED",
        "level": "Expected"
      },
      {
        "value": "Qualcomm Snapdragon 8 Elite Extreme Gen 6 ",
        "level": "Expected"
      },
      {
        "value": "200MP main (f/1.57",
        "level": "Expected"
      },
      {
        "value": "8,800mAh silicon-carbon",
        "level": "Expected"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.8-inch LTPO OLED, 1320 x 2868, 1-120Hz, up to 10,000 nits peak, 4320Hz PWM",
        "level": "Expected"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 8 Elite Extreme Gen 6 (2nm) + Honor Imaging Chip H1",
        "level": "Expected"
      },
      "ram": {
        "value": "12GB / 16GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB / 512GB / 1TB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "200MP main (f/1.57, OIS, gimbal-level stabilisation)",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide, ARRI-tuned",
        "level": "Expected"
      },
      "telephotoCamera": {
        "value": "200MP periscope telephoto (f/2.6, OIS, 3.5x optical)",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "55MP square-format front camera",
        "level": "Expected"
      },
      "battery": {
        "value": "8,800mAh silicon-carbon (China model)",
        "level": "Expected"
      },
      "charging": {
        "value": "100W wired, 80W wireless SuperCharge",
        "level": "Expected"
      },
      "os": {
        "value": "MagicOS 11 based on Android 17",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Honor Magic8 Pro",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Specs are the announced China model; global/Pakistan variant battery and bands may differ.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "honor.com — Magic9 Pro Max",
          "url": "https://www.honor.com/global/news/honor-magic9-launch/",
          "type": "publication"
        },
        {
          "label": "9to5google.com — Magic9 Pro Max",
          "url": "https://9to5google.com/2026/09/28/honor-magic-9-pro-max-battery-arri-cameras-official-specs/",
          "type": "publication"
        },
        {
          "label": "gizmochina.com — Magic9 Pro Max",
          "url": "https://www.gizmochina.com/product/honor-magic-9-pro-max/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-honor-magic9-lite-plus",
    "brand": "HONOR",
    "brandSlug": "honor",
    "model": "Magic9 Lite+",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "UK January 2027 (listed/sold in Italy from November 2026); Pakistan not announced",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "162.2 x 77 x 8.1mm, 203g; IP68/IP69/IP69K",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 169,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Honor Magic9 Lite+ is officially announced (UK January 2027 (listed/sold in Italy from November 2026); Pakistan not announced) and tracked here for Pakistan release updates. Listed specifications point to a 6.8-inch AMOLED display, Qualcomm Snapdragon 6 Gen 5, a 9,530mAh silicon-carbon battery. Expected (not official) Pakistan price outlook: Rs. 169,999.",
    "highlightSpecs": [
      {
        "value": "6.8-inch AMOLED",
        "level": "Officially Announced"
      },
      {
        "value": "Qualcomm Snapdragon 6 Gen 5 ",
        "level": "Officially Announced"
      },
      {
        "value": "108MP main camera with OIS",
        "level": "Officially Announced"
      },
      {
        "value": "9,530mAh silicon-carbon",
        "level": "Officially Announced"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.8-inch AMOLED, 1280 x 2788, 120Hz, up to 10,000 nits peak reported",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 6 Gen 5 (4nm)",
        "level": "Officially Announced"
      },
      "ram": {
        "value": "6GB / 8GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "128GB / 256GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "108MP main camera with OIS",
        "level": "Officially Announced"
      },
      "ultrawideCamera": {
        "value": "5MP ultrawide (ultrawide reported in listings)",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "16MP front camera",
        "level": "Officially Announced"
      },
      "battery": {
        "value": "9,530mAh silicon-carbon (Europe); 11,000mAh on X9e Pro version",
        "level": "Officially Announced"
      },
      "charging": {
        "value": "80W wired, 27W reverse wired",
        "level": "Officially Announced"
      },
      "os": {
        "value": "MagicOS 10 based on Android 16 (MagicOS 11 update window reported)",
        "level": "Officially Announced"
      }
    },
    "internalResearch": {
      "basedOnModel": "Honor Magic8 Lite",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "verificationNote": "Rebadge note is important for Pakistan readers; OS version reports conflict (MagicOS 10 vs 11).",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "propakistani.pk — Magic9 Lite+",
          "url": "https://propakistani.pk/2026/11/26/honor-launches-magic9-lite-with-over-four-days-battery-life/",
          "type": "publication"
        },
        {
          "label": "phoneranked.com — Magic9 Lite+",
          "url": "https://phoneranked.com/phones/honor/magic9-lite-plus/",
          "type": "publication"
        },
        {
          "label": "qhaart.com — Magic9 Lite+",
          "url": "https://qhaart.com/honor-magic9-lite-plus-price-in-pakistan/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-honor-x90-pro-max",
    "brand": "HONOR",
    "brandSlug": "honor",
    "model": "X90 Pro Max",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "January 2027 in China (reservations open); Pakistan not announced",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Rumoured Phantom Black, Moon Shadow White and a Chinese New Year colour",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 139,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Honor X90 Pro Max is tracked ahead of launch with an anticipated window of January 2027 in China (reservations open); Pakistan not announced. Listed specifications point to a Rumoured ~6.96-7.0-inch flat 1.5K display display, Expected Qualcomm Snapdragon 6 Gen 6, a Rumoured ~13,500mAh typical battery. Expected (not official) Pakistan price outlook: Rs. 139,999.",
    "highlightSpecs": [
      {
        "value": "Rumoured ~6.96-7.0-inch flat 1.5K display",
        "level": "Rumoured"
      },
      {
        "value": "Expected Qualcomm Snapdragon 6 Gen 6 ",
        "level": "Rumoured"
      },
      {
        "value": "Expected 50MP-class main camera (predicted from ",
        "level": "Expected"
      },
      {
        "value": "Rumoured ~13,500mAh typical",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Rumoured ~6.96-7.0-inch flat 1.5K display, 120Hz reported",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Expected Qualcomm Snapdragon 6 Gen 6 (projected successor to X80 Pro Max Snapdragon 6 Gen 5; exact chip unconfirmed, n79 support rumoured)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "8GB / 12GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "Expected 50MP-class main camera (predicted from X80 Pro Max)",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "Not available yet",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "Expected 16MP front camera (projected)",
        "level": "Expected"
      },
      "battery": {
        "value": "Rumoured ~13,500mAh typical (13,300mAh rated in certification)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Rumoured 90W wired + reverse wired charging",
        "level": "Rumoured"
      },
      "os": {
        "value": "Expected MagicOS 11 based on Android 17",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Honor X80 Pro Max",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "verificationNote": "Official name/reservations only; every spec is a leak. X-series Pro Max line is China-first; Pakistan usually gets X9-series equivalents.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "thehorizonwire.co.ke — X90 Pro Max",
          "url": "https://thehorizonwire.co.ke/article/honor-x90-pro-max-is-official-its-13500mah-battery-isnt-tech-ish",
          "type": "publication"
        },
        {
          "label": "protechvillage.com — X90 Pro Max",
          "url": "https://protechvillage.com/news/honor-x90-pro-max-and-power3-tipped-with-13500-14000-mah-batteries",
          "type": "publication"
        },
        {
          "label": "x2.whatmobile.com.pk — X90 Pro Max",
          "url": "https://x2.whatmobile.com.pk/Comingsoon_Honor_Mobiles_Prices",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-honor-power3",
    "brand": "HONOR",
    "brandSlug": "honor",
    "model": "Power3",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "China reservations from 14 January 2027; launch expected January-February 2027; Pakistan not announced",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Expected durable outdoor-focused body; Honor calls it a flagship outdoor phone",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 119,999 – 139,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Honor Power3 is tracked ahead of launch with an anticipated window of China reservations from 14 January 2027; launch expected January-February 2027; Pakistan not announced. Listed specifications point to a Expected 6.79-inch AMOLED display, Expected MediaTek Dimensity 8600 Elite, a Expected 12,080mAh silicon-carbon battery. Expected (not official) Pakistan price outlook: Rs. 119,999 – 139,999.",
    "highlightSpecs": [
      {
        "value": "Expected 6.79-inch AMOLED",
        "level": "Expected"
      },
      {
        "value": "Expected MediaTek Dimensity 8600 Elite ",
        "level": "Expected"
      },
      {
        "value": "Expected 50MP main",
        "level": "Expected"
      },
      {
        "value": "Expected 12,080mAh silicon-c",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Expected 6.79-inch AMOLED, 1.5K, 120Hz (projected from Power2 6.79-inch 1.5K panel)",
        "level": "Expected"
      },
      "chipset": {
        "value": "Expected MediaTek Dimensity 8600 Elite (projected successor to Power2 Dimensity 8500 Elite)",
        "level": "Expected"
      },
      "ram": {
        "value": "12GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "Expected 50MP main",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "5MP ultrawide (predicted from Power2)",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "Expected 16MP front camera (predicted)",
        "level": "Expected"
      },
      "battery": {
        "value": "Expected 12,080mAh silicon-carbon (projected from Power2 10,080mAh; 13,500mAh trial-cell leak not assigned here)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Expected 80W wired + 27W reverse wired (predicted from Power2)",
        "level": "Expected"
      },
      "os": {
        "value": "Expected MagicOS 11 based on Android 17",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Honor Power2",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "low",
      "forceNoIndex": true,
      "verificationNote": "Only reservations date/name are official; battery leaked, rest predicted from Power2.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "en.smartphones24.org — Power3",
          "url": "https://en.smartphones24.org/news/816967-honor-x90-pro-max-honor-power3",
          "type": "publication"
        },
        {
          "label": "protechvillage.com — Power3",
          "url": "https://protechvillage.com/news/honor-x90-pro-max-and-power3-tipped-with-13500-14000-mah-batteries",
          "type": "publication"
        },
        {
          "label": "smartprix.com — Power3",
          "url": "https://www.smartprix.com/mobiles/honor-brand?asc=0&sort=battery",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-honor-magic-v7",
    "brand": "HONOR",
    "brandSlug": "honor",
    "model": "Magic V7",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "March 2027 in China (CEO-confirmed window); Pakistan not announced",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Wide passport-style foldable, shorter and broader than Magic V6",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 399,999 – 449,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Honor Magic V7 is tracked ahead of launch with an anticipated window of March 2027 in China (CEO-confirmed window); Pakistan not announced. Listed specifications point to a Rumoured 7.6-inch inner foldable OLED (14:10) + 5.5-inch cover display display, Rumoured Snapdragon 8 Elite Gen 6, a Rumoured ~7,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 399,999 – 449,999.",
    "highlightSpecs": [
      {
        "value": "Rumoured 7.6-inch inner foldable OLED (14:10) + 5.5-inch",
        "level": "Rumoured"
      },
      {
        "value": "Rumoured Snapdragon 8 Elite Gen 6 ",
        "level": "Rumoured"
      },
      {
        "value": "Rumoured 200MP ARRI main camera",
        "level": "Rumoured"
      },
      {
        "value": "Rumoured ~7,000mAh",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Rumoured 7.6-inch inner foldable OLED (14:10) + 5.5-inch cover display; CEO claims virtually zero crease",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Rumoured Snapdragon 8 Elite Gen 6 (2nm)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB / 16GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "Rumoured 200MP ARRI main camera",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "50MP periscope telephoto",
        "level": "Expected"
      },
      "telephotoCamera": {
        "value": "50MP periscope telephoto",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "Expected 20MP cover + 20MP inner punch-hole front cameras (projected)",
        "level": "Expected"
      },
      "battery": {
        "value": "Rumoured ~7,000mAh",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Rumoured 80W wired + 66W wireless",
        "level": "Rumoured"
      },
      "os": {
        "value": "Expected MagicOS 11 based on Android 17",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Honor Magic V6",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "verificationNote": "Launch window/crease claim official; name and all specs leaked.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "m.gsmarena.com — Magic V7",
          "url": "https://m.gsmarena.com/honors_first_wide_foldable_set_to_arrive_in_march_2027_with_zerocrease_display-news-75603.php",
          "type": "publication"
        },
        {
          "label": "techmansion.tech — Magic V7",
          "url": "https://techmansion.tech/honor-wide-foldable-march-2027-no-crease/",
          "type": "publication"
        },
        {
          "label": "mobile.androidauthority.com — Magic V7",
          "url": "https://mobile.androidauthority.com/honor-wide-foldable-march-2027-launch-creaseless-display-3738885/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-honor-600-elite",
    "brand": "HONOR",
    "brandSlug": "honor",
    "model": "600 Elite",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "Launched/listed in Latin America September 2026; Pakistan expected December 2026-2027 (not officially announced)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "168.3 x 78.5 x 8.3mm, 216g; Desert Gold, Velvet Black, Meteor Silver; IP68/IP69/IP69K",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 98,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Honor 600 Elite is tracked ahead of launch with an anticipated window of Launched/listed in Latin America September 2026; Pakistan expected December 2026-2027 (not officially announced). Listed specifications point to a 6.87-inch TFT LCD display, Qualcomm Snapdragon 4 Gen 4, Adreno 613, a 8,100mAh typical battery. Expected (not official) Pakistan price outlook: Rs. 98,999.",
    "highlightSpecs": [
      {
        "value": "6.87-inch TFT LCD",
        "level": "Expected"
      },
      {
        "value": "Qualcomm Snapdragon 4 Gen 4, Adreno 613",
        "level": "Expected"
      },
      {
        "value": "108MP main camera",
        "level": "Expected"
      },
      {
        "value": "8,100mAh typical",
        "level": "Expected"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.87-inch TFT LCD, 1592 x 720, 120Hz, 1,020 nits HBM",
        "level": "Expected"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 4 Gen 4, Adreno 613",
        "level": "Expected"
      },
      "ram": {
        "value": "8GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "108MP main camera, f/1.75",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "auxiliary lens",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "5MP front camera",
        "level": "Expected"
      },
      "battery": {
        "value": "8,100mAh typical (7,900mAh rated) silicon-carbon",
        "level": "Expected"
      },
      "charging": {
        "value": "45W Honor SuperCharge, 7.5W reverse wired",
        "level": "Expected"
      },
      "os": {
        "value": "MagicOS 10.0 based on Android 16",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Honor 600",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Announced LATAM specs; Pakistan date/price expected only.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gizmochina.com — 600 Elite",
          "url": "https://www.gizmochina.com/2026/09/20/honor-600-elite-5g-launched-price-specifications/",
          "type": "publication"
        },
        {
          "label": "propakistani.pk — 600 Elite",
          "url": "https://propakistani.pk/2026/09/21/honor-600-elite-packs-5g-and-ai-features-into-a-rugged-build/",
          "type": "publication"
        },
        {
          "label": "x2.whatmobile.com.pk — 600 Elite",
          "url": "https://x2.whatmobile.com.pk/Comingsoon_Honor_Mobiles_Prices",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-honor-x8e",
    "brand": "HONOR",
    "brandSlug": "honor",
    "model": "X8e",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "December 2026 listings; Pakistan launch expected December 2026 (aggregator only, unconfirmed)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "168.3 x 78.5 x 8.3mm, 218g; Sunrise Orange, Desert Gold, Velvet Black reported",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 111,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Honor X8e is tracked ahead of launch with an anticipated window of December 2026 listings; Pakistan launch expected December 2026 (aggregator only, unconfirmed). Listed specifications point to a 6.87-inch TFT LCD display, Qualcomm Snapdragon 685, a 7,700mAh battery. Expected (not official) Pakistan price outlook: Rs. 111,999.",
    "highlightSpecs": [
      {
        "value": "6.87-inch TFT LCD",
        "level": "Expected"
      },
      {
        "value": "Qualcomm Snapdragon 685 ",
        "level": "Expected"
      },
      {
        "value": "108MP main camera",
        "level": "Expected"
      },
      {
        "value": "7,700mAh",
        "level": "Expected"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.87-inch TFT LCD, 720 x 1592, 120Hz, 1,020 nits HBM (aggregator listing)",
        "level": "Expected"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 685 (6nm) (aggregator listing)",
        "level": "Expected"
      },
      "ram": {
        "value": "6GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "108MP main camera, f/1.8",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "auxiliary lens (aggregator listing)",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "5MP front camera (aggregator listing)",
        "level": "Expected"
      },
      "battery": {
        "value": "7,700mAh (aggregator listing)",
        "level": "Expected"
      },
      "charging": {
        "value": "45W wired, 5W reverse wired (aggregator listing)",
        "level": "Expected"
      },
      "os": {
        "value": "MagicOS 10 based on Android 16 (aggregator listing)",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Honor X8d class",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "low",
      "forceNoIndex": true,
      "verificationNote": "Aggregator-only evidence; regional X8e variants conflict on price/specs. Verify before publishing as fact.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "x.whatmobile.com.pk — X8e",
          "url": "https://x.whatmobile.com.pk/Honor_X8e",
          "type": "publication"
        },
        {
          "label": "propakistani.pk — X8e",
          "url": "https://propakistani.pk/price/honor-x8e/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-huawei-nova-17-view",
    "brand": "Huawei",
    "brandSlug": "huawei",
    "model": "nova 17 View",
    "status": "Rumoured",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "5 January 2027 (China, rumoured)",
    "expectedLaunchLevel": "Rumoured",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Leaked: metal frame, side fingerprint, red/black/white reported; flat wide-screen (non-folding) design officially teased",
    "specStatus": "Rumored / Partial Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 170,000 – 210,000",
    "expectedPriceLevel": "Rumored",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Huawei nova 17 View is currently rumoured with an indicative window of 5 January 2027 (China, rumoured); hardware details may change. Listed specifications point to a Leaked: 6.39-inch wide LTPS/OLED display, Leaked/conflicting: Kirin 9015S, a Leaked 7,000-7,800mAh battery. Expected (not official) Pakistan price outlook: Rs. 170,000 – 210,000.",
    "highlightSpecs": [
      {
        "value": "Leaked: 6.39-inch wide LTPS/OLED",
        "level": "Rumoured"
      },
      {
        "value": "Leaked/conflicting: Kirin 9015S ",
        "level": "Rumoured"
      },
      {
        "value": "Leaked: triple rear camera",
        "level": "Rumoured"
      },
      {
        "value": "Leaked 7,000-7,800mAh",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Leaked: 6.39-inch wide LTPS/OLED, 16:9.5 aspect, flat, narrow bezels, punch-hole",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Leaked/conflicting: Kirin 9015S (latest) vs Kirin 8030 (earlier)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB",
        "level": "Rumoured"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Rumoured"
      },
      "mainCamera": {
        "value": "Leaked: triple rear camera, rumoured 200MP main",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide",
        "level": "Rumoured"
      },
      "telephotoCamera": {
        "value": "50MP periscope telephoto, multispectral sensors",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "Expected: 50MP-class selfie (unconfirmed)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "Leaked 7,000-7,800mAh; projected 7,500mAh",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Rumoured: 66W wired, 50W wireless",
        "level": "Rumoured"
      },
      "os": {
        "value": "Expected HarmonyOS 7 (China); no Google services on China/import units",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Huawei nova 16 Pro class (wide model)",
      "rumoredFields": [
        "status",
        "specs"
      ],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "forceNoIndex": true,
      "verificationNote": "Design/reservations reported; full specs and price unconfirmed. Pakistan: import/expected only as of 24 Dec 2026 — no official Pakistan launch is claimed or expected to be assumed; any Pakistan price is an unofficial import estimate and PTA approval/tax is separate and must be verified on the exact IMEI. Huawei phones do not come with Google services / Google Play preinstalled; HarmonyOS (China) or EMUI (global, where offered) with AppGallery is expected instead.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "notebookcheck.net — nova 17 View",
          "url": "https://www.notebookcheck.net/Huawei-reveals-new-wide-screen-smartphone-with-triple-cameras-and-up-to-512-GB-storage.1487743.0.html",
          "type": "publication"
        },
        {
          "label": "igeekphone.com — nova 17 View",
          "url": "https://www.igeekphone.com/product/huawei-nova-17-view/",
          "type": "publication"
        },
        {
          "label": "teknorest.com.tr — nova 17 View",
          "url": "https://teknorest.com.tr/en/d-2026-12-24-huawei-nova-17-models-tipped-for-jan-2027-with-10000-mah-se-battery/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-nothing-phone-4c",
    "brand": "Nothing",
    "brandSlug": "nothing",
    "model": "Nothing Phone (4c)",
    "status": "Launched Internationally",
    "announcementStatus": "Launched in India (Pakistan launch awaited)",
    "expectedLaunch": "Launched 28 December 2026 (India); on sale 8 January 2027. Pakistan launch/price not announced",
    "expectedLaunchLevel": "Launched Internationally",
    "launchCountry": "India",
    "internationalPrice": "INR 23,999",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Awaited",
    "durability": "166 x 76.6 x 8.2mm, about 186g; Black, White, Blue; no Glyph lights",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 79,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Launched internationally; official Pakistan release date has not been announced.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Nothing Phone (4c) has launched internationally (Launched 28 December 2026 (India); on sale 8 January 2027. Pakistan launch/price not announced), with Pakistan release timing still unconfirmed. Listed specifications point to a 6.67-inch HD+ (720 x 1600) LCD display, MediaTek Dimensity 6300, a 5,200mAh battery. Expected (not official) Pakistan price outlook: Rs. 79,999.",
    "highlightSpecs": [
      {
        "value": "6.67-inch HD+ (720 x 1600) LCD",
        "level": "Launched Internationally"
      },
      {
        "value": "MediaTek Dimensity 6300",
        "level": "Launched Internationally"
      },
      {
        "value": "50MP main (f/1.8",
        "level": "Launched Internationally"
      },
      {
        "value": "5,200mAh",
        "level": "Launched Internationally"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.67-inch HD+ (720 x 1600) LCD, 120Hz, 240Hz touch sampling, up to 550 nits peak",
        "level": "Launched Internationally"
      },
      "chipset": {
        "value": "MediaTek Dimensity 6300",
        "level": "Launched Internationally"
      },
      "ram": {
        "value": "4GB",
        "level": "Launched Internationally"
      },
      "storage": {
        "value": "128GB",
        "level": "Launched Internationally"
      },
      "mainCamera": {
        "value": "50MP main (f/1.8, autofocus)",
        "level": "Launched Internationally"
      },
      "ultrawideCamera": {
        "value": "5MP ultrawide (115-degree field of view)",
        "level": "Launched Internationally"
      },
      "frontCamera": {
        "value": "8MP",
        "level": "Launched Internationally"
      },
      "battery": {
        "value": "5,200mAh",
        "level": "Launched Internationally"
      },
      "charging": {
        "value": "18W wired, 7.5W reverse wired (one launch report says 33W - verify against Nothing official sheet before publishing charging)",
        "level": "Launched Internationally"
      },
      "os": {
        "value": "Nothing OS 4.1 / Android 16 (some reports say 4.1c); 2 years OS upgrades + 4 years security updates",
        "level": "Launched Internationally"
      }
    },
    "internalResearch": {
      "basedOnModel": "Nothing Phone (4b)",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Launch 28 Dec 2026 resolved leaked conflicts: LCD (not AMOLED), 5MP ultrawide (not 8MP), 8MP front (not 12MP), 5,200mAh. Remaining conflicts to verify on Nothing official sheet: charging 18W (most reports) vs 33W (one report), IP52 vs IP54, Nothing OS 4.1 vs 4.1c. Pakistan Rs79,999 remains a labelled estimate only.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gadgets360.com — Nothing Phone (4c)",
          "url": "https://www.gadgets360.com/mobiles/news/nothing-phone-4c-price-in-india-launch-sale-date-specifications-features-12520367",
          "type": "publication"
        },
        {
          "label": "thehindu.com — Nothing Phone (4c)",
          "url": "https://www.thehindu.com/sci-tech/technology/gadgets/nothing-phone-4c-launched-for-under-25k-buyers-in-india/article71864270.ece",
          "type": "publication"
        },
        {
          "label": "91mobiles.com — Nothing Phone (4c)",
          "url": "https://www.91mobiles.com/hub/nothing-phone-4c-launched-india-price-specifications-sale/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-hmd-solo-2",
    "brand": "Nokia / HMD",
    "brandSlug": "nokia-hmd",
    "model": "HMD Solo 2",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "February 2027 (leaked)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Leaked: orange/black, notification LED ring, repairable design expected",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 44,999 – 54,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "HMD Solo 2 is tracked ahead of launch with an anticipated window of February 2027 (leaked). Listed specifications point to a Leaked: flat punch-hole display display, Leaked: Unisoc T7250, a Leaked: 7,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 44,999 – 54,999.",
    "highlightSpecs": [
      {
        "value": "Leaked: flat punch-hole display",
        "level": "Rumoured"
      },
      {
        "value": "Leaked: Unisoc T7250",
        "level": "Rumoured"
      },
      {
        "value": "Leaked: 48MP",
        "level": "Rumoured"
      },
      {
        "value": "Leaked: 7,000mAh",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Leaked: flat punch-hole display, size unconfirmed",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Leaked: Unisoc T7250",
        "level": "Rumoured"
      },
      "ram": {
        "value": "8GB",
        "level": "Expected"
      },
      "storage": {
        "value": "128GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "Leaked: 48MP",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "2MP",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "Leaked: 13MP",
        "level": "Rumoured"
      },
      "battery": {
        "value": "Leaked: 7,000mAh",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Expected: 18W wired (unreported; HMD budget range is 10-33W, 7,000mAh cell argues against 10W)",
        "level": "Expected"
      },
      "os": {
        "value": "Leaked: Android 16",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "HMD Pulse / new Solo line",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Carry both Solo 2 and G55 names; original Solo never shipped.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "notebookcheck.net — HMD Solo 2",
          "url": "https://www.notebookcheck.net/HMD-Solo-2-specs-and-launch-timeline-leak-with-new-orange-color-variant.1481919.0.html",
          "type": "publication"
        },
        {
          "label": "thehorizonwire.co.ke — HMD Solo 2",
          "url": "https://thehorizonwire.co.ke/article/hmd-solo-2-leak-7000mah-battery-settings-say-hmd-g55",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-hmd-xr30",
    "brand": "Nokia / HMD",
    "brandSlug": "nokia-hmd",
    "model": "HMD XR30",
    "status": "Rumoured",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "Early 2027 (expected)",
    "expectedLaunchLevel": "Rumoured",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Leaked: stainless frame, poly-composite/recycled sea plastic, IP68/IP69K, MIL-STD-810H",
    "specStatus": "Rumored / Partial Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 119,999 – 139,999",
    "expectedPriceLevel": "Rumored",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "HMD XR30 is currently rumoured with an indicative window of Early 2027 (expected); hardware details may change. Listed specifications point to a Leaked: 6.58-inch IPS LCD FHD+ display, Leaked: Snapdragon 6s Gen 4, a Leaked: 6,200mAh battery. Expected (not official) Pakistan price outlook: Rs. 119,999 – 139,999.",
    "highlightSpecs": [
      {
        "value": "Leaked: 6.58-inch IPS LCD FHD+",
        "level": "Rumoured"
      },
      {
        "value": "Leaked: Snapdragon 6s Gen 4",
        "level": "Rumoured"
      },
      {
        "value": "Leaked: 50MP",
        "level": "Rumoured"
      },
      {
        "value": "Leaked: 6,200mAh",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Leaked: 6.58-inch IPS LCD FHD+, 120Hz, Gorilla Glass Armor 2",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Leaked: Snapdragon 6s Gen 4",
        "level": "Rumoured"
      },
      "ram": {
        "value": "8GB",
        "level": "Rumoured"
      },
      "storage": {
        "value": "256GB",
        "level": "Rumoured"
      },
      "mainCamera": {
        "value": "Leaked: 50MP",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "13MP ultrawide",
        "level": "Rumoured"
      },
      "frontCamera": {
        "value": "Leaked: 16MP",
        "level": "Rumoured"
      },
      "battery": {
        "value": "Leaked: 6,200mAh",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Leaked: 33W wired, 15W wireless, 10W reverse wired",
        "level": "Rumoured"
      },
      "os": {
        "value": "Leaked: Android 17",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "HMD XR21",
      "rumoredFields": [
        "status",
        "specs"
      ],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "forceNoIndex": true,
      "verificationNote": "XR22 may be same project renamed; do not create XR22 page until separated.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "notebookcheck.net — HMD XR30",
          "url": "https://www.notebookcheck.net/HMD-XR30-leak-reveals-specs-of-new-rugged-smartphone-with-wireless-charging.1470087.0.html",
          "type": "publication"
        },
        {
          "label": "gadgets360.com — HMD XR30",
          "url": "https://www.gadgets360.com/mobiles/news/hmd-xr30-rugged-design-hardware-specifications-images-leaked-12437914",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-hmd-ivalo",
    "brand": "Nokia / HMD",
    "brandSlug": "nokia-hmd",
    "model": "HMD Ivalo",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "2027 (expected)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Expected: IP68/IP69K secure body",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 149,999 – 179,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "HMD Ivalo is tracked ahead of launch with an anticipated window of 2027 (expected). Listed specifications point to a Expected: 6.32-inch IPS display, Expected: Qualcomm Dragonwing Q-series successor to Ivalo XE's Q-6690, a Expected: 4,500-5,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 149,999 – 179,999.",
    "highlightSpecs": [
      {
        "value": "Expected: 6.32-inch IPS",
        "level": "Expected"
      },
      {
        "value": "Expected: Qualcomm Dragonwing Q-series successor",
        "level": "Expected"
      },
      {
        "value": "Expected: 50MP",
        "level": "Expected"
      },
      {
        "value": "Expected: 4,500-5,000mAh",
        "level": "Expected"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Expected: 6.32-inch IPS, 120Hz, Gorilla Glass Victus 2 class",
        "level": "Expected"
      },
      "chipset": {
        "value": "Expected: Qualcomm Dragonwing Q-series successor to Ivalo XE's Q-6690 (enterprise chip, not consumer Snapdragon 7)",
        "level": "Expected"
      },
      "ram": {
        "value": "12GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "Expected: 50MP",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "Expected: 32MP",
        "level": "Expected"
      },
      "battery": {
        "value": "Expected: 4,500-5,000mAh (Ivalo XE is 4,500mAh; 5,500mAh has no rugged-line precedent)",
        "level": "Expected"
      },
      "charging": {
        "value": "Expected: 33W wired (XR21 level; Ivalo XE charging unreported)",
        "level": "Expected"
      },
      "os": {
        "value": "Expected: Android 16, enterprise management",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "HMD Ivalo XE",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "verificationNote": "Secure/enterprise roadmap name; low PK consumer relevance.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "hmdsecure.com — HMD Ivalo",
          "url": "https://www.hmdsecure.com/news/hmd-secure-continues-expansion",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-nubia-z90",
    "brand": "ZTE / Nubia",
    "brandSlug": "zte-nubia",
    "model": "Nubia Z90",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "14 January 2027 global (tipped)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Leaked: 7.62mm, 208g, IP68/IP69",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 219,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Nubia Z90 is tracked ahead of launch with an anticipated window of 14 January 2027 global (tipped). Listed specifications point to a Leaked: 6.78-inch 1.5K LTPO OLED display, Leaked: Snapdragon 8 Elite Gen 5, a Leaked: 7,100mAh Si/C battery. Expected (not official) Pakistan price outlook: Rs. 219,999.",
    "highlightSpecs": [
      {
        "value": "Leaked: 6.78-inch 1.5K LTPO OLED",
        "level": "Rumoured"
      },
      {
        "value": "Leaked: Snapdragon 8 Elite Gen 5 ",
        "level": "Rumoured"
      },
      {
        "value": "Leaked: 200MP OIS",
        "level": "Rumoured"
      },
      {
        "value": "Leaked: 7,100mAh Si/C",
        "level": "Rumoured"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Leaked: 6.78-inch 1.5K LTPO OLED, 144Hz, 4,500 nits peak",
        "level": "Rumoured"
      },
      "chipset": {
        "value": "Leaked: Snapdragon 8 Elite Gen 5 (same gen as Z80 Ultra/RedMagic 11 Pro, one gen below 12 Pro Extreme Gen 6)",
        "level": "Rumoured"
      },
      "ram": {
        "value": "12GB / 16GB",
        "level": "Expected"
      },
      "storage": {
        "value": "512GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "Leaked: 200MP OIS",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide",
        "level": "Expected"
      },
      "telephotoCamera": {
        "value": "64MP periscope 3x (jump from Z80 Ultra 50MP 35mm main; periscope carried over)",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "Leaked: 32MP punch-hole (breaks Z60/Z70/Z80 Ultra 12-16MP under-display pattern - verify)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "Leaked: 7,100mAh Si/C (slightly below Z80 Ultra 7,200mAh, consistent with thinner 7.62mm body)",
        "level": "Rumoured"
      },
      "charging": {
        "value": "Leaked: 80W wired + 50W wireless (China NaviX Ultra reportedly 90W; Z80 Ultra was 90W+80W)",
        "level": "Rumoured"
      },
      "os": {
        "value": "Expected: Android 17, Nebula AIOS/MyOS",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Nubia Z80 Ultra",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Wired charging 80W vs China 90W conflict.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "notebookcheck.net — Nubia Z90",
          "url": "https://www.notebookcheck.net/Nubia-Z90-to-launch-soon-with-200-MP-camera-7-100-mAh-battery-and-Snapdragon-8-Elite-Gen-5.1480797.0.html",
          "type": "publication"
        },
        {
          "label": "mobilemall.pk — Nubia Z90",
          "url": "https://mobilemall.pk/nubia-z90-5g-price-in-pakistan",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-zte-blade-v80-design",
    "brand": "ZTE / Nubia",
    "brandSlug": "zte-nubia",
    "model": "ZTE Blade V80 Design",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "Pakistan pending (global Nov 2025)",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Announced: 166x79x7.7mm, 191g, IP64",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 39,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "ZTE Blade V80 Design is tracked ahead of launch with an anticipated window of Pakistan pending (global Nov 2025). Listed specifications point to a Announced: 6.75-inch IPS LCD display, Announced: Unisoc T7280, a Announced: 5,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 39,999.",
    "highlightSpecs": [
      {
        "value": "Announced: 6.75-inch IPS LCD",
        "level": "Expected"
      },
      {
        "value": "Announced: Unisoc T7280",
        "level": "Expected"
      },
      {
        "value": "Announced: 50MP",
        "level": "Expected"
      },
      {
        "value": "Announced: 5,000mAh",
        "level": "Expected"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Announced: 6.75-inch IPS LCD, 900x1940, 120Hz, 1,000 nits",
        "level": "Expected"
      },
      "chipset": {
        "value": "Announced: Unisoc T7280",
        "level": "Expected"
      },
      "ram": {
        "value": "8GB",
        "level": "Expected"
      },
      "storage": {
        "value": "256GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "Announced: 50MP",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "auxiliary lenses",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "Announced: 16MP",
        "level": "Expected"
      },
      "battery": {
        "value": "Announced: 5,000mAh",
        "level": "Expected"
      },
      "charging": {
        "value": "Announced: 22.5W wired, 10W reverse wired",
        "level": "Expected"
      },
      "os": {
        "value": "Announced: Android 16",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "ZTE Blade V70 Design",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Flag staleness before publish; check PK availability.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "justmobile.com.pk — ZTE Blade V80 Design",
          "url": "https://www.justmobile.com.pk/phone/zte-blade-v80-design/",
          "type": "publication"
        },
        {
          "label": "notebookcheck.net — ZTE Blade V80 Design",
          "url": "https://www.notebookcheck.net/Nubia-V80-Design-New-entry-level-smartphone-now-official-with-120-Hz-display-and-5-000-mAh-battery.1162184.0.html",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-nubia-a76-4g",
    "brand": "ZTE / Nubia",
    "brandSlug": "zte-nubia",
    "model": "Nubia A76 4G",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "Announced Oct-Nov 2026 global; Pakistan unknown",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Expected: budget body",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 29,999 – 37,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Nubia A76 4G is officially announced (Announced Oct-Nov 2026 global; Pakistan unknown) and tracked here for Pakistan release updates. Listed specifications point to a Reported: larger 90Hz display (exact size verify) display, Expected: Unisoc T7250 class, a Expected: 5,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 29,999 – 37,999.",
    "highlightSpecs": [
      {
        "value": "Reported: larger 90Hz display (exact size verify)",
        "level": "Officially Announced"
      },
      {
        "value": "Expected: Unisoc T7250 class",
        "level": "Expected"
      },
      {
        "value": "Expected: 50MP main",
        "level": "Expected"
      },
      {
        "value": "Expected: 5,000mAh",
        "level": "Expected"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "Reported: larger 90Hz display (exact size verify)",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "Expected: Unisoc T7250 class",
        "level": "Expected"
      },
      "ram": {
        "value": "6GB / 8GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "128GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "Expected: 50MP main",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "Not available yet",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "Expected: 8MP",
        "level": "Expected"
      },
      "battery": {
        "value": "Expected: 5,000mAh",
        "level": "Expected"
      },
      "charging": {
        "value": "Reported: 22.5W wired",
        "level": "Officially Announced"
      },
      "os": {
        "value": "Expected: Android 16",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "Nubia A76 4G (earlier 2026 version)",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "medium",
      "verificationNote": "Verify exact specs before publish due to name reuse.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "propakistani.pk — Nubia A76 4G",
          "url": "https://propakistani.pk/2026/10/22/nubia-quietly-relaunches-a-second-a76-4g-with-better-specs/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-tecno-pova-8-pro-5g",
    "brand": "Tecno",
    "brandSlug": "tecno",
    "model": "Pova 8 Pro 5G",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "Announced globally August 2026; Pakistan launch unconfirmed",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "162.48 x 77.27 x 7.39mm, 189g, IP66/IP68/IP69/IP69K, Interstellar Spaceship design",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 83,999",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Tecno Pova 8 Pro 5G is officially announced (Announced globally August 2026; Pakistan launch unconfirmed) and tracked here for Pakistan release updates. Listed specifications point to a 6.78-inch HyperLux AMOLED display, MediaTek Dimensity 7400 Ultimate 5G, a 6,500mAh battery. Expected (not official) Pakistan price outlook: Rs. 83,999.",
    "highlightSpecs": [
      {
        "value": "6.78-inch HyperLux AMOLED",
        "level": "Officially Announced"
      },
      {
        "value": "MediaTek Dimensity 7400 Ultimate 5G ",
        "level": "Officially Announced"
      },
      {
        "value": "50MP Sony LYTIA 700C main with OIS",
        "level": "Officially Announced"
      },
      {
        "value": "6,500mAh",
        "level": "Officially Announced"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.78-inch HyperLux AMOLED, 2644 x 1208 (1.5K), 144Hz, 4,500 nits peak, Gorilla Glass 7i",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "MediaTek Dimensity 7400 Ultimate 5G (4nm) with Tecno P1 gaming graphics chip",
        "level": "Officially Announced"
      },
      "ram": {
        "value": "8GB / 12GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "50MP Sony LYTIA 700C main with OIS",
        "level": "Officially Announced"
      },
      "ultrawideCamera": {
        "value": "8MP ultrawide; Alive Matrix mini-LED rear display",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "13MP",
        "level": "Officially Announced"
      },
      "battery": {
        "value": "6,500mAh",
        "level": "Officially Announced"
      },
      "charging": {
        "value": "45W wired, bypass charging, 10W reverse wired",
        "level": "Officially Announced"
      },
      "os": {
        "value": "Android 16 with HiOS 16 (2 OS upgrades, 3 years security updates promised)",
        "level": "Officially Announced"
      }
    },
    "internalResearch": {
      "basedOnModel": "Tecno Pova 7 Pro / Pova 8",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Specs are announced/confirmed globally (high confidence); Pakistan availability, PTA status and local price remain unconfirmed. Global unveiling dates differ slightly by source (July 22 vs mid-August 2026).",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "propakistani.pk — Pova 8 Pro 5G",
          "url": "https://propakistani.pk/2026/08/15/tecno-pova-8-pro-brings-active-matrix-display-and-dedicated-gaming-chip/",
          "type": "publication"
        },
        {
          "label": "m.gsmarena.com — Pova 8 Pro 5G",
          "url": "https://m.gsmarena.com/tecno_pova_8_pro_features_price_sale_date-news-74160.php",
          "type": "publication"
        },
        {
          "label": "zeromobiles.pk — Pova 8 Pro 5G",
          "url": "http://zeromobiles.pk/phone/tecno-pova-8-pro-5g/8gb-256gb/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-itel-a300x",
    "brand": "itel",
    "brandSlug": "itel",
    "model": "A300x",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "Announced globally 9 December 2026; Pakistan launch unconfirmed",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "168.2 x 79.6 x 8.8mm; MIL-STD-810H compliant and drop-resistant up to 1.2m, as reported",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 35,999 – 37,000",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Itel A300x is officially announced (Announced globally 9 December 2026; Pakistan launch unconfirmed) and tracked here for Pakistan release updates. Listed specifications point to a 6.6-inch IPS LCD display, Unisoc S561 octa-core, a 5,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 35,999 – 37,000.",
    "highlightSpecs": [
      {
        "value": "6.6-inch IPS LCD",
        "level": "Officially Announced"
      },
      {
        "value": "Unisoc S561 octa-core",
        "level": "Officially Announced"
      },
      {
        "value": "8MP single camera with LED flash",
        "level": "Officially Announced"
      },
      {
        "value": "5,000mAh",
        "level": "Officially Announced"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.6-inch IPS LCD, 720 x 1612 pixels, 90Hz, 480 nits typical brightness",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "Unisoc S561 octa-core",
        "level": "Officially Announced"
      },
      "ram": {
        "value": "4GB / 6GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "128GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "8MP single camera with LED flash, 1080p video at 30fps",
        "level": "Officially Announced"
      },
      "ultrawideCamera": {
        "value": "Not available yet",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "5MP",
        "level": "Officially Announced"
      },
      "battery": {
        "value": "5,000mAh",
        "level": "Officially Announced"
      },
      "charging": {
        "value": "15W wired charging via USB-C",
        "level": "Officially Announced"
      },
      "os": {
        "value": "Android 17 (Go edition), as reported",
        "level": "Officially Announced"
      }
    },
    "internalResearch": {
      "basedOnModel": "Itel A300 Plus",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "high",
      "verificationNote": "Global specs are announced/reported consistently; Pakistan launch and price remain unconfirmed. Some Pakistani listings present Rs 35,999-36,082 as if available, but stronger reporting says no official Pakistan price or launch date yet - do not present the estimate as an official PTA price. RELEVANCE PASS 26Dec2026: announced/official specs left exactly unchanged; history_trend added only.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gsmarena.com — A300x",
          "url": "https://www.gsmarena.com/itel_a300x-15121.php",
          "type": "publication"
        },
        {
          "label": "propakistani.pk — A300x",
          "url": "https://propakistani.pk/2026/12/11/itel-launches-a-budget-phone-that-can-make-calls-without-signals/",
          "type": "publication"
        },
        {
          "label": "pricetoday.com.pk — A300x",
          "url": "https://pricetoday.com.pk/itel-a300x-price-in-pakistan/",
          "type": "publication"
        },
        {
          "label": "mobilesprice.org.pk — A300x",
          "url": "https://mobilesprice.org.pk/itel-mobiles/itel-a300x/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-itel-atom-1-5g",
    "brand": "itel",
    "brandSlug": "itel",
    "model": "Atom 1 5G",
    "status": "Expected",
    "announcementStatus": "Not officially announced",
    "expectedLaunch": "Teased in India 18-19 December 2026 as coming soon; expected early 2027 in India, Pakistan launch unknown",
    "expectedLaunchLevel": "Expected",
    "pakistanPriceStatus": "Estimated",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Airbag Corner Protection: cushioned translucent corners built into the frame; IP65 and SGS drop certification reported from teaser material",
    "specStatus": "Expected & Estimated Specs",
    "hasDetailedSpecs": true,
    "expectedPriceRangePkr": "Rs. 38,000 – 45,000",
    "expectedPriceLevel": "Estimated",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Itel Atom 1 5G is tracked ahead of launch with an anticipated window of Teased in India 18-19 December 2026 as coming soon; expected early 2027 in India, Pakistan launch unknown. Listed specifications point to a 6.78-inch IPS LCD display, Projected MediaTek Dimensity 6300, 5G, a 7,000mAh battery. Expected (not official) Pakistan price outlook: Rs. 38,000 – 45,000.",
    "highlightSpecs": [
      {
        "value": "6.78-inch IPS LCD",
        "level": "Expected"
      },
      {
        "value": "Projected MediaTek Dimensity 6300, 5G ",
        "level": "Expected"
      },
      {
        "value": "13MP main camera (aggregator listing",
        "level": "Expected"
      },
      {
        "value": "7,000mAh",
        "level": "Expected"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.78-inch IPS LCD, HD+ 720 x 1576 pixels, 120Hz punch-hole (aggregator listing, unconfirmed); 2.01-inch rear screen reported from Itel India teaser banner",
        "level": "Expected"
      },
      "chipset": {
        "value": "Projected MediaTek Dimensity 6300, 5G (DialSpecs projection, unconfirmed; aggregator lists only an octa-core 5G chip)",
        "level": "Expected"
      },
      "ram": {
        "value": "4GB / 6GB",
        "level": "Expected"
      },
      "storage": {
        "value": "64GB / 128GB",
        "level": "Expected"
      },
      "mainCamera": {
        "value": "13MP main camera (aggregator listing, unconfirmed)",
        "level": "Expected"
      },
      "ultrawideCamera": {
        "value": "Not available yet",
        "level": "Expected"
      },
      "frontCamera": {
        "value": "8MP (aggregator listing, unconfirmed)",
        "level": "Expected"
      },
      "battery": {
        "value": "7,000mAh (reported from Itel India teaser banner and aggregator listings)",
        "level": "Expected"
      },
      "charging": {
        "value": "22.5W wired fast charging (aggregator listing, unconfirmed)",
        "level": "Expected"
      },
      "os": {
        "value": "Android 16 (aggregator listing, unconfirmed)",
        "level": "Expected"
      }
    },
    "internalResearch": {
      "basedOnModel": "None - new Atom line",
      "rumoredFields": [],
      "expectedFields": [
        "launch_window"
      ],
      "estimatedFields": [
        "expectedPriceRangePkr"
      ],
      "confidence": "low",
      "forceNoIndex": true,
      "verificationNote": "Existence, name, airbag corners and India coming-soon status are teased/reported; almost all specs come from aggregator listings that Itel has not confirmed, and one aggregator even lists 4G/3G despite the 5G name. Gizinfo's 29 January 2027 date is an aggregator expectation, not official. Pakistan launch unknown - the PKR figure is a rough conversion of an unconfirmed India estimate only. RELEVANCE PASS 26Dec2026: unnamed octa-core chip sharpened to Dimensity 6300, the entry 5G rung that fits a 7,000mAh rugged phone at Rs 38-45k; 6GB/128GB variant added above the aggregator's 4GB/64GB base; teased 7,000mAh/IP65/airbag corners kept as reported.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "technosports.co.in — Atom 1 5G",
          "url": "https://technosports.co.in/itel-atom-1-5g/",
          "type": "publication"
        },
        {
          "label": "techorcoffee.com — Atom 1 5G",
          "url": "https://techorcoffee.com/blog/itel-atom-1-5g-teased-with-airbag-corner-protection",
          "type": "publication"
        },
        {
          "label": "techraman.com — Atom 1 5G",
          "url": "https://techraman.com/itel-atom-series-india-teaser/",
          "type": "publication"
        },
        {
          "label": "smartprix.com — Atom 1 5G",
          "url": "https://www.smartprix.com/mobiles/itel-brand/upcoming-stock",
          "type": "publication"
        },
        {
          "label": "in.gizinfo.com — Atom 1 5G",
          "url": "https://in.gizinfo.com/f/mobiles/top-itel",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-iqoo-16",
    "brand": "Vivo",
    "brandSlug": "vivo",
    "model": "iQOO 16",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "7 January 2027 (India, confirmed by iQOO India); Pakistan launch not announced",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Not Announced",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Alpha and Matrix finishes reported",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceLevel": "Not available yet",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "iQOO 16 is officially announced (7 January 2027 (India, confirmed by iQOO India); Pakistan launch not announced) and tracked here for Pakistan release updates. Listed specifications point to a 2K Samsung M16 display display, Qualcomm Snapdragon 8 Elite Extreme Gen 6, a 8,100mAh silicon-anode battery. Official Pakistan pricing has not been announced yet.",
    "highlightSpecs": [
      {
        "value": "2K Samsung M16 display",
        "level": "Officially Announced"
      },
      {
        "value": "Qualcomm Snapdragon 8 Elite Extreme Gen 6 ",
        "level": "Officially Announced"
      },
      {
        "value": "Triple 50MP: 50MP main (1/1.3-inch)",
        "level": "Officially Announced"
      },
      {
        "value": "8,100mAh silicon-anode",
        "level": "Officially Announced"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "2K Samsung M16 display, 165Hz, up to 10,000 nits local peak brightness (confirmed for India); about 6.85-inch (China/Malaysia model, verify India size at launch)",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 8 Elite Extreme Gen 6 (2nm) + iQOO Q4 gaming chip (confirmed)",
        "level": "Officially Announced"
      },
      "ram": {
        "value": "12GB / 16GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "256GB / 512GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "Triple 50MP: 50MP main (1/1.3-inch)",
        "level": "Officially Announced"
      },
      "ultrawideCamera": {
        "value": "50MP ultrawide",
        "level": "Officially Announced"
      },
      "telephotoCamera": {
        "value": "50MP Sony 3x periscope telephoto (confirmed for India)",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "Not available yet",
        "level": "Not available yet"
      },
      "battery": {
        "value": "8,100mAh silicon-anode (confirmed for India; China 8,400mAh / Malaysia 8,300mAh - do not mix)",
        "level": "Officially Announced"
      },
      "charging": {
        "value": "100W FlashCharge wired + 40W wireless (confirmed/reported for India)",
        "level": "Officially Announced"
      },
      "os": {
        "value": "OriginOS 7 (confirmed); 5 years Android upgrades + 7 years security updates (confirmed)",
        "level": "Officially Announced"
      }
    },
    "internalResearch": {
      "basedOnModel": "iQOO 15",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [],
      "confidence": "medium",
      "verificationNote": "NEW entry 2026-12-29 - iQOO brand was entirely missing from the 444 pack. India battery 8,100mAh differs from China/Malaysia - page must use India figure with note. No Pakistan price invented. Update with India price on 7 Jan.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gadgets360.com — iQOO 16",
          "url": "https://www.gadgets360.com/mobiles/news/iqoo-16-iqoo-16s-display-battery-charging-features-ahead-of-india-launch-12521926?from=app",
          "type": "publication"
        },
        {
          "label": "us.smartprix.com — iQOO 16",
          "url": "https://us.smartprix.com/bytes/iqoo-16-and-16s-launch-in-india-on-january-7/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-iqoo-16s",
    "brand": "Vivo",
    "brandSlug": "vivo",
    "model": "iQOO 16s",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "7 January 2027 (India, confirmed by iQOO India); Pakistan launch not announced",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Not Announced",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "7.99mm thick, aluminium frame; Sigma and Vector finishes reported",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceLevel": "Not available yet",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "iQOO 16s is officially announced (7 January 2027 (India, confirmed by iQOO India); Pakistan launch not announced) and tracked here for Pakistan release updates. Listed specifications point to a 6.59-inch 1.5K Eye-Care display display, Qualcomm Snapdragon 8s Gen 4, a 7,650mAh silicon-anode battery. Official Pakistan pricing has not been announced yet.",
    "highlightSpecs": [
      {
        "value": "6.59-inch 1.5K Eye-Care display",
        "level": "Officially Announced"
      },
      {
        "value": "Qualcomm Snapdragon 8s Gen 4 ",
        "level": "Officially Announced"
      },
      {
        "value": "50MP main",
        "level": "Officially Announced"
      },
      {
        "value": "7,650mAh silicon-anode",
        "level": "Officially Announced"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.59-inch 1.5K Eye-Care display, 144Hz (confirmed for India)",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "Qualcomm Snapdragon 8s Gen 4 (confirmed)",
        "level": "Officially Announced"
      },
      "ram": {
        "value": "Not available yet",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "Not available yet",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "50MP main",
        "level": "Officially Announced"
      },
      "ultrawideCamera": {
        "value": "8MP ultrawide (confirmed for India)",
        "level": "Officially Announced"
      },
      "telephotoCamera": {
        "value": "50MP Sony 3x periscope telephoto",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "Not available yet",
        "level": "Not available yet"
      },
      "battery": {
        "value": "7,650mAh silicon-anode (confirmed for India)",
        "level": "Officially Announced"
      },
      "charging": {
        "value": "90W FlashCharge wired (confirmed); wireless not reported",
        "level": "Officially Announced"
      },
      "os": {
        "value": "OriginOS 7 (confirmed); 5 years Android upgrades + 7 years security updates (confirmed)",
        "level": "Officially Announced"
      }
    },
    "internalResearch": {
      "basedOnModel": "New compact variant in iQOO 16 series",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [],
      "confidence": "medium",
      "verificationNote": "NEW entry 2026-12-29 - iQOO brand was entirely missing from the 444 pack. No Pakistan price invented. Update with India price on 7 Jan.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gadgets360.com — iQOO 16s",
          "url": "https://www.gadgets360.com/mobiles/news/iqoo-16-iqoo-16s-display-battery-charging-features-ahead-of-india-launch-12521926?from=app",
          "type": "publication"
        },
        {
          "label": "kharidosahi.in — iQOO 16s",
          "url": "https://kharidosahi.in/iqoo-16-vs-iqoo-16s/",
          "type": "publication"
        }
      ]
    }
  },
  {
    "id": "upcoming-vivo-y700-pro-max",
    "brand": "Vivo",
    "brandSlug": "vivo",
    "model": "Y700 Pro Max",
    "status": "Officially Announced",
    "announcementStatus": "Officially announced internationally",
    "expectedLaunch": "5 January 2027 (China, confirmed by Vivo on 28 December 2026); Pakistan/global launch not announced",
    "expectedLaunchLevel": "Officially Announced",
    "pakistanPriceStatus": "Not Announced",
    "pakistanLaunchStatus": "Unconfirmed",
    "durability": "Aviation-grade aluminium frame, thickened microcrystalline glass (confirmed); black, burgundy and beige/khaki colours reported; rectangular camera island with ring flash, separate flashlight and orange FLARE button",
    "specStatus": "Officially Confirmed",
    "hasDetailedSpecs": true,
    "expectedPriceLevel": "Not available yet",
    "pakistanAvailability": "Not officially launched in Pakistan; local availability and pricing remain unconfirmed.",
    "ptaStatusNote": "Official Pakistan retail availability, local warranty terms, and final pricing will be updated upon brand confirmation.",
    "summaryNote": "Vivo Y700 Pro Max is officially announced (5 January 2027 (China, confirmed by Vivo on 28 December 2026); Pakistan/global launch not announced) and tracked here for Pakistan release updates. Listed specifications point to a 6.83-inch 1.5K LTPS OLED display, MediaTek Dimensity 7400, a 12,300mAh cold-resistant BlueOcean battery battery. Official Pakistan pricing has not been announced yet.",
    "highlightSpecs": [
      {
        "value": "6.83-inch 1.5K LTPS OLED",
        "level": "Officially Announced"
      },
      {
        "value": "MediaTek Dimensity 7400 ",
        "level": "Officially Announced"
      },
      {
        "value": "Dual rear camera",
        "level": "Rumoured"
      },
      {
        "value": "12,300mAh cold-resistant Blu",
        "level": "Officially Announced"
      }
    ],
    "detailedSpecs": {
      "display": {
        "value": "6.83-inch 1.5K LTPS OLED, 120Hz (leaked/reported, not officially confirmed)",
        "level": "Officially Announced"
      },
      "chipset": {
        "value": "MediaTek Dimensity 7400 (leaked live-image/settings report; not officially confirmed)",
        "level": "Officially Announced"
      },
      "ram": {
        "value": "12GB",
        "level": "Officially Announced"
      },
      "storage": {
        "value": "256GB",
        "level": "Officially Announced"
      },
      "mainCamera": {
        "value": "Dual rear camera, 50MP main reported (leaked; official details pending)",
        "level": "Rumoured"
      },
      "ultrawideCamera": {
        "value": "Not available yet",
        "level": "Officially Announced"
      },
      "frontCamera": {
        "value": "32MP (leaked/reported)",
        "level": "Rumoured"
      },
      "battery": {
        "value": "12,300mAh cold-resistant BlueOcean battery (confirmed by Vivo - largest in a Vivo phone)",
        "level": "Officially Announced"
      },
      "charging": {
        "value": "90W wired + 27W reverse wired (reported/leaked; Vivo has not officially disclosed charging speed)",
        "level": "Rumoured"
      },
      "os": {
        "value": "OriginOS 7 based on Android 17 (reported from leaked settings image)",
        "level": "Rumoured"
      }
    },
    "internalResearch": {
      "basedOnModel": "Vivo Y600 Pro",
      "rumoredFields": [],
      "expectedFields": [],
      "estimatedFields": [],
      "confidence": "medium",
      "verificationNote": "NEW entry 2026-12-29 - was missing from the 444 pack (pack has Y700/Y700 Pro/Y700 Turbo as rumoured 2027; the confirmed 5 Jan China model is Y700 Pro Max, announced 28 Dec). Only battery/build/launch are confirmed; chip/display/camera/charging kept labelled leaked. No Pakistan price invented. Also flag: existing vivo-y700-pro entry (Q2 tracker) may be confused with Pro Max/Pro Lite - verify before publish, do not delete yet.",
      "lastVerifiedAt": "",
      "sources": [
        {
          "label": "gadgets360.com — Y700 Pro Max",
          "url": "https://www.gadgets360.com/mobiles/news/vivo-y700-pro-max-launch-date-announced-battery-design-specifications-features-12520888",
          "type": "publication"
        },
        {
          "label": "notebookcheck.net — Y700 Pro Max",
          "url": "https://www.notebookcheck.net/Vivo-set-to-launch-new-durable-phone-with-12-300-mAh-battery-aluminum-frame-and-dedicated-flashlight.1489686.0.html",
          "type": "publication"
        }
      ]
    }
  }
];
