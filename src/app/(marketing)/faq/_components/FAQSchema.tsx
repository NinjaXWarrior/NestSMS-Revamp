import Script from "next/script";

export default function FAQSchema() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is NestSMS, and how does it work in Nepal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Nest SMS is the best bulk messaging service provider in Nepal. It is designed to help businesses across Nepal communicate with their customers effortlessly. We provide easy-to-use web dashboards and powerful APIs that help businesses send promotional messages, transactional alerts, and secure OTPs in a few clicks. We deliver text messages using local telecom networks like Nepal Telecom and Ncell, which provide high delivery speed and reliability. Our platform also supports automated operations, custom reseller branding, scheduled campaign management, and detailed delivery reporting. We also support integrated payment methods like popular local payment gateways such as eSewa, Khalti, and Fonepay for smooth credit top-up.",
        },
      },
      {
        "@type": "Question",
        name: "What is Bulk SMS, and how can it benefit my business in Nepal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Bulk SMS is a mass communication tool that lets a business send messages to thousands of users at a time. When you choose a reliable bulk SMS service in Nepal, it helps you connect directly with your audience in this generation of social media feeds. The key benefits of Bulk SMS include a high open rate, reaching customers even without an internet or data connection, lower advertising costs compared with printing ads or TV commercials, and the ability to send login OTPs, festive discounts, order updates, and other important information instantly.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need to install any software to use NestSMS's bulk SMS service?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, you do not need to install any external software to use NestSMS's bulk SMS service. Everything can be managed directly from our web-based dashboard. After logging in, businesses and clients can manage their SMS campaigns and accounts from one place. With the NestSMS dashboard, you can send bulk SMS to individual contacts or groups, create and manage contact lists, create, manage and schedule SMS campaigns, check sent SMS and detailed delivery reports, manage Sender IDs, add SMS credits and view your wallet balance, view transactions and invoices, and add team members and manage users. For businesses that need system integration, NestSMS also provides API tokens, webhooks, and API reports. Resellers have a separate dashboard designed to manage their users, SMS credits, and services for clients.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between Promotional and Transactional SMS?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Promotional SMS is used to promote products, services, offers, discounts, events, or special deals. Businesses commonly use this service for marketing campaigns, sales announcements, new product launches, and seasonal promotions. Transactional SMS is used to send important messages related to a customer's activity or request. These messages may contain OTPs, order confirmations, payment updates, booking confirmations, delivery updates, and account notifications. The main difference between promotional and transactional SMS is their purpose. Promotional SMS focuses on marketing and reaching customers with promotional content, while Transactional SMS provides service-related or important information. With NestSMS, businesses can use both types of SMS to communicate with customers easily, quickly, and effectively in Nepal.",
        },
      },
      {
        "@type": "Question",
        name: "Can I send bulk SMS in Nepal using a custom brand name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, you can easily use and send SMS using your brand name or Custom Sender ID. The process is to gather all official business documents and company information needed for telecom verification; open the SMS dashboard, go to Account Settings, and choose Sender ID Request; type in the brand name up to 11 characters and submit it for review; finalize operator-specific agreements, such as minimum volume contracts or security deposits required by regulated operators like NTC; and after approval by the telecom operators, choose your custom Sender ID from the drop-down menu when composing your broadcast campaigns.",
        },
      },
      {
        "@type": "Question",
        name: "Can I send SMS in the Nepali language?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, you can send messages in the Nepali language using our bulk SMS service in Nepal. Our bulk SMS service fully supports Unicode, which includes the Devanagari script. This lets you communicate with your customers in their language. Speaking in Nepali can help build trust and keep customers more engaged. English messages can have up to 160 characters in one SMS, while Nepali messages can have up to 70 characters. Whether you are sending Dashain greetings or local notices using SMS, sending messages in Nepali helps make your communication clear.",
        },
      },
      {
        "@type": "Question",
        name: "Is there a limit on how many SMS I can send based on my available credits?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, there is no fixed limit on the number of text messages you can send through NestSMS. The number of SMS you can send depends mainly on the SMS credits available in your account and the rate per SMS. For example, if you have enough credits to send 10,000 messages, you can send them to 10,000 recipients in a campaign. You can also add credits to your NestSMS account whenever needed and use them for your SMS campaigns. The dashboard shows your available credits, SMS rate, recipients, and current balance. You can check your credit usage before sending a campaign. This gives you the flexibility to send small or large bulk SMS campaigns according to your needs.",
        },
      },
      {
        "@type": "Question",
        name: "Can I track the delivery status of my SMS messages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tracking your messages is easy with our bulk SMS service in Nepal. With the help of our tracking tools, you can keep a close eye on each campaign directly from your portal. To check your delivery report, go to the Menu on the side of your dashboard and select SMS Report. Under this section, select Sent SMS to view your dispatch logs. On the right side of the dashboard, you can filter your logs using the Select Date dropdown, Logwise view, or All Statuses, including Delivered, Pending, or Failed.",
        },
      },
      {
        "@type": "Question",
        name: "How can I top up my SMS credit balance for bulk SMS in Nepal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SMS credit can be easily recharged using integrated payment methods such as eSewa, Khalti, and FonePay. To top up your balance, go to the main Dashboard and click the arrow icon next to the Available Credits widget, then open the Load Credits window. Enter the number of credits you need to purchase or select a predefined amount. Select your payment method from the dropdown menu, such as eSewa, Khalti, or Fonepay. Check your payment summary and make sure the calculated credits are correct based on your rate per SMS. Click the Proceed to Payment button and complete your transaction.",
        },
      },
      {
        "@type": "Question",
        name: "Can resellers set their own SMS credit prices for clients?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, resellers can set their own pricing tiers and can manually set custom SMS credit rates for every client from their reseller profile settings. To set custom pricing, go to the left-hand side of your reseller dashboard, click Client, and choose the target client from the list. Select the Edit button in the Tier section of the client profile Summary tab. Enter the new custom SMS rate for each SMS into the input field and click Save to update the new rate and successfully add the private pricing tier for that client.",
        },
      },
      {
        "@type": "Question",
        name: "What are the payment systems available in Nest SMS?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "NestSMS makes it easy to add SMS credits using popular payment options available in Nepal. You can pay through local wallets like eSewa, Fonepay, and Khalti. Once the payment is completed, you can use the available credits for your SMS campaigns, notifications, alerts, OTPs, and other messaging services available in NestSMS. You can choose the most convenient payment method to top up your SMS balance whenever you need more credits. Your account balance and credit usage can be checked directly from your NestSMS dashboard. If you face an issue with payment, credits, or sending SMS, our 24/7 expert support team is available to help.",
        },
      },
    ],
  };

  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
