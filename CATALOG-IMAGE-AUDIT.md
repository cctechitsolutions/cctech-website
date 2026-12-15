
## Live image audit (15 December 2026)

The sales page now omits entries with no image, a generated placeholder, an image that fails to load, or a verified dead/mismatched image URL. Failed image requests remove the corresponding product card. This keeps missing or incorrect artwork from being presented as a product photo.

Current rendered local catalog inventory after the audit: 9 Electronics base products, 57 Laptops & Desktops, 181 Laptop Accessories, 4 CCTV, 4 UPS, 1 device-backed loan, 160 Storage/Memory/Graphics, 25 Workstations, and 28 Servers & Parts. The separate Raspberry Pi snapshot adds 244 image-bearing products (two snapshot records have no product images and are excluded). The UI loads this catalog snapshot at runtime.

Image fixes added as local files under `images/catalog/power-security/`: CP PLUS CP-UNC-DA21L3C-Q, APC SRV1KI, Luminous Zelio WiFi 1700, APC RBC2, and Microtek MTK1503624TT. Image credits and product references are in that folder's `ATTRIBUTION.md`.

The following entries are hidden because suitable working product images could not be confirmed: five MD Computers assembled PCs, five Supermicro server systems, and eleven server/security/power parts or systems. Some additional stale or mismatched entries were removed by the same rule. These can return when a suitable image is available.
