/* Current workstation models and assembled PC references for the CCTech catalog. */
(() => {
  if (typeof CCData === 'undefined') return;

  const workstationRows = [
    // HP Z workstations: official India workstation catalogue assets.
    ['HP','HP ZBook 8 G2i 14-inch Mobile Workstation','Mobile Workstations','Core Ultra 7 · 64GB DDR5 · 1TB SSD · 14-inch','https://hp.widen.net/content/fdu2cobo4f/png/fdu2cobo4f.png?w=800&h=600&dpi=72&color=ffffff00','https://www.hp.com/in-en/products/workstations/product-details/2104500071'],
    ['HP','HP Z2 Tower G1i Workstation','Desktop Workstations','Core Ultra 5 · 8GB DDR5 · 512GB SSD · expandable tower','https://hp.widen.net/content/zansv3yslk/png/zansv3yslk.png?w=800&h=600&dpi=72&color=ffffff00','https://www.hp.com/in-en/products/workstations/product-details/2104502417'],
    ['HP','HP Z4 G6i Workstation','Desktop Workstations','Intel Xeon 6 · 64GB DDR5 · 1TB SSD','https://hp.widen.net/content/qtkl1yxqvg/png/qtkl1yxqvg.png?w=800&h=600&dpi=72&color=ffffff00','https://www.hp.com/in-en/products/workstations/product-details/2104508350'],
    ['HP','HP Z8 Fury G6i Workstation','Desktop Workstations','Intel Xeon 6 · 64GB DDR5 · 1TB SSD · high-end tower','https://hp.widen.net/content/08dp66wlpo/png/08dp66wlpo.png?w=800&h=600&dpi=72&color=ffffff00','https://www.hp.com/in-en/products/workstations/product-details/2104508337'],
    ['HP','HP Z6 G5 A Workstation','Desktop Workstations','AMD Ryzen Threadripper PRO 9955WX · 64GB DDR5 · 2TB SSD','https://hp.widen.net/content/iotvrupcn5/png/iotvrupcn5.png?w=800&h=600&dpi=72&color=ffffff00','https://www.hp.com/in-en/products/workstations/product-details/2104500053'],

    // Dell Pro Precision: current Dell India workstation models.
    ['Dell','Dell Pro Precision 5 14 PW514261','Mobile Workstations','Core Ultra 5 · RTX PRO 500 option · 14-inch','https://i.dell.com/assetlink/img/en/laptop-pw514261-gray-gallery-1-dl1106yb-large.png?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=477&qlt=100,0&resMode=sharp2&size=477,402','https://www.dell.com/en-in/shop/cty/spd/dellproprecision514pw514261'],
    ['Dell','Dell Pro Precision 5 16S PW516260','Mobile Workstations','Core Ultra · Intel Arc graphics · 16-inch mobile workstation','https://i.dell.com/assetlink/img/global/notebook-precision-pw516260-fpr-8mp-ir-camera-wwan-gray-gallery-1-dl11084r-large.png?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=503&qlt=100,0&resMode=sharp2&size=503,402','https://www.dell.com/en-in/shop/laptop-computers/spd/dellproprecision516spw516260'],
    ['Dell','Dell Pro Precision 7 14 PW714260','Mobile Workstations','Core Ultra 7 · RTX PRO 500 option · 14-inch','https://i.dell.com/assetlink/img/global/notebook-pro-precision-pw714260-t-black-fpr-gallery-1-dl11083m-large.png?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=512&qlt=100,0&resMode=sharp2&size=512,402','https://www.dell.com/en-in/shop/laptop-computers/spd/dellproprecision714pw714260'],
    ['Dell','Dell Pro Precision 7 T1 Desktop PW7T1260','Desktop Workstations','Core Ultra 5/7/9 options · NVIDIA RTX PRO graphics options','https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/workstations/fixed-workstations/precision/dell-pro-precision-7-t1-pw7t1260/media-gallery/desktop-precision-pw7t1260-tower-black-gallery-1.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=254&qlt=100,0&resMode=sharp2&size=254,402','https://www.dell.com/en-in/shop/desktop-computers/spd/dellproprecision7t1pw7t1260'],
    ['Dell','Dell Pro Precision 9 T4 Desktop PW9T4260','Desktop Workstations','Intel Xeon 6 · scalable memory and pro graphics options','https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/workstations/fixed-workstations/precision/dell-pro-precision-9-t4-pw9t4260/media-gallery/desktop-dell-pro-precision-pw9t4260-premium-gallery-1.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=274&qlt=100,0&resMode=sharp2&size=274,402','https://www.dell.com/en-in/shop/cty/spd/dellproprecision9t4pw9t4260'],

    // Lenovo ThinkPad P and ThinkStation P workstations.
    ['Lenovo','Lenovo ThinkPad P16s Gen 5 AMD Mobile Workstation','Mobile Workstations','AMD Ryzen PRO · mobile workstation graphics · 16-inch','https://p4-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-p-series/LEN101T0173/thinkpad-p16s-gen-5-16-inch-amd-pdp-series.png?width=584&height=584','https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadp/lenovo-thinkpad-p16s-gen-5-16-inch-amd-mobile-workstation/len101t0173'],
    ['Lenovo','Lenovo ThinkPad P14s Gen 7 AMD Mobile Workstation','Mobile Workstations','AMD Ryzen PRO · 14-inch mobile workstation','https://p2-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-p-series/len101t0165/lenovo-thinkpad-p14s-gen-7-14-amd-series-tn.0b6d5ba757e1d525.png?width=584&height=584','https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadp/thinkpad-p14s-gen-7-14-inch-amd/len101t0165'],
    ['Lenovo','Lenovo ThinkPad P14s Gen 7 Intel Mobile Workstation','Mobile Workstations','Intel Core Ultra · 14-inch mobile workstation','https://p2-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-p-series/len101t0169/lenovo-thinkpad-p14s-gen-7-14-intel-series-tn.png?width=584&height=584','https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadp/lenovo-thinkpad-p14s-gen-7-14-inch-intel/len101t0169'],
    ['Lenovo','Lenovo ThinkStation P3 Tower Gen 2','Desktop Workstations','Intel Core Ultra · expandable tower · NVIDIA RTX options','https://p3-ofp.static.pub//fes/cms/2025/04/30/6qz7rldksho2c1lxy2c8wm2yiss1or594344.png?width=584&height=584','https://www.lenovo.com/in/en/p/workstations/thinkstationp/lenovo-thinkstation-p3-tower-gen-2-intel-workstation/len102s0019'],
    ['Lenovo','Lenovo ThinkStation P3 Tiny Gen 2','Desktop Workstations','Compact 1L workstation · Intel Core · professional graphics options','https://p3-ofp.static.pub//fes/cms/2025/05/09/i4livwii0fdxk7zeh3zhwatxbi57z9232541.png?width=584&height=584','https://www.lenovo.com/in/en/p/workstations/thinkstationp/lenovo-thinkstation-p3-tiny-gen-2-intel/len102s0021'],

    // ASUS ProArt creator workstations.
    ['ASUS','ASUS ProArt P14 H7407','Mobile Workstations','NVIDIA RTX Spark · 24GB/1TB configurations · 14-inch 3K OLED','https://dlcdnwebimgs.asus.com/gain/1592e5f6-8a5b-487e-bbef-cb90d030c25a/w185/fwebp','https://www.asus.com/in/laptops/for-creators/proart/proart-p14-h7407/'],
    ['ASUS','ASUS ProArt P16 H7607','Mobile Workstations','NVIDIA RTX Spark · 64GB or 128GB · 16-inch 4K OLED','https://dlcdnwebimgs.asus.com/gain/db815677-1e89-4035-bc04-729491f4386e/w185/fwebp','https://www.asus.com/in/laptops/for-creators/proart/proart-p16-h7607/'],
    ['ASUS','ASUS ProArt PZ14 HT7407','Mobile Workstations','Snapdragon X2 Elite · detachable creator workstation · 14-inch OLED','https://dlcdnwebimgs.asus.com/gain/3724e2c3-d1c7-45a9-9d87-43d2db53b2dc/w185/fwebp','https://www.asus.com/in/laptops/for-creators/proart/proart-pz14-ht7407/'],
    ['ASUS','ASUS ProArt P16 H7606','Mobile Workstations','AMD Ryzen AI 9 · NVIDIA GeForce RTX 50 series · 16-inch OLED','https://dlcdnwebimgs.asus.com/gain/6e18d750-7a62-4bd8-9053-e60385eaaef5/w185/fwebp','https://www.asus.com/in/laptops/for-creators/proart/proart-p16-h7606/'],
    ['ASUS','ASUS ProArt PX13 HN7306','Mobile Workstations','AMD Ryzen AI Max · up to 128GB unified memory · 13-inch convertible OLED','https://dlcdnwebimgs.asus.com/files/media/202509/3f490dc2-ae53-407d-bb8d-daa74c3709f8/v3/features/images/large/1x/kv.jpg','https://www.asus.com/laptops/for-home/proart/proart-px13-hn7306/'],

    // Acer Veriton workstation family listed by Acer India.
    ['Acer','Acer Veriton RI110 AI Mini Workstation','Desktop Workstations','Intel Core Ultra X7 · compact workstation for hybrid AI workloads','https://images.acer.com/is/image/acer/Acer-Veriton-%20RI110-03?$Series-Component-L$','https://www.acer.com/in-en/desktops-and-all-in-ones/veriton-workstations'],
    ['Acer','Acer Veriton GN100 AI Mini Workstation','Desktop Workstations','NVIDIA GB10 Grace Blackwell Superchip · compact AI workstation','https://images.acer.com/is/image/acer/GN100-03?$Series-Component-L$','https://www.acer.com/in-en/desktops-and-all-in-ones/veriton-workstations'],
    ['Acer','Acer Veriton RA110 AI Mini Workstation VRA110-STXH','Desktop Workstations','AMD Ryzen AI Max+ 395 · compact AI development workstation','https://images.acer.com/is/image/acer/RA110-01?$Series-Component-L$','https://www.acer.com/in-en/desktops-and-all-in-ones/veriton-workstations'],
    ['Acer','Acer Veriton RA100 AI Mini Workstation','Desktop Workstations','AMD Ryzen AI Max+ 395 · up to 4TB SSD · compact creator system','https://images.acer.com/is/image/acer/RA100-01?$Series-Component-L$','https://www.acer.com/in-en/desktops-and-all-in-ones/veriton-workstations'],
    ['Acer','Acer Veriton Vero 8000 Mid Tower Workstation','Desktop Workstations','Expandable professional tower for engineering and AI workflows','https://images.acer.com/is/image/acer/acer-veriton-vero-8000-mid-tower-workstation-vvm8720gt-with-odd-with-sd-card-with-smart-card-01-1?$Series-Component-L$','https://www.acer.com/in-en/desktops-and-all-in-ones/veriton-workstations']
  ];

  const workstationProducts = workstationRows.map((r, i) => ({
    id: 5100 + i,
    name: r[1], mainCategory: 'Workstations', subCategory: 'Workstations',
    catalogSubCategory: r[2], brand: r[0], condition: 'NEW', price: 0,
    priceOnRequest: true, type: r[2] === 'Mobile Workstations' ? 'MOBILE WORKSTATION' : 'DESKTOP WORKSTATION',
    image: r[4], manufacturerUrl: r[5], config: r[3],
    desc: `Professional workstation model from the official ${r[0]} catalogue. Configurations, availability and final price are confirmed by CCTech on enquiry.`
  }));

  // Five complete pre-built configurations from MD Computers; prices are India retail snapshots.
  const assembledRows = [
    ['MD Gaming Pre-Build PC I','AMD Ryzen 5 5600GT · ASUS Dual RX 7600 EVO OC 8GB · 8GB DDR4 · 500GB NVMe · Corsair CX550','Gaming Desktop',98204,'https://mdcomputers.in/image/catalog/cabinet/msi/mag-forge-130a-airflow/mag-forge-130a-airflow-image-main.webp','https://mdcomputers.in/build_your_pc/view_custom_pc/gaming-pre-build-pc-i'],
    ['MD WarriorX 01 Pre-Built PC','Intel Core i5-14400F · MSI RTX 3050 6GB · 16GB DDR5 · 500GB NVMe · DeepCool 550W','Entry Gaming Desktop',94208,'https://mdcomputers.in/image/catalog/cabinet/ant-esports/crystal-neo-mini/crystal-neo-mini-image-main.webp','https://mdcomputers.in/build_your_pc/view_custom_pc/WarriorX01-pre-built-pc'],
    ['MD Gaming Pre-Built PC II','AMD Ryzen 5 5600X · ASUS Dual RTX 5060 Ti 16GB · 16GB DDR4 · 1TB NVMe · 240mm liquid cooler','1440p Gaming Desktop',171465,'https://mdcomputers.in/image/catalog/cabinet/ant-esports/crystal-x7-black/crystal-x7-black-image-main0.webp','https://mdcomputers.in/build_your_pc/view_custom_pc/gaming-pre-build-pc-ii'],
    ['MD HorizonX-02 Pre-Built PC','Intel Core i5-14600K · ASUS Dual RTX 5060 Ti 16GB · 32GB DDR5 · 500GB NVMe · 240mm liquid cooler','Creator & Gaming Desktop',221322,'https://mdcomputers.in/image/catalog/cabinet/msi/pro-forge-m051a/msi-pro-forge-m051a-rgb-black-case-main.webp','https://mdcomputers.in/build_your_pc/view_custom_pc/HorizonX-02-pre-built-pc'],
    ['MD War Hammer Pre-Built PC III','AMD Ryzen 7 5800X · ASUS Prime RX 9060 XT 8GB · 16GB DDR4 · 1TB NVMe · 750W Gold PSU','Gaming & Editing Desktop',130657,'https://mdcomputers.in/image/catalog/cabinet/ant-esports/ice-590tg/ice-590tg-image-main.jpg','https://mdcomputers.in/build_your_pc/view_custom_pc/war-hammer-pre-build-pc-iii']
  ];
  const assembledProducts = assembledRows.map((r, i) => ({
    id: 5200 + i,
    name: r[0], mainCategory: 'Laptops & Desktops', subCategory: 'Laptops & Desktops',
    catalogSubCategory: `Assembled PCs · ${r[2]}`, brand: 'Custom Build', condition: 'NEW',
    price: r[3], type: 'ASSEMBLED PC', image: r[4], manufacturerUrl: r[5], config: r[1],
    desc: `Configuration and indicative India price checked from the MD Computers pre-built listing on 15 Dec 2026. CCTech can quote an equivalent build; confirm component substitutions, stock, warranty and final price before order.`
  }));

  const oldIds = new Set([9,10,11,27,28,136,137,138,139,140,141,142,147]);
  CCData.products = CCData.products.filter(p => !oldIds.has(Number(p.id)));
  CCData.products.push(...workstationProducts, ...assembledProducts);
  CCData.version = '12.1';
  window.CCTechWorkstationCatalog = { workstationBrands: ['HP','Dell','Lenovo','ASUS','Acer'], modelsPerBrand: 5, assembledPCs: assembledProducts.length, checked: '2026-12-15' };
})();
