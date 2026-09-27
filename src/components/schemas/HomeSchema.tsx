const SEOSchema = () => {
  const nestSmsSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://nestsms.com/#organization",
      "name": "Nest SMS",
      "url": "https://nestsms.com/",
      "logo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJOkB8qrbzVNXoPI4ExWlWc8opBV2gY-2G2p1Zjb9AGA&s",
      "telephone": "+977-9715111199",
      "email": "support@nestsms.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Kupondole",
        "addressLocality": "Lalitpur",
        "addressRegion": "Bagmati",
        "postalCode": "44700",
        "addressCountry": "NP"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+977-9715111199",
        "contactType": "Customer Service"
      },
      "sameAs": [
        "https://www.facebook.com/nestsmsofficial/",
        "https://www.instagram.com/nestsmsofficial/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://nestsms.com/#website",
      "name": "Nest SMS | Bulk SMS Service in Nepal",
      "url": "https://nestsms.com/",
      "publisher": {
        "@id": "https://nestsms.com/#organization"
      }
    },
    {
      "@type": "Service",
      "@id": "https://nestsms.com/#service",
      "name": "Nest SMS Platform",
      "url": "https://nestsms.com/",
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJOkB8qrbzVNXoPI4ExWlWc8opBV2gY-2G2p1Zjb9AGA&s",
      "description": "Bulk SMS platform in Nepal for promotional, transactional, and OTP messages.",
      "serviceType": "Bulk SMS Service",
      "provider": {
        "@id": "https://nestsms.com/#organization"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Nepal"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "20",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Mukunda raj Mahat"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5",
          "worstRating": "1"
        },
        "reviewBody": "Well the Nest SMS services are reliable, affordable and the technical support is really good. Recommended! Thanks Nest SMS."
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Nest SMS Plans",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Bronze SMS Plan",
              "description": "For small businesses and low-volume SMS messaging.",
              "areaServed": {
                "@type": "Country",
                "name": "Nepal"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Silver SMS Plan",
              "description": "For businesses needing API integration and contact management.",
              "areaServed": {
                "@type": "Country",
                "name": "Nepal"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Gold SMS Plan",
              "description": "For growing teams needing multiple user seats and higher messaging limits.",
              "areaServed": {
                "@type": "Country",
                "name": "Nepal"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Platinum SMS Plan",
              "description": "For larger teams with higher messaging limits and dashboard payments.",
              "areaServed": {
                "@type": "Country",
                "name": "Nepal"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Diamond SMS Plan",
              "description": "For high-volume businesses requiring large-scale SMS messaging.",
              "areaServed": {
                "@type": "Country",
                "name": "Nepal"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom SMS Plan",
              "description": "For businesses requiring custom SMS volumes, limits, and pricing.",
              "areaServed": {
                "@type": "Country",
                "name": "Nepal"
              }
            }
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://nestsms.com/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Nest SMS and how does it work in Nepal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nest SMS is a bulk SMS service provider in Nepal. It allows businesses to send promotional and transactional messages to a large audience through a web portal or API integration."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to install any software to use Nest SMS's bulk SMS service?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Nest SMS provides a web-based portal and API integration, so you can send bulk SMS without installing complex software."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between Promotional and Transactional SMS?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Promotional SMS is used for marketing offers, sales, and promotional campaigns. Transactional SMS is used for order confirmations, payment receipts, delivery updates, and other service notifications."
          }
        },
        {
          "@type": "Question",
          "name": "Can I send SMS in the Nepali language?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Nest SMS supports Unicode, allowing businesses to send SMS messages, updates, and templates in Nepali and other supported languages."
          }
        },
        {
          "@type": "Question",
          "name": "Can resellers set their own SMS credit prices for clients?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Resellers can use the Reseller Dashboard and Reseller API to add sub-clients, distribute credits, complete KYC verification, and customize retail pricing."
          }
        },
        {
          "@type": "Question",
          "name": "How can I top up my SMS credit balance for bulk SMS in Nepal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can top up your SMS credit balance using the local payment gateways supported by the Nest SMS platform in Nepal."
          }
        }
      ]
    }
  ]
}
      `,
    };
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={nestSmsSchema()}
        key="nest-sms-jsonld"
      />
    </>
  );
};

export default SEOSchema;
