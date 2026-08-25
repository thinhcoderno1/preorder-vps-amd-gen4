import React from "react";
import { FAQ_ITEMS } from "@/lib/data/faq";
import { PRICING_PLANS } from "@/lib/data/pricing";

export function JsonLd() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "VPS AMD EPYC Gen 4 (Zen 4)",
    image: [
      "https://www.amd.com/content/dam/amd/en/images/products/data-centers/2648492-epyc-4004-teaser.jpg",
    ],
    description:
      "Dịch vụ máy chủ ảo VPS AMD EPYC Gen 4 kiến trúc Zen 4 tiến trình 5nm, RAM DDR5 ECC, SSD NVMe U.2 Enterprise, cổng mạng 1Gbps tại Datacenter Tier 3 Việt Nam.",
    brand: {
      "@type": "Brand",
      name: "InterData",
    },
    offers: {
      "@type": "AggregateOffer",
      url: "https://interdata.vn/pre-order-vps-amd-gen4/",
      priceCurrency: "VND",
      lowPrice: PRICING_PLANS[0].preorderPrice.toString(),
      highPrice: PRICING_PLANS[PRICING_PLANS.length - 1].preorderPrice.toString(),
      offerCount: PRICING_PLANS.length.toString(),
      availability: "https://schema.org/PreOrder",
      seller: {
        "@type": "Organization",
        name: "CÔNG TY CỔ PHẦN INTER GROUP",
        url: "https://interdata.vn",
      },
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "InterData",
    legalName: "CÔNG TY CỔ PHẦN INTER GROUP",
    url: "https://interdata.vn",
    logo: "https://interdata.vn/thue-vps/LogoNewSlogan-09.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+84-1900-636-041",
      contactType: "customer service",
      availableLanguage: ["Vietnamese", "English"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "211 Đường số 5, P. Bình Trưng",
      addressLocality: "TP. Hồ Chí Minh",
      addressCountry: "VN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
    </>
  );
}
