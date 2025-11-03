// lib/seo-utils.ts
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Orange Sign",
  image: ["https://orangesignisb.com/logo.jpg"],
  "@id": "https://orangesignisb.com",
  url: "https://orangesignisb.com",
  telephone: "+923022360007",
  priceRange: "PKR",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Your street address",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  service: [
    { "@type": "Service", name: "Offset printing" },
    { "@type": "Service", name: "T shirt and cup printing" },
    { "@type": "Service", name: "Stamps" },
    { "@type": "Service", name: "Pens" },
    { "@type": "Service", name: "Keychains" },
    { "@type": "Service", name: "Office stationery" },
    { "@type": "Service", name: "3D sign board / 3D wall logo" },
    { "@type": "Service", name: "All gift items" },
  ],
};
