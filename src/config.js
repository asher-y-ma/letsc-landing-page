/**
 * Site Configuration
 * ==================
 * Central config file for all site-wide settings.
 * Update these values to match your WordPress/WooCommerce setup.
 */

export const siteConfig = {
  // ===== SITE INFO =====
  siteName: "Let's C Botanics",
  siteTagline: "The ONE - Plant-Based Herbal Mist",
  siteDescription: "Experience the power of Ancient Roots with modern mist technology. 0 Nicotine, 100% Focus. Ginseng, Luo Han Guo & Mint - Co-developed with Sinomed Medica.",
  
  // ===== ENVIRONMENT CONFIG =====
  // Automatically determined by Astro
  isDevelopment: import.meta.env.DEV,
  
  // ===== MAIN SITE URL =====
  // WordPress URLs (no trailing slash)
  localSiteUrl: "http://localhost:10005",
  productionSiteUrl: "https://letsc-botanics.com",
  
  // Dynamic getter for current site URL
  get mainSiteUrl() {
    return this.isDevelopment ? this.localSiteUrl : this.productionSiteUrl;
  },
  
  // ===== CHECKOUT URLS =====
  /**
   * Helper to get product IDs from URL search params
   * Fallback to hardcoded IDs if not provided in URL
   */
  get productIds() {
    if (typeof window === 'undefined') return this.products;
    
    const params = new URLSearchParams(window.location.search);
    return {
      energy: params.get('pid_energy') || this.products.energy,
      focus: params.get('pid_focus') || this.products.focus,
      calm: params.get('pid_calm') || this.products.calm,
      bundle: params.get('pid_bundle') || this.products.bundle,
    };
  },

  // Dynamic checkout URL getter (general shop)
  get checkoutUrl() {
    return `${this.mainSiteUrl}/checkout`;
  },
  
  // Bundle checkout URL (auto-adds The Roots Ritual Bundle to cart)
  get bundleCheckoutUrl() {
    const bundleId = this.productIds.bundle;
    return `${this.mainSiteUrl}/checkout/?add-to-cart=${bundleId}`;
  },
  
  // Single product checkout URLs (auto-add individual products)
  get energyCheckoutUrl() {
    return `${this.mainSiteUrl}/checkout/?add-to-cart=${this.productIds.energy}`;
  },
  
  get focusCheckoutUrl() {
    return `${this.mainSiteUrl}/checkout/?add-to-cart=${this.productIds.focus}`;
  },
  
  get calmCheckoutUrl() {
    return `${this.mainSiteUrl}/checkout/?add-to-cart=${this.productIds.calm}`;
  },
  
  // ===== PRODUCT IDS (WooCommerce) =====
  // Actual WooCommerce product IDs from LocalWP
  products: {
    energy: 1352,   // The ONE - Energy (Ginseng)
    focus: 1354,    // The ONE - Focus (Mint)
    calm: 1355,     // The ONE - Calm (Luo Han Guo)
    bundle: 1639,   // The Roots Ritual Bundle
  },
  
  // ===== PRICING =====
  pricing: {
    bundleOriginalPrice: 69.00,
    bundleSalePrice: 49.00,
    currency: "USD",
    currencySymbol: "$",
  },
  
  // ===== CONTACT INFO =====
  contact: {
    email: "support@letsc-botanics.com",
    businessHours: "Mon - Fri: 9AM - 6PM EST",
  },
  
  // ===== WORDPRESS PAGES =====
  // Dynamic getters for WordPress page URLs
  get pages() {
    const baseUrl = this.mainSiteUrl;
    return {
      about: `${baseUrl}/about`,
      contact: `${baseUrl}/contact`,
      blog: `${baseUrl}/blog`,
      faq: `${baseUrl}/faq`,
      privacy: `${baseUrl}/privacy-policy`,
      terms: `${baseUrl}/terms-and-conditions`,
      shop: `${baseUrl}/shop`,
    };
  },
  
  // ===== SOCIAL MEDIA =====
  social: {
    instagram: "#", // Replace with actual URL
    facebook: "#",  // Replace with actual URL
    tiktok: "#",    // Replace with actual URL
  },
  
  // ===== FACEBOOK PIXEL =====
  // Replace with your actual Facebook Pixel ID
  facebookPixelId: "1331661298639411",
  
  // ===== GOOGLE ANALYTICS =====
  // Replace with your actual GA4 Measurement ID (optional)
  googleAnalyticsId: "", // e.g., "G-XXXXXXXXXX"
};

/**
 * Helper function to build checkout URL with multiple products
 * @param {number[]} productIds - Array of WooCommerce product IDs
 * @param {number} quantity - Quantity for each product
 * @returns {string} - Full checkout URL
 */
export function buildCheckoutUrl(productIds, quantity = 1) {
  const ids = productIds.join(',');
  const baseUrl = siteConfig.isDevelopment ? siteConfig.localSiteUrl : siteConfig.productionSiteUrl;
  return `${baseUrl}/checkout/?add-to-cart=${ids}&quantity=${quantity}`;
}

/**
 * Helper function to build single product checkout URL
 * @param {number} productId - WooCommerce product ID
 * @param {number} quantity - Quantity
 * @returns {string} - Full checkout URL
 */
export function buildSingleProductUrl(productId, quantity = 1) {
  const baseUrl = siteConfig.isDevelopment ? siteConfig.localSiteUrl : siteConfig.productionSiteUrl;
  return `${baseUrl}/checkout/?add-to-cart=${productId}&quantity=${quantity}`;
}

/**
 * Helper function to build bundle checkout URL
 * Uses the custom bundle parameter that WordPress handles
 * @returns {string} - Bundle checkout URL
 */
export function getBundleCheckoutUrl() {
  const baseUrl = siteConfig.isDevelopment ? siteConfig.localSiteUrl : siteConfig.productionSiteUrl;
  return `${baseUrl}/checkout/?bundle=roots-ritual`;
}

export default siteConfig;
