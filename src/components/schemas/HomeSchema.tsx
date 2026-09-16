const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://nestsms.com/#organization",
      name: "Nest SMS",
      url: "https://nestsms.com/",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJOkB8qrbzVNXoPI4ExWlWc8opBV2gY-2G2p1Zjb9AGA&s",
      telephone: "+977-9715111199",
      email: "support@nestsms.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kupondole",
        addressLocality: "Lalitpur",
        addressRegion: "Bagmati",
        postalCode: "44700",
        addressCountry: "NP",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+977-9715111199",
        contactType: "Customer Service",
      },
      sameAs: [
        "https://www.facebook.com/nestsmsofficial/",
        "https://www.instagram.com/nestsmsofficial/",
      ],
    },

    {
      "@type": "WebSite",
      "@id": "https://nestsms.com/#website",
      name: "Nest SMS | Bulk SMS Service in Nepal",
      url: "https://nestsms.com/",
      publisher: {
        "@id": "https://nestsms.com/#organization",
      },
    },

    {
      "@type": "Service",
      "@id": "https://nestsms.com/#service",
      name: "Nest SMS Platform",
      url: "https://nestsms.com/",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJOkB8qrbzVNXoPI4ExWlWc8opBV2gY-2G2p1Zjb9AGA&s",
      description:
        "Bulk SMS marketing platform in Nepal for promotional, transactional, and OTP messages.",
      serviceType: "Bulk SMS Service",
      provider: {
        "@id": "https://nestsms.com/#organization",
      },
      areaServed: {
        "@type": "Country",
        name: "Nepal",
      },

      /*
       * Only keep AggregateRating if these ratings/reviews
       * are genuinely displayed on your website and can be
       * supported by real customer reviews.
       */
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "300",
        bestRating: "5",
        worstRating: "1",
      },

      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Nest SMS Plans",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Bronze SMS Plan",
              description: "Best for small businesses and low-volume SMS messaging.",
              areaServed: {
                "@type": "Country",
                name: "Nepal",
              },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Silver SMS Plan",
              description:
                "Ideal for small businesses needing API integration and contact management.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Gold SMS Plan",
              description: "Great for growing teams needing multiple user seats and higher limits.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Platinum SMS Plan",
              description: "Built for large teams with high daily limits and dashboard payments.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Diamond SMS Plan",
              description: "For high-volume businesses requiring large-scale SMS messaging.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom SMS Plan",
              description:
                "Designed for businesses needing custom SMS volume, limits, and pricing.",
            },
          },
        ],
      },
    },

    {
      "@type": "FAQPage",
      "@id": "https://nestsms.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Nest SMS and how does it work in Nepal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nest SMS is a bulk SMS service provider in Nepal. It allows businesses to send promotional and transactional messages to a large audience through a web portal or API integration.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need to install any software to use Nest SMS's bulk SMS service?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Nest SMS provides a web-based portal and API integration, so you can send SMS messages without installing complex software.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between Promotional and Transactional SMS?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Promotional SMS is used for marketing campaigns, offers, discounts, and announcements. Transactional SMS is used for order confirmations, payment receipts, delivery updates, OTPs, and system notifications.",
          },
        },
        {
          "@type": "Question",
          name: "Can I send SMS in the Nepali language?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Nest SMS supports Unicode SMS, allowing businesses to send messages and templates in Nepali and other Unicode-supported languages.",
          },
        },
        {
          "@type": "Question",
          name: "Can resellers set their own SMS credit prices for clients?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The Nest SMS reseller platform allows resellers to add sub-clients, distribute SMS credits, manage KYC verification, and configure pricing for their clients.",
          },
        },
        {
          "@type": "Question",
          name: "How can I top up my SMS credit balance for bulk SMS in Nepal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can top up your SMS credit balance through the payment methods supported by the Nest SMS platform.",
          },
        },
      ],
    },
  ],
};

export default function HomeSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  );
}
