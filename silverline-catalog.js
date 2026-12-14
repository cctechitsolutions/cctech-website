(() => {
  const CATALOG_URL = 'https://www.silverlineelectronics.in/products.json?limit=250';
  const PRODUCT_BASE_URL = 'https://www.silverlineelectronics.in/products/';
  const electronicsCategory = 'Electronics';
  const raspberryPiCategory = 'Raspberry Pi & Accessories';

  function cleanText(value) {
    return String(value ?? '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/\s+/g, ' ').trim();
  }

  function mapVariant(variant) {
    const options = [variant.option1, variant.option2, variant.option3]
      .filter(value => value && value !== 'Default Title');
    return {
      id: Number(variant.id),
      title: cleanText(variant.title) || 'Default Title',
      options,
      sku: cleanText(variant.sku),
      price: Number(variant.price) || 0,
      originalPrice: Number(variant.compare_at_price) || 0,
      available: Boolean(variant.available),
      image: typeof variant.featured_image === 'string' ? variant.featured_image : variant.featured_image?.src || ''
    };
  }

  function mapProduct(product) {
    const variants = Array.isArray(product.variants) ? product.variants.map(mapVariant) : [];
    const firstVariant = variants[0] || { id: Number(product.id), title: 'Default Title', options: [], price: 0, available: false };
    const type = cleanText(product.product_type) || 'Raspberry Pi Product';
    const images = Array.isArray(product.images) ? product.images : [];
    const image = images.find(item => item?.src)?.src || firstVariant.image || '';
    const config = [
      firstVariant.title !== 'Default Title' ? firstVariant.title : '',
      firstVariant.sku ? `SKU ${firstVariant.sku}` : ''
    ].filter(Boolean).join(' · ');
    const sourceUrl = PRODUCT_BASE_URL + encodeURIComponent(product.handle || String(product.id));

    const rawVendor = cleanText(product.vendor);
    return {
      id: Number(product.id),
      name: cleanText(product.title) || 'Raspberry Pi product',
      mainCategory: electronicsCategory,
      subCategory: raspberryPiCategory,
      catalogSubCategory: type,
      brand: rawVendor.toLowerCase() === 'silverlineindia' ? 'Silverline Electronics' : rawVendor || 'Raspberry Pi',
      condition: 'NEW',
      type,
      config,
      desc: type === 'Raspberry Pi Product' ? 'Raspberry Pi and embedded electronics from Silverline Electronics.' : `${type} from Silverline Electronics.`,
      price: firstVariant.price,
      originalPrice: firstVariant.originalPrice,
      image,
      variants,
      supplierAvailable: firstVariant.available,
      source: 'silverline',
      sourceName: 'Silverline Electronics',
      sourceUrl
    };
  }

  window.loadSilverlineCatalog = async function() {
    let liveError;
    try {
      const response = await fetch(CATALOG_URL, { cache: 'no-store' });
      if (!response.ok) throw new Error(`Silverline catalog returned HTTP ${response.status}`);
      const payload = await response.json();
      const products = Array.isArray(payload.products) ? payload.products.map(mapProduct).filter(product => product.id && product.name) : [];
      if (!products.length) throw new Error('Silverline returned an empty product catalog');
      return { products, mode: 'live', retrievedAt: new Date().toISOString() };
    } catch (error) {
      liveError = error;
    }

    const fallbackResponse = await fetch('catalog-data/silverline-products.json', { cache: 'no-cache' });
    if (!fallbackResponse.ok) throw liveError || new Error('Silverline catalog snapshot could not be loaded');
    const fallback = await fallbackResponse.json();
    const products = Array.isArray(fallback.products) ? fallback.products.map(mapProduct).filter(product => product.id && product.name) : [];
    if (!products.length) throw liveError || new Error('Silverline catalog snapshot is empty');
    return { products, mode: 'cached', retrievedAt: fallback.retrievedAt || '' };
  };
})();
