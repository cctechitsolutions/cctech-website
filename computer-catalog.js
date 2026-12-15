/* Current manufacturer-listed laptop and desktop families for the CCTech catalog.
   Prices are indicative snapshots checked 15 Dec 2026; quote-only SKUs are explicit. */
(function () {
  if (typeof CCData === 'undefined') return;
  const laptops = [];
  const desktops = [];
  const brandCodes = { HP: 40, ASUS: 41, Lenovo: 42, Acer: 43, Dell: 44 };
  const add = (target, brand, rows, kind) => rows.forEach((r, i) => target.push({
    id: 400 + (brandCodes[brand] * 10) + i + (kind === 'DESKTOP' ? 100 : 0),
    name: r[0], mainCategory: 'Laptops & Desktops', subCategory: 'Laptops & Desktops',
    catalogSubCategory: `${brand} · ${kind === 'DESKTOP' ? 'Desktops' : 'Laptops'}`,
    brand, condition: 'NEW', price: r[2] || 0, priceOnRequest: !r[2], type: kind,
    image: r[3], manufacturerUrl: r[4], config: r[1],
    desc: `${r[5] || 'Official manufacturer model family.'} Manufacturer-listed price checked 15 Dec 2026; confirm live price, configuration and availability with CCTech.`
  }));

  // Official product imagery hosted by the respective manufacturers.
  const hpLap = 'https://www.hp.com/in-en/shop/media/catalog/product/8/c/8c528769-9aa5-4ff5-a381-75c5daaa5164.png?store=in-en&image-type=image&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpGame = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c1_rokuophir_15_performance-blue_nonfpr_core-set_front_4794511.png?store=in-en&image-type=image&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpOmen = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c1_omen_16_shadow_black_nt_nonfpr_4-zone_lol_art_screen_core_set_front_whitebg_3970413_1.png?store=in-en&image-type=image&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpDesk = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c1_omnidesk_16l_ff_jet_black_gray_wood_coreset_frontright_m2937355_4036051.png?store=in-en&image-type=image&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpSlim = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c1_omnidesk_kaohsiung_sff_jet_black_meteor_silver_coreset_frontright_m2939552_1_.png?store=in-en&image-type=image&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpGamingDesk = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c2_omen_snowball_stealth_35l_shadowblack_coreset_frontright_4385852.png?store=in-en&image-type=image&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const asus = 'https://dlcdnwebimgs.asus.com/gain/';
  const lenovoIdea = 'https://p3-ofp.static.pub/ShareResource/optimized/IdeaPad-Slim-3i-Gen11-15-Intel/lenovo-ideapad-slim-3i-gen-11-15-intel-series-tn.png';
  const lenovoThink = 'https://p1-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-e-series/len101t0167/lenovo-thinkpad-e14-gen-8-14-intel-series-tn.png';
  const lenovoGaming = 'https://p2-ofp.static.pub/ShareResource/optimized/pdp/loq/loq-15-series/LEN101Q0019/series-tn-laptop-front-facing.png';
  const lenovoLegion = 'https://p3-ofp.static.pub/ShareResource/optimized/pdp/legion/legion-5-series/len101g0050/hero-front-facing.png';
  const lenovoDesk = 'https://p4-ofp.static.pub/ShareResource/optimized/pdp/ideacentre/ideacentre-tower-series/LEN102D0039/series-tn-tower-front-facing.png';
  const lenovoTiny = 'https://p3-ofp.static.pub/ShareResource/optimized/pdp/thinkcentre/thinkcentre-neo-series/len102c0082/lenovo-thinkcentre-neo-50q-gen-6-intel-lnl-series-tn.png';
  const acerLaptop = 'https://store.acer.com/en-in/media/catalog/product/cache/1/image/600x/9df78eab33525d08d6e5fb8d27136e95/a/s/aspire_3_a315-24p_oblique.png';
  const acerGaming = 'https://store.acer.com/en-in/media/catalog/product/cache/1/image/600x/9df78eab33525d08d6e5fb8d27136e95/n/i/nitro_v_15_oblique.png';
  const acerDesk = 'https://store.acer.com/en-in/media/catalog/product/cache/1/image/600x/9df78eab33525d08d6e5fb8d27136e95/v/e/veriton_z_aio.png';
  const genericImage = CCData.categoryImages?.default || '';
  const dellLap = genericImage;
  const dellDesk = genericImage;

  add(laptops, 'HP', [
    ['HP OmniBook 3 AI 14-ht0218TU','Core 3-304 · 8GB · 512GB SSD · 14-inch',72999,hpLap,'https://www.hp.com/in-en/shop/listings/laptops?segment=home','Popular everyday thin-and-light family.'],
    ['HP OmniBook 5 AI 14-mh0045TU','Core 5-320 · 16GB · 512GB SSD · 14-inch',127799,hpLap,'https://www.hp.com/in-en/shop/listings/laptops?segment=home','Popular productivity family.'],
    ['HP OmniBook 7 AI 14-fr0116TU','Core Ultra · configuration varies',179999,hpLap,'https://www.hp.com/in-en/shop/products/laptops/hp-omnibook-7-laptop-ai-14-fr0116tu-bk6n6pa-acj','Premium portable family.'],
    ['HP Victus Gaming 15-fb3385AX','Ryzen 7 7445HS · 16GB · 512GB SSD · RTX 4050',142990,hpGame,'https://www.hp.com/in-en/shop/listings/laptops?subbrand=victus','Popular entry gaming laptop.'],
    ['HP OMEN Gaming Laptop 16','Gaming family · exact configuration varies',0,hpOmen,'https://www.hp.com/in-en/shop/listings/laptops?subbrand=omen','Performance gaming family; request current configuration and price.']
  ], 'LAPTOP');
  add(desktops, 'HP', [
    ['HP OmniDesk M02-0004in','Ryzen 5 8500G · 8GB · 512GB SSD',64000,hpDesk,'https://www.hp.com/in-en/shop/products/desktops/hp-omnidesk-desktop-m02-0004in-pc-d30qcpa-acj'],
    ['HP OmniDesk Slim S03-0014in','Core i5-14400 · 8GB · 512GB SSD',84999,hpSlim,'https://www.hp.com/in-en/shop/listings/desktops'],
    ['HP OmniDesk Slim S03-0033in','Core i5-14400 · 16GB · 512GB SSD',102499,hpSlim,'https://www.hp.com/in-en/shop/listings/desktops'],
    ['HP OMEN 16L Desktop','Gaming tower · configuration varies',0,hpGamingDesk,'https://www.hp.com/in-en/shop/desktops/personal-desktops.html'],
    ['HP OMEN 35L Desktop','Gaming tower · configuration varies',0,hpGamingDesk,'https://www.hp.com/in-en/shop/desktops/personal-desktops.html']
  ], 'DESKTOP');

  add(laptops, 'ASUS', [
    ['ASUS Vivobook 15 (X1504)','Everyday laptop · configurations vary',38990,asus+'e3eabdaa-5185-47e2-949e-d6607d485e8b/','https://www.asus.com/in/store/laptops/','Popular everyday series.'],
    ['ASUS Vivobook 16 (X1607)','16-inch productivity laptop · configurations vary',52990,asus+'abaf05d1-0484-4d6d-85d6-db4c92516dfe/','https://www.asus.com/in/store/laptops/','Large-screen productivity series.'],
    ['ASUS Zenbook 14 OLED (UX3480)','Premium 14-inch OLED · starting configuration',160990,asus+'f1e92096-18c3-4e09-b8b5-a8d2654ecf24/','https://www.asus.com/in/store/laptops/','Popular premium ultraportable.'],
    ['ASUS TUF Gaming A15','Gaming laptop · configurations vary',110990,asus+'38416efd-d849-472e-9266-1e42cc537dd8/','https://www.asus.com/in/store/laptops/','Popular gaming family.'],
    ['ASUS TUF Gaming A16','Gaming laptop · configurations vary',0,asus+'5bf48b39-9ae2-45c5-a9c1-2036c7bbb54f/','https://www.asus.com/in/store/laptops/','Current gaming lineup; quote current India SKU.']
  ], 'LAPTOP');
  add(desktops, 'ASUS', [
    ['ASUS V500 SFF (V501SV)','Small form factor desktop · configuration varies',59990,asus+'9b118b82-f4dd-4b14-9e16-96db5277bb00/','https://www.asus.com/in/displays-desktops/tower-pcs/all-series/filter?Spec=342888'],
    ['ASUS V500 Mini Tower (V501MV)','Mini tower · configuration varies',57990,asus+'fa7123cf-00b1-409b-8ef0-965ec1b37f28/','https://www.asus.com/in/displays-desktops/tower-pcs/all-series/filter?Spec=342888'],
    ['ASUS V500 Mini Tower (V500MV)','Mini tower · up to Core i7 / RTX 4060 options',65990,asus+'77a40754-1a37-47eb-8347-8dc9a832a685/','https://www.asus.com/in/displays-desktops/tower-pcs/asus-desktop/asus-v500-mini-tower-v500mv/'],
    ['ASUS ExpertCenter D5 Tower','Business desktop · configuration varies',0,asus+'9b118b82-f4dd-4b14-9e16-96db5277bb00/','https://www.asus.com/in/displays-desktops/tower-pcs/'],
    ['ASUS ExpertCenter D7 Tower','Business desktop · configuration varies',0,asus+'fa7123cf-00b1-409b-8ef0-965ec1b37f28/','https://www.asus.com/in/displays-desktops/tower-pcs/']
  ], 'DESKTOP');

  add(laptops, 'Lenovo', [
    ['Lenovo IdeaPad Slim 3 15-inch','Core 5 · 16GB · 512GB SSD',95490,lenovoIdea,'https://www.lenovo.com/buy/in/en/intel/ideapad-3-series-ips-0acz00a','Popular everyday laptop family.'],
    ['Lenovo ThinkPad E14','Core Ultra 5 · 16GB · 512GB SSD',114991,lenovoThink,'https://www.lenovo.com/buy/in/en/intel/e14-lightweight-laptops-0acz00a','Popular business laptop family.'],
    ['Lenovo LOQ 15','Gaming laptop · configuration varies',190990,lenovoGaming,'https://www.lenovo.com/buy/in/en/intel/luna-grey-loq-laptops-0aaz00a','Popular gaming family.'],
    ['Lenovo Legion 5','Performance gaming laptop · configuration varies',221100,lenovoLegion,'https://www.lenovo.com/buy/in/en/intel/gaming-laptops-for-home-use-0acz00a','Premium gaming family.'],
    ['Lenovo ThinkPad T14','Business laptop · configuration varies',0,lenovoThink,'https://www.lenovo.com/in/en/c/laptops/thinkpad/thinkpadt/','Quote current configuration.']
  ], 'LAPTOP');
  add(desktops, 'Lenovo', [
    ['Lenovo IdeaCentre Tower','Core i3 configuration · 8GB · 512GB SSD',74541,lenovoDesk,'https://www.lenovo.com/buy/in/en/intel/gen4-pcie-desktops-0acz00a'],
    ['Lenovo IdeaCentre Tower RTX','Core Ultra 5 · 16GB · 512GB SSD · RTX 3050',130991,lenovoDesk,'https://www.lenovo.com/buy/in/en/intel/fast-graphics-desktop-pcs-0acz00a'],
    ['Lenovo ThinkCentre M70q Gen 5','Tiny business desktop · configuration varies',88224,lenovoTiny,'https://www.lenovo.com/buy/in/en/intel/tiny-desktops-and-all-in-ones-0acz00a'],
    ['Lenovo ThinkCentre M90q Gen 5','Tiny business desktop · configuration varies',97973,lenovoTiny,'https://www.lenovo.com/buy/in/en/intel/tiny-desktops-and-all-in-ones-0acz00a'],
    ['Lenovo ThinkCentre Neo 50t','Business tower · configuration varies',0,lenovoDesk,'https://www.lenovo.com/in/en/c/desktops/thinkcentre/']
  ], 'DESKTOP');

  add(laptops, 'Acer', [
    ['Acer Aspire 3','Everyday laptop · configuration varies',44899,acerLaptop,'https://store.acer.com/en-in/laptops/aspire/aspire-3','Popular value series.'],
    ['Acer Aspire 5','Core Ultra 5 · configuration varies',84999,acerLaptop,'https://store.acer.com/en-in/laptops/','Productivity laptop family.'],
    ['Acer Swift Neo 14','Core Ultra 5 · 16GB · 512GB SSD',79999,acerLaptop,'https://store.acer.com/en-in/laptops/swift','Portable thin-and-light family.'],
    ['Acer Nitro V 15','Gaming laptop · configuration varies',164990,acerGaming,'https://store.acer.com/en-in/laptops','Popular gaming series.'],
    ['Acer Predator Helios Neo 16','Core i7 · RTX 5070 · 16GB · 1TB SSD',279999,acerGaming,'https://store.acer.com/en-in/laptops/gaming/predator-helios','High-performance gaming series.']
  ], 'LAPTOP');
  add(desktops, 'Acer', [
    ['Acer Veriton Z2724G AIO','23.8-inch AIO · Ryzen 7 Pro · 16GB · 512GB SSD',195999,acerDesk,'https://store.acer.com/en-in/desktops'],
    ['Acer Veriton Z2724G AIO 32GB','23.8-inch AIO · Ryzen 7 Pro · 32GB · 1TB SSD',225999,acerDesk,'https://store.acer.com/en-in/desktops'],
    ['Acer Veriton VZ6734GT AIO','Core Ultra 7 · 16GB · 512GB SSD',200599,acerDesk,'https://store.acer.com/en-in/desktops'],
    ['Acer Veriton VZ6734GT AIO 32GB','Core Ultra 7 · 32GB · 1TB SSD',225999,acerDesk,'https://store.acer.com/en-in/desktops'],
    ['Acer Aspire XC Desktop','Core i5 · 16GB · 512GB SSD',82990,acerDesk,'https://store.acer.com/en-in/acer-aspire-xc-1760-desktop-intel-core-i5-14400-processor-windows-11-home-ms-office-16-gb-ram-512gb-ssd-wi-fi-bluetooth-support-usb-keyboard-104-keys-and-usb-mouse-black']
  ], 'DESKTOP');

  add(laptops, 'Dell', [
    ['Dell 14 (DC14250)','Dell 14 series · configuration varies',154709,dellLap,'https://www.dell.com/en-in/shop/work-from-home-deals/spd/inspiron-14-5430-laptop','Official Dell India starting listing; verify SKU.'],
    ['Dell 14 (DC14255)','Dell 14 series · configuration varies',168184,dellLap,'https://www.dell.com/en-in/shop/work-from-home-deals/spd/inspiron-14-5430-laptop'],
    ['Dell 16 (DC16250)','16-inch laptop · configuration varies',169790,dellLap,'https://www.dell.com/en-in/shop/cty/spd/inspiron-16-7630-laptop'],
    ['Dell Pro 14','Business laptop · configuration varies',0,dellLap,'https://www.dell.com/en-in/shop/laptop-notebook-computers/spd/dellpro14laptoppc14255'],
    ['Dell Pro 16 Plus','Business laptop · configuration varies',0,dellLap,'https://www.dell.com/en-in/shop/laptop-notebook-computers/spd/dellproplus16laptoppb16250']
  ], 'LAPTOP');
  add(desktops, 'Dell', [
    ['Dell Pro Slim Desktop QCS1250','Business slim tower · configuration varies',0,dellDesk,'https://www.dell.com/en-in/shop/desktops/spd/dellproslimqcs1250'],
    ['Dell Pro Tower','Business tower · configuration varies',0,dellDesk,'https://www.dell.com/en-in/shop/desktops'],
    ['Dell Pro Micro','Compact business desktop · configuration varies',0,dellDesk,'https://www.dell.com/en-in/shop/desktops'],
    ['Dell Pro 24 All-in-One QC24250','23.8-inch AIO · configuration varies',0,dellDesk,'https://www.dell.com/en-in/shop/desktops/spd/dellpro24allinone65wqc24250'],
    ['Dell Pro Max Tower','Professional workstation tower · configuration varies',0,dellDesk,'https://www.dell.com/en-in/shop/computer-pcs/lp/dell-pro-max-pcs']
  ], 'DESKTOP');

  const replacedIds = new Set([20,21,22,23,24,25,26,27,28,230,231,232,233,234]);
  CCData.products = CCData.products.filter(p => !replacedIds.has(Number(p.id)));
  CCData.products.push(...laptops, ...desktops);
  window.CCTechComputerCatalog = { brands: ['HP','ASUS','Lenovo','Acer','Dell'], laptopsPerBrand: 5, desktopsPerBrand: 5, checked: '2026-12-15' };
})();
