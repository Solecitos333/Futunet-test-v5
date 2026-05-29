(function () {
  const SUPPLIER_POLICIES = {
    cecomsa: {
      label: 'Mayorista de tecnología',
      allowedConcepts: ['laptop', 'computadora', 'monitor', 'periferico', 'televisor'],
      defaultDepartment: 'equipos',
      defaultCategory: 'Equipos de Oficina'
    },
    improoficinas: {
      label: 'Mayorista de oficina',
      allowedConcepts: ['mobiliario', 'papeleria', 'suministros', 'impresora', 'archivo', 'silla', 'escritorio'],
      defaultDepartment: 'oficina',
      defaultCategory: 'Papelería y Suministros'
    }
  };

  // Agrega aquí solo productos e imágenes que tengas derecho a revender y publicar.
  // Formato recomendado por item:
  // {
  //   title: 'Laptop Lenovo ThinkPad E14',
  //   brand: 'LENOVO',
  //   category: 'Laptops corporativas',
  //   price: 'RD$ 42,900.00',
  //   img: 'https://...',
  //   gallery: ['https://...', 'https://...'],
  //   desc: 'Descripción comercial breve',
  //   specs: ['Intel Core i5', '8 GB RAM', 'SSD 512 GB']
  // }
  const supplierFeeds = {
    cecomsa: [],
    improoficinas: []
  };

  function slugify(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function normalizeCopy(value) {
    return String(value || '')
      .replace(/Ã¡/g, 'á')
      .replace(/Ã©/g, 'é')
      .replace(/Ã­/g, 'í')
      .replace(/Ã³/g, 'ó')
      .replace(/Ãº/g, 'ú')
      .replace(/Ã±/g, 'ñ')
      .replace(/Ã/g, 'Á')
      .replace(/Ã‰/g, 'É')
      .replace(/Ã/g, 'Í')
      .replace(/Ã“/g, 'Ó')
      .replace(/Ãš/g, 'Ú')
      .replace(/â€“/g, '–')
      .replace(/â€”/g, '—')
      .replace(/â€œ/g, '“')
      .replace(/â€/g, '”')
      .replace(/Â/g, '')
      .trim();
  }

  function inferDepartment(item, policy) {
    const category = slugify(item.category || '');
    const title = slugify(item.title || '');

    if (/(laptop|computadora|monitor|periferico|teclado|mouse|televisor)/.test(`${category} ${title}`)) {
      return 'equipos';
    }
    if (/(papeleria|archivo|silla|escritorio|mobiliario|suministro)/.test(`${category} ${title}`)) {
      return 'oficina';
    }
    return policy.defaultDepartment;
  }

  function inferCategory(item, policy) {
    const explicitCategory = normalizeCopy(item.category || '');
    if (explicitCategory) return explicitCategory;

    const title = slugify(item.title || '');
    if (/(laptop|computadora|monitor|televisor)/.test(title)) {
      return 'Equipos de Oficina';
    }
    if (/(teclado|mouse|periferico|audifono|webcam)/.test(title)) {
      return 'Periféricos y Partes';
    }
    if (/(papeleria|archivo|silla|escritorio|mobiliario)/.test(title)) {
      return 'Papelería y Suministros';
    }
    return policy.defaultCategory;
  }

  function normalizeGallery(item) {
    const images = [];
    const candidates = [];

    if (item.img) candidates.push(item.img);
    if (Array.isArray(item.gallery)) {
      item.gallery.forEach((img) => candidates.push(img));
    }

    // ⚡ Bolt Performance Optimization:
    // Replaced .map().filter().forEach() chain with a single-pass for...of loop
    // Impact: Eliminates 2 intermediate array allocations per product.
    for (const candidate of candidates) {
      const img = String(candidate || '').trim();
      if (img && !images.includes(img)) {
        images.push(img);
      }
    }

    if (images.length === 1) images.push(images[0]);
    return images;
  }

  function normalizePrice(price) {
    const value = normalizeCopy(price || 'Cotizar');
    return value || 'Cotizar';
  }

  function normalizeSpecs(item) {
    if (Array.isArray(item.specs) && item.specs.length) {
      // ⚡ Bolt Performance Optimization:
      // Replaced .map().filter().slice() with a single-pass loop and early exit (break).
      // Impact: Eliminates mapping over the entire array once 6 items are found, reducing CPU overhead.
      const result = [];
      for (const spec of item.specs) {
        const normalized = normalizeCopy(spec);
        if (normalized) {
          result.push(normalized);
          if (result.length >= 6) break;
        }
      }
      return result;
    }

    const fallbackSpecs = [];
    if (item.delivery) fallbackSpecs.push(`Entrega: ${normalizeCopy(item.delivery)}`);
    if (item.warranty) fallbackSpecs.push(`Garantía: ${normalizeCopy(item.warranty)}`);
    if (item.availability) fallbackSpecs.push(`Disponibilidad: ${normalizeCopy(item.availability)}`);
    if (!fallbackSpecs.length) {
      fallbackSpecs.push('Producto sujeto a cotización y disponibilidad.');
      fallbackSpecs.push('Asesoría personalizada para compra o reposición.');
    }
    return fallbackSpecs;
  }

  function isAllowedByPolicy(source, item) {
    const policy = SUPPLIER_POLICIES[source];
    if (!policy) return false;

    if (source !== 'cecomsa') return true;

    const haystack = slugify(`${item.title || ''} ${item.category || ''}`);
    return policy.allowedConcepts.some((concept) => haystack.includes(concept));
  }

  function normalizeSupplierProduct(source, item, index) {
    const policy = SUPPLIER_POLICIES[source];
    if (!policy || !isAllowedByPolicy(source, item)) return null;

    const title = normalizeCopy(item.title);
    const gallery = normalizeGallery(item);
    if (!title || gallery.length < 2) return null;

    const category = inferCategory(item, policy);
    const department = inferDepartment(item, policy);
    const brand = normalizeCopy(item.brand || 'Genérico');
    const desc = normalizeCopy(
      item.desc ||
        item.summary ||
        `Artículo disponible por cotización para ${category.toLowerCase()}, integrado al catálogo de Futunet con asesoría comercial.`
    );

    return {
      id: item.id || `supplier_${source}_${slugify(title)}_${index + 1}`,
      department,
      category,
      brand,
      title,
      desc,
      price: normalizePrice(item.price),
      img: gallery[0],
      gallery,
      specs: normalizeSpecs(item),
      supplier: source,
      supplierLabel: policy.label,
      sourceVisibility: 'internal'
    };
  }

  function buildSupplierProducts() {
    // ⚡ Bolt Performance Optimization:
    // Replaced .flatMap().map().filter() with standard nested loops on a critical hot path.
    // Impact: Prevents intermediate array allocations per supplier feed, optimizing memory usage.
    const products = [];
    for (const [source, items] of Object.entries(supplierFeeds)) {
      if (!Array.isArray(items)) continue;
      for (let index = 0; index < items.length; index++) {
        const normalized = normalizeSupplierProduct(source, items[index], index);
        if (normalized) {
          products.push(normalized);
        }
      }
    }
    return products;
  }

  function mergeIntoCatalog(products) {
    if (typeof mockDatabase === 'undefined' || !Array.isArray(mockDatabase) || !products.length) return;
    const existingIds = new Set(mockDatabase.map((item) => item.id));
    products.forEach((product) => {
      if (!existingIds.has(product.id)) {
        mockDatabase.push(product);
      }
    });
  }

  function registerSupplierFeed(source, items) {
    if (!SUPPLIER_POLICIES[source] || !Array.isArray(items)) return [];
    supplierFeeds[source] = items;
    const products = buildSupplierProducts();
    mergeIntoCatalog(products);
    return products;
  }

  const initialProducts = buildSupplierProducts();
  mergeIntoCatalog(initialProducts);

  window.supplierInventory = {
    policies: SUPPLIER_POLICIES,
    feeds: supplierFeeds,
    register: registerSupplierFeed,
    normalizeSupplierProduct,
    getMergedCatalog() {
      return typeof mockDatabase !== 'undefined' && Array.isArray(mockDatabase)
        ? mockDatabase
        : initialProducts.slice();
    }
  };
})();
