import { PageId, Product } from '../types';

interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  image: string;
  label: string;
  robots?: string;
}

const DEFAULT_IMAGE = '/images/client-uploads/upload_5.jpg';

const ROUTE_SEO: Record<PageId, RouteSeoMeta> = {
  home: {
    label: 'Home',
    title: 'Kohinoor Audio Visual – AV Equipment & Ingcreen Distributor Pakistan',
    description:
      'Authorized AV dealer in Islamabad since 1978: Ingcreen Interactive LEDs, Sonnoc/Casio Laser Projectors, Digital Standees, Podiums, Tenveo & PA Sound Systems.',
    keywords:
      'Kohinoor Audio Visual, Projector dealer in Islamabad, Projector price in Pakistan, Laser projector price in Pakistan, Sonnoc laser projector price in Pakistan, Interactive LED screen prices in Pakistan, Distributor of interactive LED in Pakistan, Ingcreen distributor for Pakistan, Best interactive LED prices in Pakistan, Teleprompter price in Pakistan, Projection screen prices in Pakistan, Video conference price in Pakistan, Tenveo video conference price in Pakistan, Best video conference in Pakistan, Audio conference supplier in Pakistan, Audio conference price in Pakistan, Digital podium prices in Pakistan, Digital podium dealers in Pakistan, Digital standee price in Pakistan, Digital standee dealer in Pakistan Islamabad, Sound system dealer in Islamabad Pakistan, Sounds system dealer in Islamabad Pakistan, PA Equipment price in Pakistan, Mic prices in Islamabad, Amplifier prices, Speaker prices, Dauha hdmi cable price in Pakistan, Dahua HDMI cable Pakistan',
    image: '/images/client-uploads/upload_5.jpg'
  },
  products: {
    label: 'All Products',
    title: 'AV Equipment Catalog | Interactive LEDs, Projectors & Podiums Pakistan',
    description:
      'Browse ready-stock Ingcreen Interactive LEDs, Sonnoc/Casio/Mitsubishi projectors, Digital Standees, Screens, Digital Podiums, Tenveo, Teleprompters & PA Sound Systems.',
    keywords:
      'AV Catalog Pakistan, Ingcreen distributor for Pakistan, Sonnoc laser projector price in Pakistan, Digital standee dealer in Pakistan Islamabad, Digital podium dealers in Pakistan, Projection screen prices in Pakistan, PA Equipment price in Pakistan',
    image: '/images/products/product_6.jpg'
  },
  'interactive-led-displays': {
    label: 'Interactive LED Displays & Digital Standees',
    title: 'Interactive LED Screens (55"-110") & Digital Standees | Ingcreen Pakistan',
    description:
      'Distributor of Interactive LED in Pakistan & Ingcreen distributor for Pakistan (55"-110"), plus Floor-Standing Digital Standees in Islamabad. Check best prices in Pakistan.',
    keywords:
      'Interactive LED screen prices in Pakistan, Distributor of interactive LED in Pakistan, Ingcreen distributor for Pakistan, Best interactive LED prices in Pakistan, Digital standee price in Pakistan, Digital standee dealer in Pakistan Islamabad',
    image: '/images/products/product_6.jpg'
  },
  'multimedia-projectors': {
    label: 'Multimedia Projectors',
    title: 'Projector Dealer in Islamabad | Sonnoc, Casio & Mitsubishi Laser Projectors',
    description:
      'Trusted projector dealer in Islamabad offering Mitsubishi 8000 Series, Casio LampFree & Sonnoc laser projectors. Check latest projector & laser projector price in Pakistan.',
    keywords:
      'Projector dealer in Islamabad, Projector price in Pakistan, Laser projector price in Pakistan, Sonnoc laser projector price in Pakistan, Casio XJ-S400UN Pakistan, Mitsubishi UD8900U',
    image: '/images/real-stock/casio-xj-s400un.jpg'
  },
  'projection-screens': {
    label: 'Projection Screens',
    title: 'Projection Screen Prices in Pakistan | Tripod, Wall & Motorized Screens',
    description:
      'High-gain matte white Wall-Mounted, Tripod Stand, and Motorized RF projection screens (6x6 to 13x10 ft). Contact Kohinoor AV for projection screen prices in Pakistan.',
    keywords:
      'Projection screen prices in Pakistan, Wall Mounted Projection Screen Pakistan, Portable Tripod Projection Screen Islamabad, Motorized RF Projector Screen 10x8 12x9',
    image: '/images/real-stock/wall-screen-clean.jpg'
  },
  'digital-podiums': {
    label: 'Digital Podiums',
    title: 'Digital Podium Dealers in Pakistan | Black & White Podiums (60W)',
    description:
      'Authorized digital podium dealers in Pakistan: Black & White Digital Podiums (dual gooseneck, 2 wireless mics, 60W audio) & 43" smart rostrums. Ask digital podium prices in Pakistan.',
    keywords:
      'Digital podium prices in Pakistan, Digital podium dealers in Pakistan, Black Digital Podium, White Digital Podium, Smart Rostrum Islamabad',
    image: '/images/real-stock/digital-podium-black.jpg'
  },
  'conference-systems': {
    label: 'Video Conferencing & Audio Conference Systems',
    title: 'Best Video & Audio Conference Supplier in Pakistan | Tenveo & BETERVA',
    description:
      'Leading video & audio conference supplier in Pakistan: Tenveo TEVO-VA3000E 10X Zoom kit & BETERVA BE-2300 Chairman/Delegate systems. Ask Tenveo & audio conference price in Pakistan.',
    keywords:
      'Video conference price in Pakistan, Tenveo video conference price in Pakistan, Best video conference in Pakistan, Audio conference supplier in Pakistan, Audio conference price in Pakistan, BETERVA BE-2300',
    image: '/images/real-stock/tenveo-va3000e.jpg'
  },
  teleprompters: {
    label: 'Teleprompters (Stage & Floor Series)',
    title: 'Teleprompter Price in Pakistan | Stage & Floor Teleprompters (TP27-TP100)',
    description:
      'Full HD 1920x1080 Stage Monitor & Floor Captioner Teleprompters (TP27-TP100, 27"-100") with Foot Pedal, Remote & HDMI/SDI. Request latest teleprompter price in Pakistan.',
    keywords:
      'Teleprompter price in Pakistan, Stage Teleprompter Pakistan, Floor Captioner Teleprompter TP27 TP43 TP55 TP100, Teleprompter Islamabad',
    image: '/images/products/product_2.jpg'
  },
  'audio-equipment': {
    label: 'PA Sound Systems, Mics & Dahua HDMI Cables',
    title: 'Sound System Dealer in Islamabad Pakistan | PA Equipment, Mics & Dahua HDMI',
    description:
      'Sound system dealer in Islamabad Pakistan for CMX amplifiers, wireless & podium mics, PA speakers & Dahua (Dauha) 4K HDMI cables. Request PA equipment & mic prices in Islamabad.',
    keywords:
      'Sounds system dealer in Islamabad Pakistan, Sound system dealer in Islamabad Pakistan, PA Equipment price in Pakistan, Mic prices in Islamabad, Amplifier prices, Speaker prices, Dauha hdmi cable price in Pakistan, Dahua HDMI cable price in Pakistan',
    image: '/images/real-stock/cmx-ea-amplifier.png'
  },
  'projector-mounting-kits': {
    label: 'Projector Mounting Kits',
    title: 'Projector Ceiling & Wall Mounting Kits | Kohinoor AV',
    description:
      'Heavy-duty cold-rolled steel universal projector ceiling mounts and short-throw wall boom brackets with internal cable concealment in Pakistan.',
    keywords:
      'Projector Ceiling Mount Kit Pakistan, Universal Projector Bracket Islamabad, Short Throw Wall Projector Mount',
    image: '/images/real-stock/projector-ceiling-mount.jpg'
  },
  'ptz-robotic-cameras': {
    label: 'PTZ Conferencing Cameras',
    title: 'Tenveo 10X Optical Zoom PTZ Camera System | Kohinoor AV',
    description:
      'Tenveo TEVO-VA3000 / VA3000E 10X lossless optical zoom 1080p PTZ camera with 350 deg pan, 90 deg tilt, speakerphone, Bluetooth & USB plug-and-play.',
    keywords:
      'PTZ Conference Camera Pakistan, Tenveo 10X Zoom Camera, USB Bluetooth PTZ Camera Islamabad, Zoom Teams Camera',
    image: '/images/real-stock/tenveo-va3000e.jpg'
  },
  'smart-classroom-solutions': {
    label: 'Smart Classroom Solutions',
    title: 'Smart Classroom Turnkey Solutions | Kohinoor AV Pakistan',
    description:
      'Turnkey Smart Classroom integration with Interactive LEDs, Digital Podiums, Casio/Mitsubishi projectors, Tenveo conferencing & nationwide setup.',
    keywords:
      'Smart Classroom Solution Pakistan, Digital Lecture Hall Setup HEC, University AV Turnkey Integration Islamabad',
    image: '/images/client-uploads/upload_5.jpg'
  },
  projects: {
    label: 'Client Projects',
    title: 'Installed AV Projects & Case Studies | Kohinoor AV',
    description:
      'Verified installations at NUST NCAI, council conference chambers, and university lecture halls across Islamabad, Rawalpindi, and Lahore.',
    keywords:
      'Kohinoor AV Projects, NUST NCAI Podium, Council Chamber Conference Installation Islamabad, Auditorium AV Pakistan',
    image: '/images/client-uploads/upload_2.jpg'
  },
  gallery: {
    label: 'Installation Gallery',
    title: 'Installation & Hardware Gallery | Kohinoor Audio Visual',
    description:
      'Real photographs of Interactive LEDs, Mitsubishi & Casio projectors, Digital Podiums, Tenveo conferencing, and stage installations in Pakistan.',
    keywords:
      'Kohinoor AV Gallery, Digital Podium Photos Pakistan, Smart Classroom Photos Islamabad, AV Installation Gallery',
    image: '/images/client-uploads/upload_5.jpg'
  },
  about: {
    label: 'About Us',
    title: 'About Kohinoor Audio Visual | Est. 1978 Islamabad',
    description:
      'Serving Pakistan since 1978 from Blue Area, Islamabad. Authorized Audio Visual, Educational Equipment & Business Systems with official warranty.',
    keywords:
      'About Kohinoor Audio Visual, AV Supplier Since 1978, Blue Area Islamabad AV Company, Educational Equipment Pakistan',
    image: '/images/client-uploads/upload_6.jpg'
  },
  contact: {
    label: 'Contact Us',
    title: 'Contact Kohinoor Audio Visual | Blue Area Islamabad',
    description:
      'Visit United Plaza, Blue Area, Islamabad or contact +92 333 5163220 / kohinoor_ibd@yahoo.co.uk for AV quotations, tenders & site surveys.',
    keywords:
      'Contact Kohinoor Audio Visual, Blue Area Islamabad AV Office, Request AV Quotation Pakistan, +92 333 5163220',
    image: '/images/client-uploads/upload_5.jpg'
  },
  admin: {
    label: 'Admin Portal',
    title: 'Admin Portal | Kohinoor Audio Visual',
    description: 'Internal content panel for Kohinoor Audio Visual.',
    keywords: 'Kohinoor Audio Visual',
    image: DEFAULT_IMAGE,
    robots: 'noindex, nofollow'
  }
};

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, extraAttrs: Record<string, string> = {}, selectorKey?: string) {
  const selector = selectorKey
    ? `link[rel="${rel}"]${selectorKey}`
    : `link[rel="${rel}"]`;
  let el = document.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    Object.entries(extraAttrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.href = href;
}

function getBaseOrigin(): string {
  if (typeof window !== 'undefined' && window.location.origin.startsWith('http')) {
    return window.location.origin;
  }
  return 'https://kohinoorav.com';
}

export function getRoutePath(page: PageId, product?: Product | null): string {
  if (product) {
    return `/product/${product.id}`;
  }
  return page === 'home' ? '/' : `/${page}`;
}

function resolveCanonicalUrl(page: PageId, product: Product | null): string {
  const base = getBaseOrigin();
  return `${base}${getRoutePath(page, product)}`;
}

function resolveAbsoluteImage(path: string): string {
  const base = getBaseOrigin();
  return path.startsWith('http') ? path : `${base}${path}`;
}

export function applyRouteSeo(page: PageId, product: Product | null) {
  const routeMeta = ROUTE_SEO[page] || ROUTE_SEO.home;
  const base = getBaseOrigin();
  const pageUrl = resolveCanonicalUrl(page, product);
  const categoryUrl = `${base}${getRoutePath(page)}`;

  const title = product
    ? `${product.name.slice(0, 48)} | Kohinoor AV Pakistan`
    : routeMeta.title;
  const description = product
    ? `${product.name} in Pakistan & Islamabad — ${product.description.slice(0, 115)}`
    : routeMeta.description;
  const keywords = product
    ? `${product.name}, ${product.name} price in Pakistan, ${product.modelNumber || ''}, ${product.brand || 'Kohinoor AV'}, ${product.categoryLabel}, Islamabad, Pakistan`
    : routeMeta.keywords;
  const imageUrl = resolveAbsoluteImage(product ? product.image : routeMeta.image);
  const robotsValue =
    routeMeta.robots ||
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  document.title = title;
  upsertMetaTag('name', 'description', description);
  upsertMetaTag('name', 'keywords', keywords);
  upsertMetaTag('name', 'robots', robotsValue);
  upsertMetaTag('name', 'googlebot', robotsValue);

  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', pageUrl);
  upsertMetaTag('property', 'og:image', imageUrl);
  upsertMetaTag('property', 'og:type', product ? 'product' : 'website');

  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:url', pageUrl);
  upsertMetaTag('name', 'twitter:image', imageUrl);

  upsertLinkTag('canonical', pageUrl);
  upsertLinkTag('alternate', pageUrl, { hreflang: 'en-PK' }, '[hreflang="en-PK"]');
  upsertLinkTag('alternate', pageUrl, { hreflang: 'x-default' }, '[hreflang="x-default"]');

  // Update dynamic structured data for the active page or opened product modal
  let scriptEl = document.getElementById('kohinoor-dynamic-schema') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'kohinoor-dynamic-schema';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  if (page === 'admin') {
    scriptEl.textContent = '';
    return;
  }

  const breadcrumbs: Array<{ '@type': string; position: number; name: string; item: string }> = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }
  ];

  if (page !== 'home') {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: routeMeta.label,
      item: categoryUrl
    });
  }

  if (product) {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: breadcrumbs.length + 1,
      name: product.name,
      item: pageUrl
    });

    const graphSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          name: product.name,
          sku: product.modelNumber || product.id,
          mpn: product.modelNumber || product.id,
          brand: {
            '@type': 'Brand',
            name: product.brand || 'Kohinoor Audio Visual'
          },
          category: product.categoryLabel,
          image: [
            resolveAbsoluteImage(product.image),
            ...(product.gallery || []).map((g) => resolveAbsoluteImage(g))
          ],
          description: product.description,
          additionalProperty: Object.entries(product.specs || {}).map(([name, value]) => ({
            '@type': 'PropertyValue',
            name,
            value
          })),
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            url: pageUrl,
            seller: {
              '@type': 'Organization',
              name: 'Kohinoor Audio Visual Education Business System'
            }
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs
        }
      ]
    };
    scriptEl.textContent = JSON.stringify(graphSchema);
  } else {
    const graphSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: title,
          description,
          url: pageUrl,
          inLanguage: 'en-PK',
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: imageUrl
          },
          isPartOf: {
            '@type': 'WebSite',
            name: 'Kohinoor Audio Visual',
            url: 'https://kohinoorav.com/'
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs
        }
      ]
    };
    scriptEl.textContent = JSON.stringify(graphSchema);
  }
}
