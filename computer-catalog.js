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
  const hpLap = 'https://www.hp.com/in-en/shop/media/catalog/product/8/c/8c528769-9aa5-4ff5-a381-75c5daaa5164.png?store=in-en&image-type=image&auto=avif&quality=100&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpOmni5 = 'https://www.hp.com/in-en/shop/media/catalog/product/k/u/kudle_omnibook_14_cs_softhoneydew_tnt_bl_win11_catalog_front_8103362_1.png?store=in-en&image-type=image&auto=avif&quality=100&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpOmni7 = 'https://www.hp.com/in-en/shop/media/catalog/product/h/p/hp-omnibook-7-14-inch-laptop-ai-pc-agusta-meteorsilver-front.png?store=in-en&image-type=image&auto=avif&quality=100&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpGame = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c1_rokuophir_15_performance-blue_nonfpr_core-set_front_4794511.png?store=in-en&image-type=image&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpOmen = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c1_omen_16_shadow_black_nt_nonfpr_4-zone_lol_art_screen_core_set_front_whitebg_3970413_1.png?store=in-en&image-type=image&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpDesk = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c1_omnidesk_16l_ff_jet_black_gray_wood_coreset_frontright_m2937355_4036051.png?store=in-en&image-type=image&auto=avif&quality=100&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpSlim = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c1_omnidesk_kaohsiung_sff_jet_black_meteor_silver_coreset_frontright_m2939552_1_.png?store=in-en&image-type=image&auto=avif&quality=100&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpOmen16L = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c1_omen_16l_n1_mentaliraptorl_shadbl_coreset_frontright_6516601_1_2.png?store=in-en&image-type=image&auto=avif&quality=100&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpGamingDesk = 'https://www.hp.com/in-en/shop/media/catalog/product/2/5/25c2_omen_snowball_stealth_35l_shadowblack_coreset_frontright_4385852.png?store=in-en&image-type=image&auto=avif&quality=100&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const hpOmen45 = 'https://www.hp.com/in-en/shop/media/catalog/product/o/m/omen_articuno_45l_rtx5080_4x16_kfury64gb_coreset_frontright_alpha_3644142.png?store=in-en&image-type=image&auto=avif&quality=100&format=jpg&bg-color=ffffff&type=image-product&width=600&fit=bounds';
  const asus = 'https://dlcdnwebimgs.asus.com/gain/';
  const asusExpertD5Sff = 'https://dlcdnwebimgs.asus.com/files/media/613b8819-3692-4039-8c16-97bb93958906/images/D500SE.webp';
  const asusExpertD5Mini = 'https://dlcdnwebimgs.asus.com/files/media/93fe4c17-1924-4541-bc78-a29be1479b08/images/D500MD.webp';
  const lenovoIdea = 'https://p3-ofp.static.pub/ShareResource/optimized/IdeaPad-Slim-3i-Gen11-15-Intel/lenovo-ideapad-slim-3i-gen-11-15-intel-series-tn.png';
  const lenovoThink = 'https://p1-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-e-series/len101t0167/lenovo-thinkpad-e14-gen-8-14-intel-series-tn.png';
  const lenovoThink7 = 'https://p2-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-e-series/len101t0143/lenovo-thinkpad-e14-gen-7-14-intel-series-tn.png';
  const lenovoT14 = 'https://p2-ofp.static.pub/ShareResource/optimized/thinkpad/thinkpad-t/len101t0154/lenovo-thinkpad-t14-gen-7-14-intel-series-tn.png?width=584&height=584';
  const lenovoGaming = 'https://p2-ofp.static.pub/ShareResource/optimized/pdp/loq/loq-15-series/LEN101Q0019/series-tn-laptop-front-facing.png';
  const lenovoLegion = 'https://p3-ofp.static.pub/ShareResource/optimized/pdp/legion/legion-5-series/len101g0050/hero-front-facing.png';
  const lenovoDesk = 'https://p4-ofp.static.pub/ShareResource/optimized/pdp/ideacentre/ideacentre-tower-series/LEN102D0039/series-tn-tower-front-facing.png';
  const lenovoTiny = 'https://p2-ofp.static.pub//fes/cms/2024/06/14/do1fzbi28wnksnij7fzkecklm57hm3851668.png?width=584&height=584';
  const lenovoTinyAlt = 'https://p1-ofp.static.pub//fes/cms/2024/05/08/fd9cg6x73g8wq3g99j984ofewjnv9y812529.png?width=584&height=584';
  const lenovoNeo50q = 'https://p3-ofp.static.pub/ShareResource/optimized/pdp/thinkcentre/thinkcentre-neo-series/len102c0082/lenovo-thinkcentre-neo-50q-gen-6-intel-lnl-series-tn.png';
  const lenovoTower = 'https://p4-ofp.static.pub/ShareResource/optimized/pdp/ideacentre/ideacentre-tower-series/LEN102D0039/series-tn-tower-front-facing.png';
  const lenovoTowerAlt = 'https://p4-ofp.static.pub/ShareResource/optimized/pdp/ideacentre/ideacentre-tower-series/LEN102D0039/hero-tower-front-facing.png';
  const acerA3 = 'https://static-ecapac.acer.com/media/catalog/product/b/a/base_image_15_un.34qsi.00y.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600';
  const acerA5 = 'https://static-ecapac.acer.com/media/catalog/product/f/r/frame--1_19_un.37rsi.003.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600';
  const acerSwift = 'https://static-ecapac.acer.com/media/catalog/product/f/r/frame_1_1__un.37tsi.005.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600';
  const acerNitro = 'https://static-ecapac.acer.com/media/catalog/product/f/r/frame-0_34_un.u7bsi.004.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600';
  const acerPredator = 'https://static-ecapac.acer.com/media/catalog/product/f/r/frame-67_1_un.u42si.006.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600';
  const acerDeskZ = 'https://static-ecapac.acer.com/media/catalog/product/i/m/image1_ud.34wsi.026.png?optimize=high&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600&format=jpeg';
  const acerDeskV = 'https://static-ecapac.acer.com/media/catalog/product/i/m/image_ud.r4dsi.00p.png?optimize=high&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600&format=jpeg';
  const acerAioC24 = 'https://static-ecapac.acer.com/media/catalog/product/1/_/1_186_3_ud.311si.01g.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600';
  const acerAspireXC = 'https://static-ecapac.acer.com/media/catalog/product/f/r/frame-1_17_ud.351si.03g.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600';
  const acerAioC27 = 'https://static-ecapac.acer.com/media/catalog/product/5/1/51xtnn7dhil._sx679__ud.311si.01f.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600';
  const dellStore = 'https://dellstatic.luroconnect.com/media/catalog/product/';
  const dellLap = dellStore + 'd/e/dell_dc15255-laptop-bk_2.png';
  const dell14New = dellStore + 'l/a/laptop-d14261-platinum-hd-rgb-silver-gallery-1-dl117wbh-large_1_.png';
  const dell15New = dellStore + 'l/a/laptop-d15261-platinum-hd-rgb-silver-gallery-1-dl119nuh-large_1.png';
  const dell15Ryzen = dellStore + 'n/o/notebook-15-d15265-nt-gray-cart-480-front.png';
  const dell14Pro = dellStore + 'd/e/dell-dc14250-laptop_1_1.png';
  const dellMicro = dellStore + 'cache/3e13cd54424f3c497e84fce3a85b5570/d/e/dell-pro-qcm1250-micro-desktop-c-00015rf000-bk_bto106_qcm1250_i2x.png';
  const dellSlim = dellStore + 'd/e/dell-pro-qcs1250-small-desktop-c-00115rf000-bk-nonodd_bto107_qcs1250_i2x.png';
  const dellSlimPlus = dellStore + 'cache/3e13cd54424f3c497e84fce3a85b5570/d/e/dell-pro-qbs1250-slim-desktop-c-00015rf000-bk-nonodd_bto103_qbs1250_i2x.png';
  const dellAio = dellStore + 'cache/3e13cd54424f3c497e84fce3a85b5570/d/e/desktop-aio-dell-pro-qc24251-wired-fixst-fhd-bk-gallery-1_4_copy_3.png';
  const dellTower = dellStore + 'd/e/dell-pro-qct1255-tower-desktop-c-00015rf000-bk-nonodd_bto517_qct1255_i2x.png';

  add(laptops, 'HP', [
    ['HP OmniBook 3 AI 14-ht0218TU','Core 3-304 · 8GB · 512GB SSD · 14-inch',72999,hpLap,'https://www.hp.com/in-en/shop/listings/laptops?segment=home','Popular everyday thin-and-light family.'],
    ['HP OmniBook 5 AI 14-mh0045TU','Core 5-320 · 16GB · 512GB SSD · 14-inch',127799,hpOmni5,'https://www.hp.com/in-en/shop/listings/laptops?segment=home','Popular productivity family.'],
    ['HP OmniBook 7 AI 14-fr0116TU','Core Ultra 7 255H · 32GB · 1TB SSD · 14-inch OLED',179999,hpOmni7,'https://www.hp.com/in-en/shop/products/laptops/hp-omnibook-7-laptop-ai-14-fr0116tu-bk6n6pa-acj','Premium portable family.'],
    ['HP Victus Gaming 15-fb3385AX','Ryzen 7 7445HS · 16GB · 512GB SSD · RTX 4050',142990,hpGame,'https://www.hp.com/in-en/shop/listings/laptops?subbrand=victus','Popular entry gaming laptop.'],
    ['HP OMEN Gaming Laptop 16','Gaming family · exact configuration varies',0,hpOmen,'https://www.hp.com/in-en/shop/listings/laptops?subbrand=omen','Performance gaming family; request current configuration and price.']
  ], 'LAPTOP');
  add(desktops, 'HP', [
    ['HP OmniDesk M02-0004in','Ryzen 5 8500G · 8GB · 512GB SSD',64000,hpDesk,'https://www.hp.com/in-en/shop/products/desktops/hp-omnidesk-desktop-m02-0004in-pc-d30qcpa-acj'],
    ['HP OmniDesk Slim S03-0033in','Core i5-14400 · 16GB · 512GB SSD',102499,hpSlim,'https://www.hp.com/in-en/shop/listings/desktops'],
    ['HP OMEN 16L TG03-0012in','Core Ultra 7 · RTX 5060 · 32GB · 1TB SSD',241999,hpOmen16L,'https://www.hp.com/in-en/shop/listings/desktops'],
    ['HP OMEN 35L GT17-0002in','Ryzen 7 · RTX 5070 · 32GB · 1TB SSD',297799,hpGamingDesk,'https://www.hp.com/in-en/shop/listings/desktops'],
    ['HP OMEN 45L GT22-3002in','Core Ultra 9 · RTX 5080 · 64GB · 2TB SSD',567699,hpOmen45,'https://www.hp.com/in-en/shop/listings/desktops']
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
    ['ASUS ExpertCenter D5 SFF (D500SE)','Business small form factor desktop',0,asusExpertD5Sff,'https://www.asus.com/in/displays-desktops/tower-pcs/expertcenter/expertcenter-d5-sff-d500se/'],
    ['ASUS ExpertCenter D5 Mini Tower (D500MD)','Business mini tower desktop',0,asusExpertD5Mini,'https://www.asus.com/in/displays-desktops/tower-pcs/all-series/expertcenter-d5-mini-tower-d500md/']
  ], 'DESKTOP');

  add(laptops, 'Lenovo', [
    ['Lenovo IdeaPad Slim 3 15-inch','Core 5 · 16GB · 512GB SSD',95490,lenovoIdea,'https://www.lenovo.com/buy/in/en/intel/ideapad-3-series-ips-0acz00a','Popular everyday laptop family.'],
    ['Lenovo ThinkPad E14','Core Ultra 5 · 16GB · 512GB SSD',114991,lenovoThink,'https://www.lenovo.com/buy/in/en/intel/e14-lightweight-laptops-0acz00a','Popular business laptop family.'],
    ['Lenovo LOQ 15','Gaming laptop · configuration varies',190990,lenovoGaming,'https://www.lenovo.com/buy/in/en/intel/luna-grey-loq-laptops-0aaz00a','Popular gaming family.'],
    ['Lenovo Legion 5','Performance gaming laptop · configuration varies',221100,lenovoLegion,'https://www.lenovo.com/buy/in/en/intel/gaming-laptops-for-home-use-0acz00a','Premium gaming family.'],
    ['Lenovo ThinkPad T14','Business laptop · configuration varies',0,lenovoT14,'https://www.lenovo.com/in/en/c/laptops/thinkpad/thinkpadt/','Quote current configuration.']
  ], 'LAPTOP');
  add(desktops, 'Lenovo', [
    ['Lenovo IdeaCentre Tower','Core i3 configuration · 8GB · 512GB SSD',74541,lenovoDesk,'https://www.lenovo.com/buy/in/en/intel/gen4-pcie-desktops-0acz00a'],
    ['Lenovo IdeaCentre Tower RTX','Core Ultra 5 · 16GB · 512GB SSD · RTX 3050',130991,lenovoTowerAlt,'https://www.lenovo.com/buy/in/en/intel/fast-graphics-desktop-pcs-0acz00a'],
    ['Lenovo ThinkCentre M70q Gen 5','Tiny business desktop · configuration varies',88224,lenovoTinyAlt,'https://www.lenovo.com/buy/in/en/intel/tiny-desktops-and-all-in-ones-0acz00a'],
    ['Lenovo ThinkCentre M90q Gen 5','Tiny business desktop · configuration varies',97973,lenovoTiny,'https://www.lenovo.com/buy/in/en/intel/tiny-desktops-and-all-in-ones-0acz00a'],
    ['Lenovo ThinkCentre Neo 50q Gen 6','Core Ultra · compact tiny desktop',0,lenovoNeo50q,'https://www.lenovo.com/au/en/p/desktops/thinkcentre/thinkcentre-neo-series/lenovo-thinkcentre-neo-50q-gen-6-intel-tiny/len102c0082']
  ], 'DESKTOP');

  add(laptops, 'Acer', [
    ['Acer Aspire 3 A325-42','Ryzen 3 5400U · 8GB · 512GB SSD · 15.6-inch',43999,acerA3,'https://store.acer.com/en-in/laptops','Popular value series.'],
    ['Acer Aspire 5 A514-55','Core i5 · 16GB · 512GB SSD · 14-inch',84999,acerA5,'https://store.acer.com/en-in/laptops/','Productivity laptop family.'],
    ['Acer Swift Pro SFP14-55','Core Ultra 5 · 16GB · 512GB SSD',79999,acerSwift,'https://store.acer.com/en-in/laptops/swift','Portable thin-and-light family.'],
    ['Acer Nitro 5 Pro AN5P16-73G2','Gaming laptop · RTX graphics · 16GB · 1TB SSD',149990,acerNitro,'https://store.acer.com/en-in/laptops/gaming','Popular gaming series.'],
    ['Acer Predator Helios Neo 16 AI PHN16-I71','Core Ultra 7 · RTX graphics · 16GB · 1TB SSD',307999,acerPredator,'https://store.acer.com/en-in/laptops/gaming/predator-helios','High-performance gaming series.']
  ], 'LAPTOP');
  add(desktops, 'Acer', [
    ['Acer Veriton Z2724G AIO','23.8-inch AIO · Ryzen 7 Pro · 16GB · 512GB SSD',195999,acerDeskZ,'https://store.acer.com/en-in/desktops'],
    ['Acer Veriton VZ6734GT AIO','Core Ultra 7 · 16GB · 512GB SSD',200599,acerDeskV,'https://store.acer.com/en-in/desktops'],
    ['Acer Aspire C24-1700 AIO','Core i5-13420H · 16GB · 512GB SSD · 23.8-inch',89990,acerAioC24,'https://store.acer.com/en-in/desktops'],
    ['Acer Aspire XC-1760','Core i5-14400 · 16GB · 512GB SSD',82990,acerAspireXC,'https://store.acer.com/en-in/desktops'],
    ['Acer Aspire C27 AIO','Core i5-13420H · 16GB · 512GB SSD · 27-inch',94990,acerAioC27,'https://store.acer.com/en-in/desktops']
  ], 'DESKTOP');

  add(laptops, 'Dell', [
    ['Dell 15 Laptop DC15255','Ryzen 5 7520U · 8GB · 512GB SSD · 15.6-inch',65990,dellLap,'https://www.dellstore.com/dell-15-laptop-odc1525585301rinb1.html'],
    ['Dell 14 CD14261','Core 3 · 8GB · 512GB SSD · 14-inch',78990,dell14New,'https://www.dellstore.com/dell-14-laptop-cd14261cto01rins1.html'],
    ['Dell 15 CD15261','Core 3 · 8GB · 512GB SSD · 15.6-inch',78990,dell15New,'https://www.dellstore.com/dell-15-laptop-cd15261cto01rins1.html'],
    ['Dell 15 CD15265','Ryzen 7 160 · 16GB · 512GB SSD · 15.6-inch',79890,dell15Ryzen,'https://www.dellstore.com/dell-15-laptop-cd15265cto02rins1.html'],
    ['Dell 14 Pro ODC14250','Core 5 120U · 16GB · 512GB SSD · 14-inch',82990,dell14Pro,'https://www.dellstore.com/dell-14-laptop-odc14250004p1giniccom.html']
  ], 'LAPTOP');
  add(desktops, 'Dell', [
    ['Dell Pro Slim Desktop QCS1250','Core 5 · 16GB · 512GB SSD',146790,dellSlim,'https://www.dellstore.com/computer-accessories/desktops/dell-pro-desktops-all-in-one-pcs.html'],
    ['Dell Pro Tower QCT1255','Core 5 · 16GB · 512GB SSD',96415,dellTower,'https://www.dellstore.com/computer-accessories/desktops/dell-pro-desktops-all-in-one-pcs.html'],
    ['Dell Pro Micro QCM1250','Core 5 · 16GB · 512GB SSD',145690,dellMicro,'https://www.dellstore.com/computer-accessories/desktops/dell-pro-desktops-all-in-one-pcs.html'],
    ['Dell Pro 24 All-in-One QC24251','23.8-inch AIO · Core 5 · 16GB · 512GB SSD',106909,dellAio,'https://www.dellstore.com/computer-accessories/desktops/dell-pro-desktops-all-in-one-pcs.html'],
    ['Dell Pro Slim Plus QBS1250','Core 5 · 16GB · 512GB SSD',161990,dellSlimPlus,'https://www.dellstore.com/computer-accessories/desktops/dell-pro-desktops-all-in-one-pcs.html']
  ], 'DESKTOP');

  const replacedIds = new Set([20,21,22,23,24,25,26,27,28,230,231,232,233,234]);
  CCData.products = CCData.products.filter(p => !replacedIds.has(Number(p.id)));
  CCData.products.push(...laptops, ...desktops);
  window.CCTechComputerCatalog = { brands: ['HP','ASUS','Lenovo','Acer','Dell'], laptopsPerBrand: 5, desktopsPerBrand: 5, checked: '2026-12-15' };
})();
