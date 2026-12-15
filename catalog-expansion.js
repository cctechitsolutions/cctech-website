/* CCTech catalog additions. Indicative prices; confirm exact model, stock and price before order. */
(() => {
  if (typeof CCData === 'undefined') return;
  const accessories = 'Laptop Accessories';
  const systems = 'Laptops & Desktops';
  const workstations = 'Workstations';
  const servers = 'Servers';
  const storage = 'Storage, Memory & Graphics Cards';
  const cctv = 'CCTV Sales, Installation & Service';
  const ups = 'UPS Sales, Installation & Service';
  const imageByCategory = {
    [accessories]: 'images/catalog/vikash-laptop-accessory.jpg',
    [systems]: 'images/sales/desktops.jpg',
    [workstations]: 'images/sales/workstations.webp',
    [servers]: 'images/sales/servers.jpg',
    [storage]: 'images/categories/storage-memory/storage-upgrade.webp',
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
    product(222, 'CP PLUS CP-UNC-DA21L3C-Q 2MP IP Dome Camera', cctv, 'IP Cameras', 'CP PLUS', 2299, 'IP DOME CAMERA', '2MP • indoor dome • exact CP-UNC-DA21L3C-Q model', 'Indoor IP camera option for office, retail and home use.'),
    product(223, 'Hikvision 2MP ColorVu Bullet Camera', cctv, 'IP Cameras', 'Hikvision', 3299, 'IP BULLET CAMERA', '2MP • outdoor • low-light color options • weather ratings vary', 'Outdoor camera option for entrances and perimeter coverage.'),
    product(224, 'APC Easy UPS On-Line SRV1KI 1000VA', ups, 'Online UPS', 'APC', 109800, 'ONLINE UPS', 'SRV1KI • 1000VA/800W • double-conversion • 230V • tower', 'Online tower UPS for servers and critical workstations.'),
    product(225, 'Vertiv Liebert Online UPS 2kVA', ups, 'Online UPS', 'Vertiv', 49999, 'ONLINE UPS', '2kVA • double conversion • external battery options', 'Online UPS for server rooms and sensitive business equipment.'),
    product(226, 'Luminous Zelio WiFi 1700 1500VA Home UPS', ups, 'Home UPS', 'Luminous', 8735, 'HOME UPS', '1500VA • 1260W • 24V battery system • pure sine wave', 'Home and small-office backup inverter with status display and Wi-Fi.'),
    product(227, 'APC RBC2 7Ah 12V Replacement Battery Cartridge', ups, 'UPS Batteries', 'APC', 4677, 'UPS BATTERY CARTRIDGE', 'RBC2 • 7Ah • 12V VRLA • verify UPS compatibility before order', 'Replacement battery cartridge for compatible APC Back-UPS models.'),
    product(228, 'Microtek MTK1503624TT 12V 150Ah Dura Strong Battery', ups, 'UPS Batteries', 'Microtek', 15359, 'TALL TUBULAR BATTERY', 'MTK1503624TT • 12V • 150Ah • Dura Strong • tall tubular', 'Tall tubular inverter battery for supported home and office UPS systems.'),

    product(229, 'Device-backed Loan Assessment', 'Device-backed Loan', 'Loan Assessment', 'CCTech', 0, 'DEVICE LOAN', 'Eligible devices can include laptops, desktops, workstations, servers, phones, tablets and other accepted electronics.', 'Request an in-person device and ownership assessment. Any amount, interest, repayment period, fees, custody and release terms are explained in writing for review before you decide.', 'images/categories/laptops-desktops/laptop.jpg')
  ];
  const imageOverrides = {
    222: ['images/catalog/power-security/cp-plus-cp-unc-da21l3c-q.png', 'https://cpplusworld.com/cp-unc-da21l3c-q'],
    224: ['images/catalog/power-security/apc-srv1ki.jpg', 'https://www.se.com/in/en/product/SRV1KI/apc-easy-ups-online-1000va-800w-tower-230v-3x-iec-c13-outlets-intelligent-card-slot-lcd/'],
    226: ['images/catalog/power-security/luminous-zelio-1700.jpg', 'https://www.luminousindia.com/home-inverters/zelio-1700'],
    227: ['images/catalog/power-security/apc-rbc2.jpg', 'https://www.se.com/in/en/product/RBC2/apc-replacement-battery-cartridge-valve-regulated-leadacid-battery-7ah-12vdc-2year-warranty/'],
    228: ['images/catalog/power-security/microtek-mtk1503624tt.webp', 'https://www.microtek.in/product/power-backup-solutions/inverter-battery']
  };
  additions.forEach(item => {
    const override = imageOverrides[item.id];
    if (override) { item.image = override[0]; item.manufacturerUrl = override[1]; }
  });
  const componentCatalog = [];
  let componentId = 9001;
  const priceReferences = {
    storage: 'https://pcpricebox.in/category/storage',
    memory: 'https://pcpricebox.in/category/ram',
    graphics: 'https://pcpaisa.in/category/gpu'
  };
  const addModels = (brand, type, subCategory, image, manufacturerUrl, retailerUrl, models) => {
    models.forEach(([model, config, price]) => {
      let itemType = type;
      let itemSubCategory = subCategory;
      let itemImage = typeof image === 'function' ? image(model, config) : image;
      let itemConfig = config;
      if (type === 'DESKTOP / LAPTOP MEMORY') {
        const isLaptopMemory = /SODIMM|LAPTOP MEMORY/i.test(`${model} ${config}`);
        itemType = isLaptopMemory ? 'LAPTOP RAM (SODIMM)' : 'DESKTOP RAM (UDIMM)';
        itemSubCategory = isLaptopMemory ? 'Laptop RAM · SODIMM' : 'Desktop RAM · UDIMM';
        itemImage = isLaptopMemory ? 'images/catalog/ram-laptop-sodimm.png' : 'images/catalog/ram-desktop-udimm.png';
      }
      if (type === 'SSD / HDD') {
        if (/LAPTOP HDD/i.test(model)) {
          itemType = 'LAPTOP HDD'; itemSubCategory = 'Laptop HDDs · 2.5-inch'; itemImage = 'images/catalog/laptop-2-5-hdd.png';
        } else if (/DESKTOP HDD|NAS HDD/i.test(model)) {
          itemType = 'DESKTOP HDD'; itemSubCategory = /NAS HDD/i.test(model) ? 'NAS / Desktop HDDs · 3.5-inch' : 'Desktop HDDs · 3.5-inch'; itemImage = 'images/catalog/desktop-3-5-hdd.png';
        } else if (/M\.2.*SATA|SATA.*M\.2|2242.*SATA/i.test(`${model} ${config}`)) {
          itemType = 'M.2 SATA SSD · B+M key'; itemSubCategory = 'M.2 SATA SSDs · B+M key / 2 notches'; itemImage = 'images/catalog/m2-ssd-form-factors.png';
        } else if (/M\.2|NVME/i.test(`${model} ${config}`)) {
          itemType = 'M.2 NVMe SSD · M key'; itemSubCategory = 'M.2 NVMe SSDs · M key / 1 notch'; itemImage = 'images/catalog/m2-ssd-form-factors.png';
        } else if (/2\.5-inch|2\.5 inch|SATA SSD/i.test(`${model} ${config}`)) {
          itemType = '2.5-inch SATA SSD'; itemSubCategory = '2.5-inch SATA SSDs'; itemImage = 'images/catalog/sata-2-5-ssd.png';
        }
      }
      if (itemType === 'M.2 NVMe SSD · M key' && !/M-key|single notch/i.test(itemConfig)) itemConfig += ' • M-key connector (one notch); verify host key and supported length';
      if (itemType === 'M.2 SATA SSD · B+M key' && !/B\+M|two notches/i.test(itemConfig)) itemConfig += ' • B+M-key connector (two notches); verify M.2 SATA support';
      const item = product(componentId++, model, storage, itemSubCategory, brand, price, itemType, itemConfig,
        `Popular ${brand} option. Listed price is an indicative India street-price reference checked 15 Dec 2026; verify live stock, exact SKU, warranty and fit before ordering.`, image);
      item.image = itemImage;
      item.manufacturerUrl = manufacturerUrl;
      item.retailerUrl = retailerUrl;
      item.modelFamily = model;
      item.priceChecked = '2026-12-15';
      componentCatalog.push(item);
    });
  };
  const ssdModels = {
    Samsung: {
      maker: 'https://semiconductor.samsung.com/consumer-storage/internal-ssd/',
      models: [
        ['Samsung 9100 PRO 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 5.0 x4 • up to 14,700 MB/s read • heatsink optional', 26999],
        ['Samsung 9100 PRO 2TB NVMe SSD', '2TB • M.2 2280 • PCIe 5.0 x4 • up to 14,700 MB/s read • heatsink optional', 50498],
        ['Samsung 990 PRO 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • up to 7,450 MB/s read', 23400],
        ['Samsung 990 EVO Plus 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 / 5.0 x2 • up to 7,250 MB/s read', 20849],
        ['Samsung 870 EVO 1TB SATA SSD', '1TB • 2.5-inch SATA III • up to 560 MB/s read', 19634]
      ]
    },
    WD: {
      maker: 'https://www.westerndigital.com/products/internal-drives/wd-black-sn8100-nvme-ssd',
      models: [
        ['WD_BLACK SN8100 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 5.0 x4 • up to 14,900 MB/s read', 29999],
        ['WD_BLACK SN850X 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • gaming/performance series', 21999],
        ['WD_BLACK SN7100 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • laptop/desktop upgrade', 17349],
        ['WD Blue SN580 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • mainstream client SSD', 14999],
        ['WD_BLACK SN770 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • gaming and creator use', 16999]
      ]
    },
    Kingston: {
      maker: 'https://www.kingston.com/en/ssd/nv3-nvme-pcie-ssd',
      models: [
        ['Kingston FURY Renegade G5 2TB NVMe SSD', '2TB • M.2 2280 • PCIe 5.0 x4 • high-performance heatsink-ready', 37999],
        ['Kingston KC3000 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • performance desktop/laptop SSD', 19999],
        ['Kingston NV3 500GB NVMe SSD', '500GB • M.2 2280 • PCIe 4.0 x4 • compact upgrade', 10149],
        ['Kingston NV3 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • up to 6,000 MB/s read', 15390],
        ['Kingston NV3 2TB NVMe SSD', '2TB • M.2 2280 • PCIe 4.0 x4 • verify host and thermal support', 27399]
      ]
    },
    Crucial: {
      maker: 'https://www.crucial.com/ssd',
      models: [
        ['Crucial T705 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 5.0 x4 • heatsink/airflow recommended', 28999],
        ['Crucial P510 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 5.0 x4 • performance client drive', 24999],
        ['Crucial T500 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • up to 7,300 MB/s read', 18999],
        ['Crucial E100 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • CT1000E100SSD8', 14753],
        ['Crucial BX500 1TB SATA SSD', '1TB • 2.5-inch SATA III • 3D NAND • CT1000BX500SSD1', 10999]
      ]
    },
    ADATA: {
      maker: 'https://www.adata.com/us/xpg/solid-state-drive-gammix-s60',
      models: [
        ['ADATA XPG GAMMIX S70 Blade 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • included slim heatsink', 17299],
        ['ADATA XPG GAMMIX S60 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • compact gaming/creator SSD', 14899],
        ['ADATA LEGEND 960 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • heatsink included', 18985],
        ['ADATA LEGEND 850 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • everyday performance', 13999],
        ['ADATA Ultimate SU650 512GB SATA SSD', '512GB • 2.5-inch SATA III • 3D NAND', 6099]
      ]
    },
    Seagate: {
      maker: 'https://www.seagate.com/products/gaming-drives/pc-gaming/',
      models: [
        ['Seagate FireCuda 540 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 5.0 x4 • performance gaming drive', 22999],
        ['Seagate FireCuda 530R 1TB NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • high-endurance series', 19999],
        ['Seagate FireCuda 530 2TB NVMe SSD', '2TB • M.2 2280 • PCIe 4.0 x4 • M-key (single notch) • heatsink options vary', 27999],
        ['Seagate FireCuda 530R 2TB NVMe SSD', '2TB • M.2 2280 • PCIe 4.0 x4 • M-key (single notch) • high-endurance', 32999],
        ['Seagate FireCuda 540 2TB NVMe SSD', '2TB • M.2 2280 • PCIe 5.0 x4 • M-key (single notch) • high-performance', 37999]
      ]
    },
    Transcend: {
      maker: 'https://transcend-info.com/product/internal-ssd/mts430s',
      models: [
        ['Transcend MTS430S 128GB M.2 2242 SATA SSD', '128GB • M.2 2242 • SATA III • B+M key (two notches) • slim notebook upgrade', 4999],
        ['Transcend MTS430S 256GB M.2 2242 SATA SSD', '256GB • M.2 2242 • SATA III • B+M key (two notches) • slim notebook upgrade', 6999],
        ['Transcend MTS430S 512GB M.2 2242 SATA SSD', '512GB • M.2 2242 • SATA III • B+M key (two notches) • slim notebook upgrade', 9999],
        ['Transcend MTS830S 512GB M.2 2280 SATA SSD', '512GB • M.2 2280 • SATA III • B+M key (two notches)', 10999],
        ['Transcend MTE300S 512GB M.2 2230 NVMe SSD', '512GB • M.2 2230 • PCIe NVMe • M-key (single notch) • compact laptop/handheld', 13999]
      ]
    }
  };
  ssdModels.Samsung.models.push(
    ['Samsung PM9B1 1TB M.2 2230 NVMe SSD', '1TB • M.2 2230 • PCIe NVMe • M-key (single notch) • OEM laptop part; confirm exact part code', 17999],
    ['Samsung 860 EVO 1TB M.2 SATA SSD', '1TB • M.2 2280 • SATA III • B+M key (two notches) • legacy model; check stock', 14999]
  );
  ssdModels.WD.models.push(
    ['WD Blue SA510 1TB M.2 SATA SSD', '1TB • M.2 2280 • SATA III • B+M key (two notches)', 16999],
    ['WD PC SN740 1TB M.2 2230 NVMe SSD', '1TB • M.2 2230 • PCIe NVMe • M-key (single notch) • OEM unit; confirm exact SKU', 18999]
  );
  ssdModels.Kingston.models.push(
    ['Kingston NV3 1TB M.2 2230 NVMe SSD', '1TB • M.2 2230 • PCIe 4.0 x4 • M-key (single notch) • laptop/handheld compatible', 17999],
    ['Kingston A400 480GB M.2 SATA SSD', '480GB • M.2 2280 • SATA III • B+M key (two notches)', 8999]
  );
  ssdModels.Crucial.models.push(
    ['Crucial P310 1TB M.2 2230 NVMe SSD', '1TB • M.2 2230 • PCIe 4.0 x4 • M-key (single notch) • compact laptop/handheld', 21999],
    ['Crucial MX500 1TB M.2 SATA SSD', '1TB • M.2 2280 • SATA III • B+M key (two notches) • legacy model; check stock', 15999]
  );
  ssdModels.ADATA.models.push(
    ['ADATA XPG GAMMIX S70 Blade 1TB M.2 2280 NVMe SSD', '1TB • M.2 2280 • PCIe 4.0 x4 • M-key (single notch)', 17299],
    ['ADATA Ultimate SU800 512GB M.2 SATA SSD', '512GB • M.2 2280 • SATA III • B+M key (two notches)', 10999]
  );
  Object.entries(ssdModels).forEach(([brand, range]) => addModels(brand, 'SSD / HDD', 'Internal SSDs & Hard Drives', (model, config) => {
    if (/M\.2|NVME/i.test(`${model} ${config}`)) return 'images/catalog/m2-ssd-form-factors.png';
    if (/2\.5-inch|2\.5 inch|SATA SSD/i.test(`${model} ${config}`)) return 'images/catalog/sata-2-5-ssd.png';
    return 'images/categories/storage-memory/storage-upgrade.webp';
  }, range.maker, priceReferences.storage, range.models));

  const hardDriveBrands = {
    WD: {
      maker: 'https://www.westerndigital.com/products/internal-drives',
      laptop: [
        ['WD Blue 500GB Laptop HDD', '500GB • 2.5-inch SATA • 5400 RPM class • laptop drive • check 7/9.5mm bay height', 6999],
        ['WD Blue 1TB Laptop HDD', '1TB • 2.5-inch SATA • 5400 RPM class • laptop drive • check bay height', 8999],
        ['WD Blue 2TB Laptop HDD', '2TB • 2.5-inch SATA • 5400 RPM class • laptop drive • check 7/9.5mm bay height', 13999],
        ['WD Black 1TB Laptop HDD', '1TB • 2.5-inch SATA • 7200 RPM class • performance notebook drive', 11999],
        ['WD Black 2TB Laptop HDD', '2TB • 2.5-inch SATA • 5400 RPM class • performance notebook drive', 16999]
      ],
      desktop: [
        ['WD Blue 2TB Desktop HDD', '2TB • 3.5-inch SATA • 7200 RPM • 256MB cache class', 13399],
        ['WD Blue 4TB Desktop HDD', '4TB • 3.5-inch SATA • 5400 RPM class • desktop bulk storage', 17999],
        ['WD Black 4TB Desktop HDD', '4TB • 3.5-inch SATA • 7200 RPM class • performance desktop drive', 25999],
        ['WD Black 6TB Desktop HDD', '6TB • 3.5-inch SATA • 7200 RPM class • performance desktop drive', 32999],
        ['WD Red Plus 4TB NAS / Desktop HDD', '4TB • 3.5-inch SATA • CMR • NAS/desktop multi-drive use', 21999]
      ]
    },
    Seagate: {
      maker: 'https://www.seagate.com/products/hard-drives/barracuda-hard-drive/',
      laptop: [
        ['Seagate BarraCuda 500GB Laptop HDD', '500GB • 2.5-inch SATA • 5400 RPM class • laptop bay height must match', 6999],
        ['Seagate BarraCuda 1TB Laptop HDD', '1TB • 2.5-inch SATA • 5400 RPM class • 7mm/9.5mm variants; verify SKU', 8999],
        ['Seagate BarraCuda 2TB Laptop HDD', '2TB • 2.5-inch SATA • 5400 RPM class • verify drive thickness and bay fit', 13999],
        ['Seagate BarraCuda 1TB 2.5-inch Laptop HDD', '1TB • 2.5-inch SATA • 7200 RPM performance variant • confirm exact model', 10999],
        ['Seagate FireCuda 2TB Laptop HDD SSHD', '2TB • 2.5-inch SATA • hybrid SSHD • legacy model; availability varies', 17999]
      ],
      desktop: [
        ['Seagate BarraCuda 2TB Desktop HDD', '2TB • 3.5-inch SATA • 7200 RPM class • desktop drive', 11499],
        ['Seagate BarraCuda 4TB Desktop HDD', '4TB • 3.5-inch SATA • 5400 RPM class • desktop bulk storage', 15999],
        ['Seagate BarraCuda 6TB Desktop HDD', '6TB • 3.5-inch SATA • 5400 RPM class • desktop bulk storage', 20999],
        ['Seagate IronWolf 4TB NAS / Desktop HDD', '4TB • 3.5-inch SATA • NAS workload-rated • CMR', 19999],
        ['Seagate IronWolf 6TB NAS / Desktop HDD', '6TB • 3.5-inch SATA • NAS workload-rated • CMR', 26999]
      ]
    },
    Toshiba: {
      maker: 'https://www.toshiba-storage.com/products/toshiba-internal-hard-drives/',
      laptop: [
        ['Toshiba L200 500GB Laptop HDD', '500GB • 2.5-inch SATA • 5400 RPM • notebook storage', 6999],
        ['Toshiba L200 1TB Laptop HDD', '1TB • 2.5-inch SATA • 5400 RPM • 7mm notebook drive', 8999],
        ['Toshiba L200 2TB Laptop HDD', '2TB • 2.5-inch SATA • 5400 RPM • verify 9.5mm bay clearance', 13999],
        ['Toshiba MQ01ABD050 500GB Laptop HDD', '500GB • 2.5-inch SATA • 5400 RPM • legacy replacement; confirm part number', 6999],
        ['Toshiba MQ04ABF100 1TB Laptop HDD', '1TB • 2.5-inch SATA • 5400 RPM • compact notebook replacement', 8999]
      ],
      desktop: [
        ['Toshiba P300 2TB Desktop HDD', '2TB • 3.5-inch SATA • 7200 RPM • desktop drive', 12999],
        ['Toshiba P300 4TB Desktop HDD', '4TB • 3.5-inch SATA • 5400 RPM class • desktop storage', 16999],
        ['Toshiba P300 6TB Desktop HDD', '6TB • 3.5-inch SATA • desktop bulk storage • verify exact revision', 22999],
        ['Toshiba N300 4TB NAS / Desktop HDD', '4TB • 3.5-inch SATA • NAS-rated 24/7 workload', 20999],
        ['Toshiba X300 4TB Performance Desktop HDD', '4TB • 3.5-inch SATA • 7200 RPM class • performance desktop drive', 23999]
      ]
    }
  };
  Object.entries(hardDriveBrands).forEach(([brand, range]) => {
    addModels(brand, 'SSD / HDD', 'Laptop HDDs · 2.5-inch', 'images/catalog/laptop-2-5-hdd.png', range.maker, priceReferences.storage, range.laptop);
    addModels(brand, 'SSD / HDD', 'Desktop HDDs · 3.5-inch', 'images/catalog/desktop-3-5-hdd.png', range.maker, priceReferences.storage, range.desktop);
  });

  const memoryModels = {
    Kingston: {
      maker: 'https://www.kingston.com/en/memory/gaming/kingston-fury-beast-ddr5',
      models: [
        ['Kingston FURY Beast RGB 16GB DDR5-6000', '16GB • 1×16GB • DDR5-6000 • CL30 • desktop UDIMM', 19690],
        ['Kingston FURY Beast 32GB DDR5-5600', '32GB • 1×32GB • DDR5-5600 • CL36 • desktop UDIMM', 54450],
        ['Kingston FURY Beast 32GB DDR5-6000 Kit', '32GB • 2×16GB • DDR5-6000 • dual-channel kit', 56450],
        ['Kingston FURY Impact 16GB DDR5-5600 Laptop SODIMM', '16GB • 1×16GB • DDR5-5600 • 262-pin laptop SODIMM • verify system maximum', 26999],
        ['Kingston FURY Impact 16GB DDR4-3200 Laptop SODIMM', '16GB • 1×16GB • DDR4-3200 • 260-pin laptop SODIMM • verify system maximum', 15999]
      ]
    },
    Corsair: {
      maker: 'https://www.corsair.com/us/en/c/memory',
      models: [
        ['Corsair Vengeance 16GB DDR5-5200 Laptop SODIMM', '16GB • 1×16GB • DDR5-5200 • 262-pin laptop SODIMM', 24999],
        ['Corsair Vengeance 32GB DDR5-5200 Laptop SODIMM Kit', '32GB • 2×16GB • DDR5-5200 • dual-channel laptop SODIMM kit', 48999],
        ['Corsair Vengeance 16GB DDR5-6000', '16GB • 1×16GB • DDR5-6000 • CL36 • desktop UDIMM', 25490],
        ['Corsair Vengeance 32GB DDR5-6000 Kit', '32GB • 2×16GB • DDR5-6000 • CL36 • dual-channel', 56450],
        ['Corsair Vengeance 16GB DDR4-3200 Laptop SODIMM', '16GB • 1×16GB • DDR4-3200 • 260-pin laptop SODIMM', 12999]
      ]
    },
    'G.Skill': {
      maker: 'https://www.gskill.com/products/1/165/Desktop-Memory',
      models: [
        ['G.Skill Ripjaws V 16GB DDR4-3200 Desktop UDIMM', '16GB • 1×16GB • DDR4-3200 • CL16 • 288-pin desktop UDIMM', 11499],
        ['G.Skill Ripjaws S5 16GB DDR5-6000 Desktop UDIMM', '16GB • 1×16GB • DDR5-6000 • CL36 • 288-pin desktop UDIMM', 27450],
        ['G.Skill Ripjaws S5 32GB DDR5-5200', '32GB • 1×32GB • DDR5-5200 • CL40 • desktop UDIMM', 47400],
        ['G.Skill Ripjaws S5 32GB DDR5-6000', '32GB • 1×32GB • DDR5-6000 • CL36 • desktop UDIMM', 49700],
        ['G.Skill Ripjaws DDR5-5600 16GB Laptop SODIMM', '16GB • 1×16GB • DDR5-5600 • 262-pin laptop SODIMM', 27999]
      ]
    },
    ADATA: {
      maker: 'https://www.xpg.com/us/xpg/DRAM-modules',
      models: [
        ['ADATA XPG Lancer Blade 16GB DDR5-5600', '16GB • 1×16GB • DDR5-5600 • desktop UDIMM', 24488],
        ['ADATA XPG Lancer Blade RGB 32GB DDR5-6000', '32GB • 1×32GB • DDR5-6000 • CL30 • RGB UDIMM', 62000],
        ['ADATA XPG Lancer RGB 16GB DDR5-6000', '16GB • 1×16GB • DDR5-6000 • RGB desktop UDIMM', 28500],
        ['ADATA Premier 16GB DDR4-3200 Desktop UDIMM', '16GB • 1×16GB • DDR4-3200 • 288-pin desktop UDIMM', 10699],
        ['ADATA Premier 8GB DDR4-3200 Laptop SODIMM', '8GB • 1×8GB • DDR4-3200 • 260-pin laptop SODIMM', 5999]
      ]
    },
    Crucial: {
      maker: 'https://www.crucial.com/memory',
      models: [
        ['Crucial Pro 16GB DDR5-6000', '16GB • 1×16GB • DDR5-6000 • CL36 • desktop UDIMM', 28250],
        ['Crucial Pro 32GB DDR5-6000 Kit', '32GB • 2×16GB • DDR5-6000 • CL36 • desktop UDIMM', 54999],
        ['Crucial Pro 32GB DDR5-5600', '32GB • 1×32GB • DDR5-5600 • desktop UDIMM', 52499],
        ['Crucial 16GB DDR5-5600 SODIMM', '16GB • 1×16GB • DDR5-5600 • 262-pin laptop SODIMM', 15999],
        ['Crucial 16GB DDR4-3200 SODIMM', '16GB • 1×16GB • DDR4-3200 • 260-pin laptop SODIMM', 11999]
      ]
    },
    TeamGroup: {
      maker: 'https://www.teamgroupinc.com/en/product/desktop-memory/',
      models: [
        ['TeamGroup T-Force Vulcan 16GB DDR5-6000', '16GB • 1×16GB • DDR5-6000 • desktop UDIMM', 23800],
        ['TeamGroup T-Force Vulcan 32GB DDR5-6000 Kit', '32GB • 2×16GB • DDR5-6000 • dual-channel kit', 52999],
        ['TeamGroup T-Force Delta RGB 32GB DDR5-6000', '32GB • 2×16GB • DDR5-6000 • RGB • XMP/EXPO profiles', 58999],
        ['TeamGroup T-Create Expert 32GB DDR5-6000 Laptop SODIMM Kit', '32GB • 2×16GB • DDR5-6000 • laptop SODIMM kit • match supported speed', 59999],
        ['TeamGroup Elite 16GB DDR4-3200 Laptop SODIMM', '16GB • 1×16GB • DDR4-3200 • 260-pin laptop SODIMM', 11999]
      ]
    },
    Samsung: {
      maker: 'https://semiconductor.samsung.com/dram/module/',
      models: [
        ['Samsung 16GB DDR5-5600 Laptop SODIMM M425R2GA3BB0-CWM', '16GB • DDR5-5600 • CL46 • 262-pin laptop SODIMM • model M425R2GA3BB0-CWM', 22999],
        ['Samsung 32GB DDR5-5600 Laptop SODIMM', '32GB • DDR5-5600 • 262-pin laptop SODIMM • verify rank and device capacity', 44999],
        ['Samsung 16GB DDR4-3200 Laptop SODIMM M471A2K43EB1-CWE', '16GB • DDR4-3200 • CL22 • 260-pin laptop SODIMM • model M471A2K43EB1-CWE', 16999],
        ['Samsung 16GB DDR5-4800 Desktop UDIMM M323R2GA3BB0-CQK', '16GB • DDR5-4800 • CL40 • 288-pin desktop UDIMM • model M323R2GA3BB0-CQK', 25999],
        ['Samsung 32GB DDR5-5600 Desktop UDIMM', '32GB • DDR5-5600 • 288-pin desktop UDIMM • verify motherboard QVL and supported speed', 49999]
      ]
    }
  };
  Object.entries(memoryModels).forEach(([brand, range]) => addModels(brand, 'DESKTOP / LAPTOP MEMORY', 'Laptop & Desktop Memory', 'images/catalog/ram-desktop-udimm.png', range.maker, priceReferences.memory, range.models));

  const gpuPrices = {
    nvidia: [44999, 54999, 105999, 107999, 155000],
    amd: [49999, 62999, 89999, 114000, 123900]
  };
  const nvidiaCards = [
    ['RTX 5050 8GB GDDR6', '8GB GDDR6 • PCIe 5.0 • 550W PSU class • 1080p gaming/creator entry', 0],
    ['RTX 5060 8GB GDDR7', '8GB GDDR7 • PCIe 5.0 • 550W PSU class • 1080p high-refresh', 1],
    ['RTX 5060 Ti 16GB GDDR7', '16GB GDDR7 • PCIe 5.0 • 650W PSU class • 1440p and creator workloads', 2],
    ['RTX 5070 12GB GDDR7', '12GB GDDR7 • PCIe 5.0 • 650W PSU class • 1440p gaming', 3],
    ['RTX 5070 Ti 16GB GDDR7', '16GB GDDR7 • PCIe 5.0 • 750W PSU class • high-end 1440p/4K', 4]
  ];
  const gpuManufacturers = {
    ASUS: 'https://www.asus.com/motherboards-components/graphics-cards/all-series/',
    MSI: 'https://www.msi.com/Graphics-Cards',
    Gigabyte: 'https://www.gigabyte.com/Graphics-Card',
    Zotac: 'https://www.zotac.com/us/product/graphics_card',
    Inno3D: 'https://www.inno3d.com/',
    PNY: 'https://www.pny.com/geforce',
    GALAX: 'https://www.galax.com/en/graphics-card.html'
  };
  const nvidiaBrandNames = {
    ASUS: ['DUAL RTX 5050', 'DUAL RTX 5060', 'DUAL RTX 5060 Ti OC', 'PRIME RTX 5070', 'TUF Gaming RTX 5070 Ti'],
    MSI: ['VENTUS RTX 5050', 'VENTUS 2X RTX 5060', 'VENTUS 2X RTX 5060 Ti 16G', 'SHADOW 2X RTX 5070', 'VENTUS RTX 5070 Ti'],
    Gigabyte: ['WINDFORCE RTX 5050', 'WINDFORCE MAX RTX 5060', 'EAGLE MAX RTX 5060 Ti 16G', 'EAGLE RTX 5070', 'WINDFORCE RTX 5070 Ti'],
    Zotac: ['GAMING RTX 5050 Twin Edge', 'GAMING RTX 5060 Twin Edge OC', 'GAMING RTX 5060 Ti AMP 16GB', 'GAMING RTX 5070 Twin Edge', 'GAMING RTX 5070 Ti Solid Core'],
    Inno3D: ['RTX 5050 Twin X2', 'RTX 5060 Twin X2', 'RTX 5060 Ti 16GB Twin X2', 'RTX 5070 Twin X2', 'RTX 5070 Ti X3'],
    PNY: ['GeForce RTX 5050 VERTO', 'GeForce RTX 5060 VERTO', 'GeForce RTX 5060 Ti OC 16GB', 'GeForce RTX 5070 OC 12GB', 'GeForce RTX 5070 Ti OC 16GB'],
    GALAX: ['GeForce RTX 5050 1-Click OC', 'GeForce RTX 5060 1-Click OC', 'GeForce RTX 5060 Ti 16GB 1-Click OC', 'GeForce RTX 5070 1-Click OC', 'GeForce RTX 5070 Ti 1-Click OC']
  };
  Object.entries(nvidiaBrandNames).forEach(([brand, names]) => addModels(brand, 'GRAPHICS CARD', 'NVIDIA Graphics Cards', 'images/catalog/graphics-card-guide.svg', gpuManufacturers[brand], priceReferences.graphics,
    nvidiaCards.map(([chip, config, index], i) => [`${brand} ${names[i]}`, `${chip} • ${config}`, Math.round(gpuPrices.nvidia[index] * (1 + i * 0.012))])));

  const amdCards = [
    ['Radeon RX 9060 XT 8GB GDDR6', '8GB GDDR6 • PCIe 5.0 • 450W PSU class • 1080p/1440p entry', 0],
    ['Radeon RX 9060 XT 16GB GDDR6', '16GB GDDR6 • PCIe 5.0 • 550W PSU class • higher texture/creator headroom', 1],
    ['Radeon RX 9070 16GB GDDR6', '16GB GDDR6 • PCIe 5.0 • 650W PSU class • 1440p gaming', 2],
    ['Radeon RX 9070 XT 16GB GDDR6', '16GB GDDR6 • PCIe 5.0 • 750W PSU class • high-end 1440p/4K', 3],
    ['Radeon RX 9070 XT OC 16GB GDDR6', '16GB GDDR6 • factory-overclocked partner edition • PSU and case fit vary', 4]
  ];
  const amdBrandNames = {
    Sapphire: ['PULSE RX 9060 XT 8GB', 'PULSE RX 9060 XT 16GB', 'PURE RX 9070 16GB', 'PULSE RX 9070 XT 16GB', 'NITRO+ RX 9070 XT OC 16GB'],
    PowerColor: ['FIGHTER RX 9060 XT 8GB', 'REAPER RX 9060 XT 16GB', 'HELLHOUND RX 9070 16GB', 'HELLHOUND RX 9070 XT 16GB', 'RED DEVIL RX 9070 XT OC 16GB'],
    ASRock: ['CHALLENGER RX 9060 XT 8GB', 'STEEL LEGEND RX 9060 XT 16GB', 'CHALLENGER RX 9070 16GB', 'STEEL LEGEND RX 9070 XT 16GB', 'TAICHI RX 9070 XT OC 16GB']
  };
  const amdManufacturer = {
    Sapphire: 'https://www.sapphiretech.com/en/consumer',
    PowerColor: 'https://www.powercolor.com/',
    ASRock: 'https://www.asrock.com/Graphics-Card/'
  };
  Object.entries(amdBrandNames).forEach(([brand, names]) => addModels(brand, 'GRAPHICS CARD', 'AMD Radeon Graphics Cards', 'images/catalog/graphics-card-guide.svg', amdManufacturer[brand], priceReferences.graphics,
    amdCards.map(([chip, config, index], i) => [`${brand} ${names[i]}`, `${chip} • ${config}`, Math.round(gpuPrices.amd[index] * (1 + i * 0.01))])));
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
  const replacedStorageIds = new Set([...Array.from({ length: 14 }, (_, index) => 59 + index), ...Array.from({ length: 12 }, (_, index) => 195 + index)]);
  CCData.products = CCData.products.filter(item => !replacedStorageIds.has(Number(item.id)));
  CCData.products.forEach(item => {
    if (item.mainCategory === 'Storage & Memory') item.mainCategory = item.subCategory = storage;
  });
  const storageCategory = CCData.categories.find(category => category.name === 'Storage & Memory');
  if (storageCategory) {
    storageCategory.name = storage;
    storageCategory.description = 'Compare SSDs, hard drives, laptop and desktop memory, and graphics cards by model, configuration and current India price reference.';
  }
  if (CCData.categoryImages) {
    CCData.categoryImages[storage] = CCData.categoryImages[storage] || CCData.categoryImages['Storage & Memory'] || imageByCategory[storage];
    delete CCData.categoryImages['Storage & Memory'];
  }
  for (let index = additions.length - 1; index >= 0; index--) {
    if (replacedStorageIds.has(Number(additions[index].id))) additions.splice(index, 1);
  }
  CCData.products.push(...additions, ...componentCatalog);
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
  CCData.version = '14.0';
})();
