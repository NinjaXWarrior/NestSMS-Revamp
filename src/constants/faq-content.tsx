import { FaqItem } from "@/types/FAQ";

const NEW_FAQS: FaqItem[] = [
  {
    id: "item-1",
    question: "What is NestSMS, and how does it work in Nepal?",
    answer: `
      <p>
        <strong>NestSMS</strong> is a bulk messaging service provider in Nepal designed to help businesses communicate with their customers quickly and reliably.
        We provide an easy-to-use web dashboard and powerful APIs that allow businesses to send promotional messages, transactional alerts, and secure OTPs.
      </p>

      <p class="mt-3">
        We deliver SMS through local telecom networks such as <strong>Nepal Telecom (NTC)</strong> and <strong>Ncell</strong>, providing high delivery speed and reliability.
      </p>

      <p class="mt-3">Our platform also supports:</p>

      <ul class="pl-5 list-disc space-y-1">
        <li>Automated SMS operations</li>
        <li>Custom reseller branding</li>
        <li>Scheduled SMS campaign management</li>
        <li>Detailed SMS delivery reporting</li>
      </ul>

      <p class="mt-3">
        NestSMS also supports popular local payment gateways such as
        <strong>eSewa, Khalti, and Fonepay</strong> for convenient SMS credit top-ups.
      </p>
    `,
  },

  {
    id: "item-2",
    question: "What is Bulk SMS, and how can it benefit my business in Nepal?",
    answer: `
      <p>
        <strong>Bulk SMS</strong> is a mass communication tool that allows businesses to send messages to thousands of users at once.
        When you choose a reliable bulk SMS service in Nepal, you can connect directly with your audience even in a world dominated by social media feeds.
      </p>

      <p class="mt-3">
        The key benefits of Bulk SMS are:
      </p>

      <ul class="pl-5 list-decimal space-y-2">
        <li>
          <strong>High visibility:</strong>
          Most emails can end up in spam folders, while text messages have a very high open rate and are usually noticed and read quickly by users.
        </li>

        <li>
          <strong>Wide reach:</strong>
          You can reach thousands of customers even if they do not have an internet or mobile data connection.
          Whether they are in a village or a city, your SMS can be delivered directly to their phone.
        </li>

        <li>
          <strong>Cost-effective marketing:</strong>
          SMS marketing can be more affordable than traditional advertising methods such as printed advertisements and TV commercials.
          This can help businesses save money and invest more in other growth opportunities.
        </li>

        <li>
          <strong>Better customer communication:</strong>
          You can send login OTPs instantly, share festive discounts, and inform customers about order updates.
          Bulk SMS helps customers stay informed and can help build long-term customer loyalty.
        </li>
      </ul>
    `,
  },

  {
    id: "item-3",
    question: "Do I need to install any software to use NestSMS's bulk SMS service?",
    answer: `
      <p>
        <strong>No.</strong> You do not need to install any external software to use NestSMS's bulk SMS service.
        Everything can be managed directly from our web-based dashboard.
        After logging in, businesses and clients can manage their SMS campaigns and accounts from one place.
      </p>

      <p class="mt-3">
        With the <strong>NestSMS dashboard</strong>, you can:
      </p>

      <ul class="pl-5 list-disc space-y-1">
        <li>Send bulk SMS to individual contacts or groups</li>
        <li>Create and manage contact lists</li>
        <li>Create, manage, and schedule SMS campaigns</li>
        <li>Check sent SMS and detailed delivery reports</li>
        <li>Manage Sender IDs</li>
        <li>Add SMS credits and view your wallet balance</li>
        <li>View transactions and invoices</li>
        <li>Add team members and manage users</li>
      </ul>

      <p class="mt-3">
        For businesses that need system integration, NestSMS also provides
        <strong>API tokens, webhooks, and API reports</strong>.
        Resellers have a separate dashboard designed to manage their users, SMS credits, and services for clients.
      </p>
    `,
  },

  {
    id: "item-4",
    question: "What is the difference between Promotional and Transactional SMS?",
    answer: `
      <p>
        <strong>Promotional SMS</strong> is used to promote products, services, offers, discounts, events, or special deals.
        Businesses commonly use promotional SMS for marketing campaigns, sales announcements, new product launches, and seasonal promotions.
      </p>

      <p class="mt-3">
        <strong>Transactional SMS</strong> is used to send important messages related to a customer's activity or request.
        These messages may include OTPs, order confirmations, payment updates, booking confirmations, delivery updates, and account notifications.
      </p>

      <p class="mt-3">
        The main difference between promotional and transactional SMS is their <strong>purpose</strong>.
        Promotional SMS focuses on marketing and promotional content, while transactional SMS provides service-related or important information.
      </p>

      <p class="mt-3">
        With NestSMS, businesses can use both types of SMS to communicate with customers
        <strong>quickly, easily, and effectively</strong> in Nepal.
      </p>
    `,
  },

  {
    id: "item-5",
    question: "Can I send bulk SMS in Nepal using a custom brand name?",
    answer: `
      <p>
        <strong>Yes.</strong> You can send SMS using your brand name or a custom Sender ID,
        subject to the required verification and telecom operator approval.
      </p>

      <p class="mt-3">
        The process is as follows:
      </p>

      <ol class="pl-5 list-decimal space-y-2">
        <li>
          Gather the official business documents and company information required for telecom verification.
        </li>

        <li>
          Open the SMS dashboard, go to <strong>Account Settings</strong>, and select
          <strong>Sender ID Request</strong>.
        </li>

        <li>
          Enter your brand name, up to the applicable character limit, and submit it for review.
        </li>

        <li>
          Complete any operator-specific requirements, agreements, minimum volume requirements,
          or security deposits required by regulated telecom operators such as NTC.
        </li>

        <li>
          Once your Sender ID has been approved by the telecom operators,
          select your custom Sender ID from the dropdown menu when creating your SMS campaign.
        </li>
      </ol>
    `,
  },

  {
    id: "item-6",
    question: "Can I send SMS in the Nepali language?",
    answer: `
      <p>
        <strong>Yes.</strong> You can send SMS in the Nepali language using our bulk SMS service in Nepal.
        NestSMS supports <strong>Unicode</strong>, including the Devanagari script used for Nepali.
        This allows businesses to communicate with customers in their preferred language.
      </p>

      <p class="mt-3">
        Communicating in Nepali can help businesses build trust and make their messages more relevant to local customers.
      </p>

      <p class="mt-3">
        There is an important technical difference to remember:
      </p>

      <ul class="pl-5 list-disc space-y-1">
        <li>
          <strong>English SMS:</strong> Up to 160 characters in a single SMS.
        </li>

        <li>
          <strong>Nepali/Unicode SMS:</strong> Up to 70 characters in a single SMS.
        </li>
      </ul>

      <p class="mt-3">
        Whether you are sending Dashain greetings, promotional offers, or local notices,
        sending messages in Nepali can help make your communication clearer and more accessible.
      </p>
    `,
  },

  {
    id: "item-7",
    question: "Is there a limit on how many SMS I can send based on my available credits?",
    answer: `
      <p>
        <strong>No, there is no fixed campaign limit</strong> on the number of SMS you can send through NestSMS,
        provided you have sufficient SMS credits and your account is within applicable sending limits.
      </p>

      <p class="mt-3">
        The number of SMS you can send mainly depends on the
        <strong>SMS credits available in your account</strong> and your applicable SMS rate.
      </p>

      <p class="mt-3">
        For example, if you have enough credits to send <strong>10,000 SMS</strong>,
        you can send them to 10,000 recipients in a campaign, subject to applicable account and operator limits.
      </p>

      <p class="mt-3">
        You can add credits to your NestSMS account whenever needed.
        The dashboard also allows you to check your available credits, SMS rate, recipients, and current balance before sending a campaign.
      </p>

      <p class="mt-3">
        This gives you the flexibility to run both small and large SMS campaigns according to your business requirements.
      </p>
    `,
  },

  {
    id: "item-8",
    question: "Can I track the delivery status of my SMS messages?",
    answer: `
      <p>
        <strong>Yes.</strong> NestSMS makes it easy to track your SMS delivery status.
        Using the SMS reporting tools in the dashboard, you can monitor your campaigns and check the delivery status of individual messages.
      </p>

      <p class="mt-3">
        Follow these steps to check your delivery report:
      </p>

      <ol class="pl-5 list-decimal space-y-2">
        <li>
          <strong>Open the SMS Report:</strong>
          From the side menu of your dashboard, select <strong>SMS Report</strong>.
        </li>

        <li>
          <strong>Select your report:</strong>
          Under this section, select <strong>Sent SMS</strong> to view your SMS dispatch logs.
        </li>

        <li>
          <strong>Filter your logs:</strong>
          Use the available filters to find specific messages and campaigns.
          You can use the <strong>Select Date</strong> dropdown, choose the
          <strong>Logwise</strong> view, or filter by statuses such as
          <strong>Delivered, Pending, or Failed</strong>.
        </li>
      </ol>
    `,
  },

  {
    id: "item-9",
    question: "How can I top up my SMS credit balance for bulk SMS in Nepal?",
    answer: `
      <p>
        SMS credits can be easily recharged using integrated payment methods such as
        <strong>eSewa, Khalti, and Fonepay</strong>.
      </p>

      <p class="mt-3">
        Follow these steps to top up your SMS credit balance:
      </p>

      <ol class="pl-5 list-decimal space-y-2">
        <li>
          Go to the main <strong>Dashboard</strong> and click the arrow icon next to the
          <strong>Available Credits</strong> widget.
        </li>

        <li>
          Open the <strong>Load Credits</strong> window.
        </li>

        <li>
          Enter the number of credits you want to purchase or select one of the predefined amounts.
        </li>

        <li>
          Select your preferred payment method, such as
          <strong>eSewa, Khalti, or Fonepay</strong>.
        </li>

        <li>
          Check the payment summary and confirm that the calculated credits are correct based on your applicable SMS rate.
        </li>

        <li>
          Click <strong>Proceed to Payment</strong> and complete the transaction.
        </li>
      </ol>
    `,
  },

  {
    id: "item-10",
    question: "Can resellers set their own SMS credit prices for clients?",
    answer: `
      <p>
        <strong>Yes.</strong> Resellers can set their own pricing tiers and manually configure custom SMS rates for individual clients from their reseller dashboard.
      </p>

      <p class="mt-3">
        Follow these steps to set custom pricing for a client:
      </p>

      <ol class="pl-5 list-decimal space-y-2">
        <li>
          On the left-hand side of your reseller dashboard, click <strong>Client</strong>
          and select the target client from the list.
        </li>

        <li>
          Open the client's profile and click <strong>Edit</strong> in the
          <strong>Tier</strong> section of the Summary tab.
        </li>

        <li>
          Enter the new custom SMS rate in the applicable rate field.
        </li>

        <li>
          Click <strong>Save</strong> to update the client's private pricing tier.
        </li>
      </ol>
    `,
  },

  {
    id: "item-11",
    question: "What are the payment systems available in NestSMS?",
    answer: `
      <p>
        NestSMS makes it easy to purchase SMS credits using popular payment options available in Nepal.
        You can pay through local payment platforms such as
        <strong>eSewa, Fonepay, and Khalti</strong>.
      </p>

      <p class="mt-3">
        Once your payment is completed, the available credits can be used for
        SMS campaigns, notifications, alerts, OTPs, and other messaging services available through NestSMS.
      </p>

      <p class="mt-3">
        The available payment methods include:
      </p>

      <ul class="pl-5 list-disc space-y-1">
        <li><strong>eSewa</strong></li>
        <li><strong>Fonepay</strong></li>
        <li><strong>Khalti</strong></li>
      </ul>

      <p class="mt-3">
        You can choose the payment method that is most convenient for you and top up your SMS balance whenever you need additional credits.
        Your account balance and credit usage can be checked directly from the NestSMS dashboard.
      </p>

      <p class="mt-3">
        If you face an issue with payments, credits, or SMS delivery,
        our support team can assist you with the issue.
      </p>
    `,
  },
];

export const GENERAL_FAQS: FaqItem[] = NEW_FAQS;
export const HOME_FAQS: FaqItem[] = NEW_FAQS;
