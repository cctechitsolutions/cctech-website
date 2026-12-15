/* CCTech catalog additions. Indicative prices; confirm exact model, stock and price before order. */
(() => {
  if (typeof CCData === 'undefined') return;
  const accessories = 'Laptop Accessories';
  const systems = 'Laptops & Desktops';
  const workstations = 'Workstations';
  const servers = 'Servers';
  const storage = 'Storage & Memory';
  const cctv = 'CCTV Sales, Installation & Service';
  const ups = 'UPS Sales, Installation & Service';
  const imageByCategory = {
    [accessories]: 'images/catalog/vikash-laptop-accessory.jpg',
    [systems]: 'images/sales/desktops.jpg',
    [workstations]: 'images/sales/workstations.webp',
    [servers]: 'images/sales/servers.jpg',
    [storage]: 'images/catalog/storage-drive.jpg',
    [cctv]: 'images/sales/cctv-security.webp',
    [ups]: 'images/sales/ups-power.jpeg'
  };
  const product = (id, name, mainCategory, catalogSubCategory, brand, price, type, config, desc, image) => ({
    id, name, mainCategory, subCategory: mainCategory, catalogSubCategory, brand, condition: 'NEW',
    price, originalPrice: Math.round(price * 1.2), type,
    image: image || imageByCategory[mainCategory] || 'images/sales/default.webp', config, desc
  });
  const additions = [
    product(136, 'HP ZBook Fury Mobile Workstation', workstations, 'Mobile Workstations', 'HP', 289999, 'MOBILE WORKSTATION', 'Core i7 • 32GB • 1TB NVMe • RTX professional graphics • 16-inch', 'For mobile CAD, simulation, editing and professional graphics. Configuration depends on availability.'),
    product(137, 'Dell Precision 5690 Mobile Workstation', workstations, 'Mobile Workstations', 'Dell', 319999, 'MOBILE WORKSTATION', 'Core Ultra • 32GB • 1TB NVMe • RTX professional graphics • 16-inch', 'Portable workstation for engineering, 3D design, simulation and content creation.'),
    product(138, 'Lenovo ThinkPad P16 Mobile Workstation', workstations, 'Mobile Workstations', 'Lenovo', 279999, 'MOBILE WORKSTATION', 'Core i7 • 32GB • 1TB NVMe • RTX professional graphics', 'Mobile workstation configuration for design, video and simulation workflows.'),
    product(139, 'Dell Precision Tower Workstation', workstations, 'Desktop Workstations', 'Dell', 249999, 'DESKTOP WORKSTATION', 'Xeon/Core i7 • 32GB • 1TB NVMe • RTX graphics options', 'Expandable tower for CAD, rendering, simulation and engineering.'),
    product(140, 'Lenovo ThinkStation P3 Tower', workstations, 'Desktop Workstations', 'Lenovo', 189999, 'DESKTOP WORKSTATION', 'Core i7 • 32GB • 1TB NVMe • NVIDIA RTX options', 'Professional desktop for 3D design, editing and technical applications.'),
    product(141, 'HP Z2 Tower G9 Workstation', workstations, 'Desktop Workstations', 'HP', 179999, 'DESKTOP WORKSTATION', 'Core i7 • 32GB • 1TB NVMe • NVIDIA RTX options', 'Upgradeable workstation for simulation and professional content production.'),
    product(142, 'Custom Simulation & Editing Workstation', workstations, 'Desktop Workstations', 'Custom Build', 199999, 'DESKTOP WORKSTATION', 'Ryzen 9/Core i9 • 64GB • 2TB NVMe • RTX graphics options', 'Configured around your simulation software, editing workload and budget.'),
    product(143, 'Lenovo ThinkCentre M70q Tiny Desktop', systems, 'Business Desktops', 'Lenovo', 56999, 'DESKTOP', 'Core i5 • 16GB • 512GB NVMe • Compact business system', 'Space-saving business desktop for office and home work.'),
    product(144, 'Acer Aspire Tower Desktop', systems, 'Business Desktops', 'Acer', 62999, 'DESKTOP', 'Core i5 • 16GB • 512GB NVMe • Windows 11', 'Tower desktop for home productivity, office work and study.'),
    product(145, 'ASUS ExpertCenter Desktop', systems, 'Business Desktops', 'ASUS', 67999, 'DESKTOP', 'Core i5 • 16GB • 512GB NVMe • Business tower', 'Business desktop with upgrade options for growing office needs.'),
    product(146, 'HP Victus Gaming Desktop', systems, 'Gaming Desktops', 'HP', 109999, 'GAMING DESKTOP', 'Core i5/Ryzen 5 • 16GB • 1TB NVMe • RTX graphics options', 'Entry gaming and creator tower; final GPU and configuration confirmed on enquiry.'),
    product(147, 'Custom 1440p Gaming PC', systems, 'Gaming Desktops', 'Custom Build', 149999, 'GAMING DESKTOP', 'Ryzen 7/Core i7 • 32GB • 1TB NVMe • RTX graphics options', 'Balanced multi-brand gaming build, assembled and compatibility checked by CCTech.'),
    product(230, 'Lenovo ThinkPad E14 Laptop', systems, 'Business Laptops', 'Lenovo', 74999, 'LAPTOP', 'Core i5 • 16GB • 512GB NVMe • 14-inch FHD', 'Business laptop configuration for office, study and travel.'),
    product(231, 'Dell Inspiron 15 Laptop', systems, 'Business Laptops', 'Dell', 69999, 'LAPTOP', 'Core i5 • 16GB • 512GB NVMe • 15.6-inch FHD', 'Everyday laptop for home, productivity and small business.'),
    product(232, 'Acer Aspire 5 Laptop', systems, 'Business Laptops', 'Acer', 59999, 'LAPTOP', 'Core i5 • 16GB • 512GB NVMe • 15.6-inch FHD', 'All-round laptop for home, school and office use.'),
    product(233, 'ASUS VivoBook 15 Laptop', systems, 'Business Laptops', 'ASUS', 64999, 'LAPTOP', 'Core i5 • 16GB • 512GB NVMe • 15.6-inch FHD', 'Productivity laptop with portable everyday design.'),
    product(234, 'HP ProBook 440 Laptop', systems, 'Business Laptops', 'HP', 79999, 'LAPTOP', 'Core i5 • 16GB • 512GB NVMe • 14-inch FHD', 'Business notebook configuration with security and fleet options.'),

    product(148, 'Dell Latitude Internal Battery', accessories, 'Batteries', 'Dell', 3499, 'INTERNAL BATTERY', 'Model-specific lithium battery • match service tag and part number', 'Internal battery sourcing for compatible Dell laptops.'),
    product(149, 'HP Pavilion Internal Battery', accessories, 'Batteries', 'HP', 3299, 'INTERNAL BATTERY', 'Pavilion series • connector and part number vary', 'Replacement battery choices for supported HP laptops.'),
    product(150, 'Lenovo IdeaPad Internal Battery', accessories, 'Batteries', 'Lenovo', 3199, 'INTERNAL BATTERY', 'IdeaPad families • verify FRU and connector', 'Replacement battery options for supported Lenovo laptops.'),
    product(151, 'Acer Aspire Internal Battery', accessories, 'Batteries', 'Acer', 3099, 'INTERNAL BATTERY', 'Aspire families • check exact model', 'Compatible battery options for selected Acer Aspire laptops.'),
    product(152, 'ASUS VivoBook Internal Battery', accessories, 'Batteries', 'ASUS', 3299, 'INTERNAL BATTERY', 'VivoBook families • confirm battery code', 'Battery replacement options for compatible ASUS laptops.'),
    product(153, 'Universal USB-C External Laptop Battery', accessories, 'Batteries', 'Multi-brand', 6999, 'EXTERNAL BATTERY', 'USB-C PD power bank options • wattage/profile must suit device', 'Portable external power options for supported laptops.'),
    product(154, 'Dell Latitude Internal Keyboard', accessories, 'Keyboards', 'Dell', 1799, 'INTERNAL KEYBOARD', 'Backlit/non-backlit and layout variants • verify exact model', 'Replacement built-in keyboard for compatible Dell laptops.'),
    product(155, 'HP Pavilion Internal Keyboard', accessories, 'Keyboards', 'HP', 1599, 'INTERNAL KEYBOARD', 'Layout/backlight variants • model-specific connector and bezel', 'Keyboard replacement for selected HP Pavilion systems.'),
    product(156, 'Lenovo ThinkPad Internal Keyboard', accessories, 'Keyboards', 'Lenovo', 1999, 'INTERNAL KEYBOARD', 'ThinkPad FRU and generation must match', 'Replacement keyboard options for compatible ThinkPad laptops.'),
    product(157, 'Acer Aspire Internal Keyboard', accessories, 'Keyboards', 'Acer', 1499, 'INTERNAL KEYBOARD', 'Layout and ribbon vary by model', 'Internal keyboard choices for supported Acer Aspire families.'),
    product(158, 'ASUS VivoBook Internal Keyboard', accessories, 'Keyboards', 'ASUS', 1699, 'INTERNAL KEYBOARD', 'Backlight and ribbon variants • verify exact model', 'Keyboard options for compatible ASUS VivoBook systems.'),
    product(159, 'Logitech Full-size USB Keyboard', accessories, 'Keyboards', 'Logitech', 799, 'EXTERNAL KEYBOARD', 'USB wired • Windows compatible', 'External keyboard for laptop desks, office and service benches.'),
    product(160, 'Dell Latitude Internal Speaker Pair', accessories, 'Speakers', 'Dell', 999, 'INTERNAL SPEAKERS', 'Left/right pair • cable and mounting are model-specific', 'Replacement speaker pair for compatible Dell Latitude laptops.'),
    product(161, 'HP Pavilion Internal Speaker Pair', accessories, 'Speakers', 'HP', 999, 'INTERNAL SPEAKERS', 'Stereo pair • confirm enclosure and connector', 'Replacement built-in speakers for selected HP laptops.'),
    product(162, 'Lenovo IdeaPad Internal Speaker Pair', accessories, 'Speakers', 'Lenovo', 1099, 'INTERNAL SPEAKERS', 'Stereo pair • model-specific cable and mounting', 'Speaker assembly options for compatible IdeaPad systems.'),
    product(163, 'Acer Aspire Internal Speaker Pair', accessories, 'Speakers', 'Acer', 899, 'INTERNAL SPEAKERS', 'Stereo pair • confirm exact model', 'Replacement speakers for selected Acer Aspire laptops.'),
    product(164, 'ASUS VivoBook Internal Speaker Pair', accessories, 'Speakers', 'ASUS', 1099, 'INTERNAL SPEAKERS', 'Stereo pair • cable/enclosure differ by generation', 'Speaker assembly for compatible ASUS VivoBook laptops.'),
    product(165, 'Dell Latitude Touchpad Assembly', accessories, 'Touchpads', 'Dell', 1499, 'TOUCHPAD', 'Cable and palm-rest revision must match', 'Replacement touchpad for supported Dell Latitude laptops.'),
    product(166, 'HP Pavilion Touchpad Assembly', accessories, 'Touchpads', 'HP', 1399, 'TOUCHPAD', 'Model-specific cable, finish and mounting', 'Touchpad options for compatible HP Pavilion systems.'),
    product(167, 'Lenovo IdeaPad Touchpad Assembly', accessories, 'Touchpads', 'Lenovo', 1499, 'TOUCHPAD', 'Verify machine type and FRU', 'Trackpad replacement for selected Lenovo IdeaPad laptops.'),
    product(168, 'Acer Aspire Touchpad Assembly', accessories, 'Touchpads', 'Acer', 1299, 'TOUCHPAD', 'Touchpad and flex cable • model-specific', 'Replacement touchpad option for compatible Acer Aspire laptops.'),
    product(169, 'ASUS VivoBook Touchpad Assembly', accessories, 'Touchpads', 'ASUS', 1499, 'TOUCHPAD', 'Confirm model, cable and color', 'Trackpad options for supported ASUS VivoBook models.'),
    product(170, 'Laptop Internal Webcam Module 720p', accessories, 'Webcams', 'Multi-brand', 899, 'INTERNAL WEBCAM', '30-pin/cable variants • match connector and bracket', 'Internal camera module sourcing for laptop repair.'),
    product(171, 'Laptop Internal Webcam Module 1080p', accessories, 'Webcams', 'Multi-brand', 1499, 'INTERNAL WEBCAM', 'Resolution, connector and cable length vary', 'Higher-resolution camera module for compatible displays.'),
    product(172, 'Logitech Full HD USB Webcam', accessories, 'Webcams', 'Logitech', 2499, 'EXTERNAL WEBCAM', '1080p • USB • laptop/desktop compatible', 'External webcam for meetings, classes and streaming.'),
    product(173, 'Dell Latitude DC Jack & Cable', accessories, 'DC Jacks & Charging Ports', 'Dell', 699, 'DC JACK', 'Plug, harness and board connector vary by model', 'Charging port replacement for supported Dell laptops.'),
    product(174, 'HP Pavilion DC Jack & Cable', accessories, 'DC Jacks & Charging Ports', 'HP', 699, 'DC JACK', 'Connector and cable vary by model', 'Charging jack cable for selected HP Pavilion laptops.'),
    product(175, 'Lenovo IdeaPad DC Jack Assembly', accessories, 'DC Jacks & Charging Ports', 'Lenovo', 799, 'DC JACK', 'Match machine type and FRU', 'Power jack options for compatible Lenovo laptops.'),
    product(176, 'Acer Aspire DC Jack Assembly', accessories, 'DC Jacks & Charging Ports', 'Acer', 699, 'DC JACK', 'Harness and plug are model-specific', 'Charging port replacement for selected Acer Aspire systems.'),
    product(177, 'ASUS VivoBook DC Jack Assembly', accessories, 'DC Jacks & Charging Ports', 'ASUS', 799, 'DC JACK', 'Verify model and barrel/USB-C power design', 'Charging jack sourcing for supported ASUS VivoBook laptops.'),
    product(178, '14-inch FHD Laptop Panel 30-pin eDP', accessories, 'Display Screens', 'BOE', 3999, '14-INCH DISPLAY', '1920×1080 • 30-pin • verify panel ID, brackets and thickness', 'Replacement LCD option; exact panel compatibility must be checked.'),
    product(179, '14-inch Laptop Panel 40-pin eDP', accessories, 'Display Screens', 'LG', 4999, '14-INCH DISPLAY', '40-pin variants • resolution/touch/brackets vary', 'Replacement panel option for compatible 14-inch systems.'),
    product(180, '15.6-inch FHD Laptop Panel 30-pin eDP', accessories, 'Display Screens', 'BOE', 4299, '15.6-INCH DISPLAY', '1920×1080 • 60Hz • matte/glossy variants', 'FHD screen sourcing; check panel code and mounting before order.'),
    product(181, '15.6-inch FHD 144Hz Panel 40-pin eDP', accessories, 'Display Screens', 'AU Optronics', 7999, '15.6-INCH GAMING DISPLAY', '144Hz • 40-pin • confirm GPU and cable support', 'High-refresh replacement for compatible gaming laptops.'),
    product(182, '15.6-inch HD Laptop Panel 30-pin eDP', accessories, 'Display Screens', 'Innolux', 3299, '15.6-INCH DISPLAY', '1366×768 • 30-pin • verify panel ID and brackets', 'Replacement HD LCD option for supported laptops.'),
    product(183, 'Dell Latitude Laptop Motherboard', accessories, 'Motherboards', 'Dell', 12999, 'MOTHERBOARD', 'Board number, CPU/GPU layout and service tag must match', 'System board sourcing for supported Dell laptops.'),
    product(184, 'HP Pavilion Laptop Motherboard', accessories, 'Motherboards', 'HP', 11999, 'MOTHERBOARD', 'Verify board number and processor/graphics layout', 'Replacement system board sourcing for compatible HP laptops.'),
    product(185, 'Lenovo ThinkPad Laptop Motherboard', accessories, 'Motherboards', 'Lenovo', 13999, 'MOTHERBOARD', 'Verify MTM, FRU and graphics variant', 'Mainboard sourcing for supported ThinkPad models.'),
    product(186, 'Acer Aspire Laptop Motherboard', accessories, 'Motherboards', 'Acer', 10999, 'MOTHERBOARD', 'Board revision and processor/GPU must match', 'Replacement motherboard sourcing for selected Acer systems.'),
    product(187, 'ASUS VivoBook Laptop Motherboard', accessories, 'Motherboards', 'ASUS', 12999, 'MOTHERBOARD', 'Board number and processor/graphics variant must match', 'Mainboard sourcing for supported ASUS VivoBook laptops.'),
    product(188, 'Laptop eDP Display Cable 30-pin', accessories, 'Display Cables', 'Multi-brand', 599, '30-PIN DISPLAY CABLE', 'Cable routing, length and panel compatibility vary by model', 'Motherboard-to-screen cable sourcing for compatible laptops.'),
    product(189, 'Laptop eDP Display Cable 40-pin', accessories, 'Display Cables', 'Multi-brand', 799, '40-PIN DISPLAY CABLE', 'Touch/high-refresh variants differ • match both board and panel', 'Replacement display cable; pin count alone does not establish fit.'),
    product(190, 'Dell Latitude Display Cable', accessories, 'Display Cables', 'Dell', 799, 'DISPLAY CABLE', 'Verify service tag, panel and cable part number', 'Display harness sourcing for supported Dell laptops.'),
    product(191, 'HP Pavilion Display Cable', accessories, 'Display Cables', 'HP', 699, 'DISPLAY CABLE', 'Resolution and touch support determine cable variant', 'Replacement panel cable for compatible HP laptops.'),
    product(192, 'Lenovo IdeaPad Display Cable', accessories, 'Display Cables', 'Lenovo', 799, 'DISPLAY CABLE', 'Machine type and display configuration determine part', 'Display harness options for supported Lenovo laptops.'),
    product(193, 'Acer Aspire Display Cable', accessories, 'Display Cables', 'Acer', 699, 'DISPLAY CABLE', '30/40-pin variants • check exact model', 'Cable sourcing for compatible Acer Aspire systems.'),
    product(194, 'ASUS VivoBook Display Cable', accessories, 'Display Cables', 'ASUS', 799, 'DISPLAY CABLE', 'Match screen and motherboard revisions', 'Replacement panel cable for supported ASUS VivoBook laptops.'),

    product(195, 'Kingston NV3 1TB NVMe SSD', storage, 'Laptop/Desktop SSD', 'Kingston', 7999, 'NVME SSD', '1TB • M.2 2280 • PCIe 4.0 • verify slot support', 'Fast storage upgrade for supported laptops and desktops.'),
    product(196, 'Crucial P3 Plus 1TB NVMe SSD', storage, 'Laptop/Desktop SSD', 'Crucial', 8499, 'NVME SSD', '1TB • M.2 2280 • PCIe 4.0', 'Everyday NVMe storage for compatible systems.'),
    product(197, 'WD Blue SN580 1TB NVMe SSD', storage, 'Laptop/Desktop SSD', 'WD', 9499, 'NVME SSD', '1TB • M.2 2280 • PCIe 4.0', 'Client SSD option for compatible laptops and workstations.'),
    product(198, 'Samsung 990 EVO 1TB NVMe SSD', storage, 'Laptop/Desktop SSD', 'Samsung', 10999, 'NVME SSD', '1TB • M.2 2280 • check board compatibility', 'High-performance NVMe storage option.'),
    product(199, 'Seagate IronWolf 4TB NAS HDD', storage, 'Server/NAS Storage', 'Seagate', 11999, 'NAS HDD', '4TB • 3.5-inch SATA • 24x7 NAS workload', 'NAS drive option for shared storage and backup systems.'),
    product(200, 'WD Red Plus 4TB NAS HDD', storage, 'Server/NAS Storage', 'WD', 12999, 'NAS HDD', '4TB • 3.5-inch SATA • model depends on availability', 'NAS storage for compatible small business and home servers.'),
    product(201, 'Seagate Exos Enterprise HDD', storage, 'Server/NAS Storage', 'Seagate', 14999, 'ENTERPRISE HDD', 'Capacity and SATA/SAS interface vary • check caddy', 'Enterprise drive sourcing for server and storage systems.'),
    product(202, 'Samsung 16GB DDR4 Laptop SODIMM', storage, 'Laptop Memory', 'Samsung', 3299, 'DDR4 SODIMM', '16GB • DDR4-3200 • 260-pin • verify supported speed', 'Laptop memory upgrade for compatible DDR4 systems.'),
    product(203, 'Crucial 16GB DDR5 Laptop SODIMM', storage, 'Laptop Memory', 'Crucial', 4499, 'DDR5 SODIMM', '16GB • DDR5 • verify system generation and capacity', 'DDR5 laptop memory option for supported systems.'),
    product(204, 'Kingston 16GB DDR4 Desktop UDIMM', storage, 'Desktop Memory', 'Kingston', 3499, 'DDR4 UDIMM', '16GB • check motherboard generation and speed', 'Desktop memory upgrade for compatible boards.'),
    product(205, 'Corsair Vengeance 32GB DDR5 Desktop Kit', storage, 'Desktop Memory', 'Corsair', 9999, 'DDR5 UDIMM KIT', '32GB (2×16GB) • XMP/EXPO variants • verify board', 'Dual-channel kit for gaming and workstation desktops.'),
    product(206, 'Kingston Server Premier 32GB ECC RDIMM', storage, 'Server Memory', 'Kingston', 11999, 'ECC RDIMM', '32GB • DDR4/DDR5 options • server QVL compatibility required', 'Server memory option; confirm rank, speed and registered support.'),
    product(207, 'Samsung Server 32GB ECC RDIMM', storage, 'Server Memory', 'Samsung', 10999, 'ECC RDIMM', '32GB • generation and rank must match server', 'Enterprise memory sourcing for compatible server platforms.'),
    product(208, 'Micron Server 64GB ECC RDIMM', storage, 'Server Memory', 'Micron', 21999, 'ECC RDIMM', '64GB • confirm CPU generation, rank and speed', 'Higher-capacity RAM option for supported servers.'),

    product(209, 'HPE ProLiant ML30 Gen11 Tower Server', servers, 'Tower Servers', 'HPE', 179999, 'TOWER SERVER', 'Xeon E-2400 options • ECC memory • RAID/iLO options', 'Entry tower server for small-business applications and file services.'),
    product(210, 'Dell PowerEdge T150 Tower Server', servers, 'Tower Servers', 'Dell', 169999, 'TOWER SERVER', 'Xeon E options • ECC RAM • RAID/iDRAC options', 'Compact server for branch offices and business applications.'),
    product(211, 'HPE ProLiant DL360 Rack Server', servers, 'Rack Servers', 'HPE', 399999, 'RACK SERVER', '1U • Xeon Scalable options • ECC • redundant PSU options', 'Rack server configuration for virtualization and data-center workloads.'),
    product(212, 'Dell PowerEdge R360 Rack Server', servers, 'Rack Servers', 'Dell', 329999, 'RACK SERVER', '1U • Xeon E options • ECC • iDRAC', 'Single-socket rack server for business and edge workloads.'),
    product(213, 'Supermicro Server Motherboard', servers, 'Server Parts', 'Supermicro', 69999, 'SERVER MOTHERBOARD', 'Xeon Scalable platform • ECC RDIMM • socket/chassis match required', 'Server board sourcing for compatible rack and tower builds.'),
    product(214, 'HPE Smart Array RAID Controller', servers, 'Server Parts', 'HPE', 24999, 'RAID CONTROLLER', 'Cache/backup and generation options • verify server', 'RAID controller sourcing for supported HPE ProLiant systems.'),
    product(215, 'Dell PERC H755 RAID Controller', servers, 'Server Parts', 'Dell', 39999, 'RAID CONTROLLER', 'Cables and backplane must match PowerEdge generation', 'Hardware RAID option for supported Dell PowerEdge servers.'),
    product(216, 'Dell PowerEdge Hot-swap Drive Caddy', servers, 'Server Parts', 'Dell', 1499, 'DRIVE CADDY', '2.5/3.5-inch variants • match server generation and bay', 'Replacement carrier for compatible Dell servers.'),
    product(217, 'HPE ProLiant Hot-swap Drive Caddy', servers, 'Server Parts', 'HPE', 1499, 'DRIVE CADDY', 'SFF/LFF variants • verify server generation', 'Replacement drive tray for compatible HPE servers.'),
    product(218, 'Server Redundant Hot-plug Power Supply 800W', servers, 'Server Parts', 'Multi-brand', 9999, 'REDUNDANT PSU', 'Wattage, connector and generation must match', 'Replacement redundant PSU sourcing for compatible server models.'),
    product(219, 'Intel Xeon Silver Server Processor', servers, 'Server Parts', 'Intel', 49999, 'SERVER CPU', 'Xeon Silver family • socket and generation compatibility required', 'Processor sourcing for supported server platforms.'),

    product(220, 'CP PLUS 4-channel 2MP CCTV Starter Kit', cctv, 'CCTV Kits', 'CP PLUS', 18999, 'CCTV KIT', '4 cameras • recorder • HDD/cabling selected for site', 'Home and small-shop package; final scope follows a site survey.'),
    product(221, 'Hikvision 4-channel IP CCTV Kit', cctv, 'CCTV Kits', 'Hikvision', 21999, 'IP CCTV KIT', '4 IP cameras • PoE NVR • storage/cabling vary by site', 'Network camera package for homes, offices and shops.'),
    product(222, 'CP PLUS 2MP IP Dome Camera', cctv, 'IP Cameras', 'CP PLUS', 2299, 'IP DOME CAMERA', '2MP • indoor dome • IR/night vision options', 'Indoor IP camera option for office, retail and home use.'),
    product(223, 'Hikvision 2MP ColorVu Bullet Camera', cctv, 'IP Cameras', 'Hikvision', 3299, 'IP BULLET CAMERA', '2MP • outdoor • low-light color options • weather ratings vary', 'Outdoor camera option for entrances and perimeter coverage.'),
    product(224, 'APC Easy UPS Online 1kVA', ups, 'Online UPS', 'APC', 26999, 'ONLINE UPS', '1kVA • double conversion • 230V • runtime depends on battery', 'Continuous power protection for servers and critical workstations.'),
    product(225, 'Vertiv Liebert Online UPS 2kVA', ups, 'Online UPS', 'Vertiv', 49999, 'ONLINE UPS', '2kVA • double conversion • external battery options', 'Online UPS for server rooms and sensitive business equipment.'),
    product(226, 'Luminous Pure Sine Wave Home UPS', ups, 'Home UPS', 'Luminous', 7499, 'HOME UPS', '900VA class • battery configured separately', 'Home and small-office backup inverter option.'),
    product(227, 'APC UPS Replacement Battery Cartridge', ups, 'UPS Batteries', 'APC', 7999, 'UPS BATTERY CARTRIDGE', 'Model-specific battery cartridge • UPS model code required', 'Replacement battery sourcing for compatible APC UPS models.'),
    product(228, 'Microtek 12V 150Ah Tubular Battery', ups, 'UPS Batteries', 'Microtek', 16999, 'TUBULAR BATTERY', '12V • 150Ah class • model and warranty vary', 'Longer-runtime battery option for supported home UPS systems.'),

    product(229, 'Device-backed Loan Assessment', 'Device-backed Loan', 'Loan Assessment', 'CCTech', 0, 'DEVICE LOAN', 'Eligible devices can include laptops, desktops, workstations, servers, phones, tablets and other accepted electronics.', 'Request an in-person device and ownership assessment. Any amount, interest, repayment period, fees, custody and release terms are explained in writing for review before you decide.', 'images/categories/laptops-desktops/laptop.jpg')
  ];
  // Current model families for enquiry-led spares. Exact assemblies vary by SKU,
  // region, display option and service part number, so these are compatibility
  // lookup listings rather than claims of stocked OEM inventory.
  const currentLaptopFamilies = [
    { brand: 'HP', model: 'OmniBook Ultra 14 (14-kd0000 / 14-kg0xxx)', url: 'https://support.hp.com/vn-en/document/ish_13887909-13887959-16' },
    { brand: 'Dell', model: 'XPS 14 / XPS 16 (2026 generation)', url: 'https://www.dell.com/en-us/newsroom/announcements/dell-technologies-at-ces-2026' },
    { brand: 'Lenovo', model: 'ThinkPad X1 Carbon Gen 14 Aura Edition', url: 'https://psref.lenovo.com/Product/ThinkPad/ThinkPad_X1_Carbon_Gen_14_Aura_Edition' },
    { brand: 'Acer', model: 'Swift Air 14 (SFA14-I31)', url: 'https://www.acer.com/us-en/laptops/swift/swift-air-14-sfa14-i31' },
    { brand: 'ASUS', model: 'Zenbook S14 (2026 UX5406)', url: 'https://press.asus.com/news/press-releases/zenbook-s14-2026/' },
    { brand: 'Samsung', model: 'Galaxy Book6 Pro / Ultra', url: 'https://www.samsung.com/us/computers/galaxy-book/galaxy-book6-pro/' },
    { brand: 'MSI', model: 'Stealth 16 AI+ B3W', url: 'https://us.msi.com/Laptop/Stealth-16-AI-Plus-B3WX/Specification' }
  ];
  const currentPartKinds = [
    { label: 'Internal Keyboard', category: 'Keyboards', type: 'INTERNAL KEYBOARD', config: 'Built-in keyboard • layout, backlight, fingerprint key and ribbon vary by exact SKU' },
    { label: 'Internal Battery', category: 'Batteries', type: 'INTERNAL BATTERY', config: 'Internal battery pack • voltage, capacity, connector and screw pattern must match' },
    { label: 'LCD Display Panel Only', category: 'Display Screens', type: 'DISPLAY PANEL', config: 'Panel only, without lid/bezel • match panel ID, size, resolution, refresh, touch, pins and brackets' },
    { label: 'Display Cable / eDP Harness', category: 'Display Cables', type: 'DISPLAY CABLE', config: 'Motherboard-to-panel harness • 30/40-pin and touch/non-touch variants; verify both ends and part code' },
    { label: 'A Panel (Display Lid / Back Cover)', category: 'Body Panels', type: 'A PANEL', config: 'Outer display lid/back cover only • color, logo, antenna routing, camera opening and hinge mounts must match' },
    { label: 'B Panel (Display Bezel)', category: 'Body Panels', type: 'B PANEL', config: 'Inner screen bezel/frame only • touch, camera, microphone, sensor and adhesive layout must match' },
    { label: 'C Panel (Palmrest / Keyboard Deck)', category: 'Body Panels', type: 'C PANEL', config: 'Upper case/palmrest only • keyboard, touchpad, fingerprint reader and color variants must match' },
    { label: 'D Panel (Bottom Base)', category: 'Body Panels', type: 'D PANEL', config: 'Bottom cover/lower case only • vents, feet, ports, screw locations and thermal layout must match' },
    { label: 'AB Display Lid + Bezel Set', category: 'Body Panel Sets', type: 'AB PANEL SET', config: 'Combined A display lid/back cover + B bezel set • hinges, antenna and webcam cut-outs must match' },
    { label: 'CD Palmrest + Bottom Base Set', category: 'Body Panel Sets', type: 'CD PANEL SET', config: 'Combined C palmrest/keyboard deck + D bottom base • keyboard, touchpad and port layout must match' }
  ];
  let currentPartId = 8001;
  const currentPartListings = [];
  currentLaptopFamilies.forEach(family => currentPartKinds.forEach(kind => {
    const item = product(currentPartId++, `${family.brand} ${family.model} ${kind.label}`, accessories, kind.category, family.brand, 0, kind.type,
      `${family.model} • ${kind.config}`, `Model-specific part lookup for ${family.model}. CCTech will verify the full model/SKU and original part code before confirming compatibility, supplier price and availability.`,
      kind.type.includes('PANEL') || kind.type === 'LAPTOP BODY PANEL' ? 'images/products/laptop-parts/body-panel-guide.svg' : undefined);
    item.priceOnRequest = true;
    item.originalPrice = 0;
    item.manufacturerUrl = family.url;
    item.modelFamily = family.model;
    currentPartListings.push(item);
  }));
  // Prepend these model-specific options so they appear ahead of older generic spares.
  additions.splice(17, 0, ...currentPartListings);
  CCData.products.push(...additions);
  const existingComputerSubcategories = {
    20: 'Gaming Laptops', 21: 'Gaming Laptops', 22: 'Business Laptops', 23: 'Business Laptops', 24: 'Gaming Laptops',
    25: 'Business Desktops', 26: 'Business Desktops', 27: 'Gaming Desktops', 28: 'Gaming Desktops',
    29: 'Desktop Peripherals', 30: 'Desktop Peripherals', 31: 'Monitors'
  };
  CCData.products.forEach(item => {
    if (existingComputerSubcategories[item.id]) item.catalogSubCategory = existingComputerSubcategories[item.id];
  });
  const partImages = {
    fan: 'images/catalog/vikash-laptop-accessory.jpg',
    battery: 'images/products/laptop-parts/battery.jpg',
    keyboard: 'images/products/laptop-parts/keyboard.jpg',
    speakers: 'images/products/laptop-parts/speakers.jpg',
    touchpad: 'images/products/laptop-parts/touchpad.jpg',
    webcam: 'images/products/laptop-parts/webcam-module.jpg',
    dcJack: 'images/products/laptop-parts/dc-jack.jpg',
    display: 'images/products/laptop-parts/display-assembly.jpg',
    motherboard: 'images/products/laptop-parts/motherboard.jpg',
    memory: 'images/products/laptop-parts/memory.jpg',
    displayCable: 'images/products/laptop-parts/display-cable.jpg',
    charger: 'images/products/laptop-parts/charger.jpg',
    wifi: 'images/products/laptop-parts/wifi-card.jpg',
    miscellaneous: 'images/products/laptop-parts/motherboard.jpg'
  };
  const partImageByType = {
    'PROCESSOR FAN': partImages.fan,
    'COOLING ASSEMBLY': partImages.fan,
    'INTERNAL BATTERY': partImages.battery,
    'EXTERNAL BATTERY': partImages.battery,
    'BATTERY': partImages.battery,
    'INTERNAL KEYBOARD': partImages.keyboard,
    'EXTERNAL KEYBOARD': partImages.keyboard,
    'INTERNAL SPEAKERS': partImages.speakers,
    'SPEAKERS': partImages.speakers,
    'TOUCHPAD': partImages.touchpad,
    'INTERNAL WEBCAM': partImages.webcam,
    'EXTERNAL WEBCAM': partImages.webcam,
    'WEBCAM': partImages.webcam,
    'DC JACK': partImages.dcJack,
    '14-INCH DISPLAY': partImages.display,
    '15.6-INCH DISPLAY': partImages.display,
    '15.6-INCH GAMING DISPLAY': partImages.display,
    'DISPLAY UNIT': partImages.display,
    'MOTHERBOARD': partImages.motherboard,
    '30-PIN DISPLAY CABLE': partImages.displayCable,
    '40-PIN DISPLAY CABLE': partImages.displayCable,
    'DISPLAY CABLE': partImages.displayCable,
    'DDR4 SODIMM': partImages.memory,
    'DDR5 SODIMM': partImages.memory,
    'MEMORY': partImages.memory,
    'RAM': partImages.memory,
    'SODIMM': partImages.memory,
    'OTHER PARTS': partImages.miscellaneous,
    'ADAPTER / CHARGER': partImages.charger,
    'ADAPTOR / CHARGER': partImages.charger,
    'INTERNAL WI-FI / BLUETOOTH': partImages.wifi,
    'WI-FI / BLUETOOTH': partImages.wifi,
    'OTHER PARTS': partImages.miscellaneous,
    'INTERNAL WI-FI / BLUETOOTH': partImages.wifi,
    'INTERNAL BATTERY': partImages.battery,
    'BATTERY': partImages.battery,
    'KEYBOARDS': partImages.keyboard,
    'PANEL': partImages.display,
    'DISPLAY UNITS': partImages.display,
    'MOTHERBOARDS': partImages.motherboard,
    'POWER CABLES': partImages.displayCable,
    'WEBCAM': partImages.webcam,
    'SPEAKERS': partImages.speakers,
    'COOLING ASSEMBLY': partImages.fan,
    'PROCESSOR FAN': partImages.fan,
    'ADAPTORS / CHARGERS': partImages.charger,
    'BATTERIES': partImages.battery,
    'TOUCHPADS': partImages.touchpad,
    'WEBCAMS': partImages.webcam,
    'DC JACKS & CHARGING PORTS': partImages.dcJack,
    'DISPLAY SCREENS': partImages.display,
    'DISPLAY CABLES': partImages.displayCable,
    'MOTHERBOARDS': partImages.motherboard,
    'POWER CABLES': partImages.displayCable,
    'INTERNAL WI-FI / BLUETOOTH': partImages.wifi,
    'OTHER LAPTOP PARTS': partImages.motherboard,
    'LAPTOP PARTS SERVICE PACK': partImages.motherboard,
    'LAPTOP CABLES AND CONNECTORS SERVICE PACK': partImages.displayCable,
    'TOUCHPAD / TRACKPAD': partImages.touchpad,
    'PALMREST': partImages.touchpad,
    'OTHER LAPTOP PARTS': partImages.miscellaneous
  };
  CCData.products.filter(item => item.mainCategory === accessories).forEach(item => {
    const label = `${item.name} ${item.catalogSubCategory || ''}`.toUpperCase();
    const namedPartImage = /\b[ABCD] PANEL\b|AB DISPLAY|CD PALMREST|BODY PANEL|PANEL SET/.test(label) ? 'images/products/laptop-parts/body-panel-guide.svg'
      : /LCD DISPLAY PANEL ONLY/.test(label) ? 'images/products/laptop-parts/lcd-panel-only.svg'
      : /FAN|COOLING/.test(label) ? partImages.fan
      : /BATTERY/.test(label) ? partImages.battery
      : /TOUCHPAD|TRACKPAD|PALMREST/.test(label) ? partImages.touchpad
      : /KEYBOARD/.test(label) ? partImages.keyboard
      : /SPEAKER/.test(label) ? partImages.speakers
      : /WEBCAM|CAMERA/.test(label) ? partImages.webcam
      : /DC JACK|CHARGING PORT/.test(label) ? partImages.dcJack
      : /DISPLAY CABLE|POWER CABLE/.test(label) ? partImages.displayCable
      : /DISPLAY|PANEL|LCD|SCREEN/.test(label) ? partImages.display
      : /MOTHERBOARD/.test(label) ? partImages.motherboard
      : /SODIMM|MEMORY|\bRAM\b/.test(label) ? partImages.memory
      : /CHARGER|ADAPTER|ADAPTOR/.test(label) ? partImages.charger
      : /WI-?FI|BLUETOOTH|WIRELESS/.test(label) ? partImages.wifi
      : null;
    item.image = namedPartImage || partImageByType[item.type] || partImageByType[String(item.catalogSubCategory || '').toUpperCase()] || partImages.miscellaneous;
  });
  CCData.categories.push({
    id: 9, name: 'Device-backed Loan', image: 'images/categories/laptops-desktops/laptop.jpg',
    description: 'Request an assessment using an eligible laptop, computer, server, phone, tablet or other accepted device as collateral'
  });
  CCData.services = CCData.services.filter(service => service.id !== 7);
  CCData.version = '12.0';
})();
