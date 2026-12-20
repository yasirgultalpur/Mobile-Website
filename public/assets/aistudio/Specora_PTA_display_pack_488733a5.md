# Specora PTA tax — site display pack (2026-12-20)

Kal raat wali 90-model list ko dobara check kar ke site par lagane ke qabil bana diya hai. Site/Firebase ko haath nahi lagaya, aur blank-vs-launch-estimate wala faisla tumhara hi hai — ye pack us faisle ko pehle se tay nahi karta.

## Dobara check (audit)
- Kul models: 90 — estimate bane: 27, blank (FBR used value nahi): 63
- CSV, JSON aur MD teeno files ke figures aapas mein match karte hain, koi mismatch nahi.
- Jis model ki FBR value ek jaisi hai, us ka tax bhi ek jaisa hai (masalan Pixel 9 aur 8 Pro, dono $215, dono Rs 21,436 passport).
- Value barhne par tax kabhi kam nahi hota — slab jumps sirf wahan hain jahan duty/withholding slab badalta hai ($100, $200, $350, $500 ke aas paas).

## Site par lagane wala disclaimer (copy-paste)

**English:**
> PTA tax shown is an estimate based on the FBR used-phone valuation (VR 2070/2026) at Rs 280/US$. The final amount is confirmed only on your DIRBS PSID.

**Roman Urdu:**
> Ye PTA tax FBR ki used-phone value (VR 2070/2026) par Rs 280/US$ ke hisab se estimate hai. Final amount sirf DIRBS PSID par confirm hoga.

## 27 models — display lines (copy-paste)

### Google Pixel

- **Google Pixel 6** — Passport: Rs 7,338 · CNIC (filer): Rs 7,438 · CNIC (non-filer): Rs 7,538
- **Google Pixel 6 Pro** — Passport: Rs 11,744 · CNIC (filer): Rs 11,844 · CNIC (non-filer): Rs 11,944
- **Google Pixel 6a** — Passport: Rs 6,733 · CNIC (filer): Rs 6,833 · CNIC (non-filer): Rs 6,933
- **Google Pixel 7** — Passport: Rs 11,492 · CNIC (filer): Rs 11,592 · CNIC (non-filer): Rs 11,692
- **Google Pixel 7 Pro** — Passport: Rs 13,508 · CNIC (filer): Rs 13,608 · CNIC (non-filer): Rs 13,708
- **Google Pixel 8 Pro** — Passport: Rs 21,436 · CNIC (filer): Rs 22,406 · CNIC (non-filer): Rs 23,376
- **Google Pixel 8a** — Passport: Rs 12,248 · CNIC (filer): Rs 12,348 · CNIC (non-filer): Rs 12,448
- **Google Pixel 9** — Passport: Rs 21,436 · CNIC (filer): Rs 22,406 · CNIC (non-filer): Rs 23,376
- **Google Pixel 9 Pro** — Passport: Rs 25,216 · CNIC (filer): Rs 26,186 · CNIC (non-filer): Rs 27,156
- **Google Pixel 9 Pro XL** — Passport: Rs 28,139 · CNIC (filer): Rs 29,109 · CNIC (non-filer): Rs 30,079
### Apple iPhone

- **iPhone 12** — Passport: Rs 14,062 · CNIC (filer): Rs 14,162 · CNIC (non-filer): Rs 14,262
- **iPhone 13** — Passport: Rs 21,940 · CNIC (filer): Rs 22,910 · CNIC (non-filer): Rs 23,880
- **iPhone 13 Pro** — Passport: Rs 25,367 · CNIC (filer): Rs 26,337 · CNIC (non-filer): Rs 27,307
- **iPhone 13 Pro Max** — Passport: Rs 34,850 · CNIC (filer): Rs 39,850 · CNIC (non-filer): Rs 44,850
- **iPhone 14** — Passport: Rs 24,460 · CNIC (filer): Rs 25,430 · CNIC (non-filer): Rs 26,400
- **iPhone 14 Pro** — Passport: Rs 28,240 · CNIC (filer): Rs 29,210 · CNIC (non-filer): Rs 30,180
- **iPhone 14 Pro Max** — Passport: Rs 36,815 · CNIC (filer): Rs 41,815 · CNIC (non-filer): Rs 46,815
- **iPhone 15** — Passport: Rs 35,051 · CNIC (filer): Rs 40,051 · CNIC (non-filer): Rs 45,051
- **iPhone 15 Plus** — Passport: Rs 35,656 · CNIC (filer): Rs 40,656 · CNIC (non-filer): Rs 45,656
- **iPhone 15 Pro** — Passport: Rs 39,789 · CNIC (filer): Rs 44,789 · CNIC (non-filer): Rs 49,789
- **iPhone 15 Pro Max** — Passport: Rs 60,950 · CNIC (filer): Rs 72,450 · CNIC (non-filer): Rs 83,950
### Samsung Flagships

- **Samsung Galaxy S23 Ultra** — Passport: Rs 25,972 · CNIC (filer): Rs 26,942 · CNIC (non-filer): Rs 27,912
### OnePlus

- **OnePlus 10 Pro** — Passport: Rs 11,895 · CNIC (filer): Rs 11,995 · CNIC (non-filer): Rs 12,095
- **OnePlus 10T 5G** — Passport: Rs 7,136 · CNIC (filer): Rs 7,236 · CNIC (non-filer): Rs 7,336
- **OnePlus 11** — Passport: Rs 12,298 · CNIC (filer): Rs 12,398 · CNIC (non-filer): Rs 12,498
- **OnePlus 12** — Passport: Rs 21,234 · CNIC (filer): Rs 22,204 · CNIC (non-filer): Rs 23,174
- **OnePlus 12R** — Passport: Rs 15,070 · CNIC (filer): Rs 15,170 · CNIC (non-filer): Rs 15,270

## Blank 63 models ke liye tayyar wording (sirf agar blank rakhne ka faisla ho)

> PTA tax estimate abhi available nahi — FBR used value is model ke liye list mein nahi. Final amount DIRBS PSID par confirm hoga.

Blank models brand-wise: Google Pixel 7, Apple iPhone 12, Samsung Flagships 17, OnePlus 12, Motorola 15.

Source file: `~/workspace/specora/research/pta_tax_used_fbr_all90_2026-12-19.md` (+ CSV/JSON). Formula mein disputed 10% fine / 4% additional duty / Rs 250 shamil nahi — PSID mein aaya to CNIC figure barhega.
