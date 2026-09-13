import { FaqItem } from "@/types/FAQ";

const NEW_FAQS: FaqItem[] = [
  {
    id: "item-1",
    question: "What is NestSMS, and how does it work in Nepal?",
    answer: `Nest SMS is best bulk messaging service provider in Nepal. It is designed to help businesses across Nepal to communicate with their customers effortlessly. We provide easy and simple to use web dashboards and powerful APIs that help businesses to send promotional messages, transactional alerts, and secure OTPs in few clicks.

We deliver text messages using local telecom networks like Nepal Telecom and Ncell which provides high delivery speed and reliability.

Our platform also supports automated operations, custom reseller branding, scheduled campaign management, and detailed delivery reporting.

We also support integrated payment methods like popular local payment gateways like eSewa, Khalti, and Fonepay for smooth credit top-up.`
  },
  {
    id: "item-2",
    question: "What is Bulk SMS, and how can it benefit my business in Nepal?",
    answer: `Bulk SMS is a mass communication tool that lets a business send messages to thousands of users at a time. When you choose a reliable bulk SMS service in Nepal it will help you to connect directly with your audience in this generation of social media feeds. 

The key benefits of Bulk SMS are:
1. Most of the email goes into spam but text messages have almost 98% open rate. They are noticed and read instantly by the users.
2. You can reach thousands of customers even if they do not have internet or data connection at their phones. Whether they are in a village or at the city your message can arrive at their phone easily. 
3. Texting is cheaper than printing ads or TV commercials. Bulk SMS will help you save money on advertising and you can use that for other growth opportunities for your business. 
4. You can send the login OTPs instantly, share the festive discounts and inform the customers about order updates. Bulk SMS will help your customers stay informed and help to build loyalty.`
  },
  {
    id: "item-3",
    question: "Do I need to install any software to use NestSMS's bulk SMS service?",
    answer: `No, you do not need to install any external software to use NestSMS’s bulk SMS service. Everything can be managed directly from our web-based dashboard. After logging in, businesses and clients can manage their SMS campaigns and accounts from one place.

With the NestSMS dashboard, you can:

 Send bulk SMS to individual contacts or groups
 Create and manage contact lists
 Create, manage, and schedule SMS campaigns
 Check sent SMS and detailed delivery reports
 Manage Sender IDs
 Add SMS credits and view your wallet balance
 View transactions and invoices
 Add team members and manage users

For businesses that need system integration, NestSMS also provides API tokens, webhooks, and API reports. Similarly, resellers have a separate dashboard designed to manage their users, SMS credits, and services for clients.`
  },
  {
    id: "item-4",
    question: "What is the difference between Promotional and Transactional SMS?",
    answer: `Promotional SMS is used to promote products, services, offers, discounts, events, or special deals. Most of the businesses use this service for marketing campaigns, sales announcements, new product launches, and seasonal promotions.
Transactional SMS is used to send important messages related to a customer's activity or request. These messages may contain OTPs, order confirmations, payment updates, booking confirmations, delivery updates, and account notifications.
The main difference between promotional and transactional sms is their purpose. Promotional SMS is focused on marketing and reaching customers with promotional content, but Transactional SMS provides service-related or important information. With NestSMS, businesses can use both types of SMS to communicate with customers easily, quickly and effectively in Nepal.`
  },
  {
    id: "item-5",
    question: "Can I send bulk SMS in Nepal using a custom brand name?",
    answer: `Yes, you can easily use and send SMS using your Brand name or Custom sender ID.

The process required is below:

Gather all official business documents and company information needed for telecom verification.
Open SMS dashboard and go to account settings and then choose the Sender ID Request.
Type in the name of the brand up to 11 characters and submit it for review.
Finalize operator-specific agreements, such as minimum volume contracts or security deposits required by regulated operators like NTC.
After it has been approved by the telecom operators, choose your custom Sender ID from the drop-down menu when composing your broadcast campaigns.`
  },
  {
    id: "item-6",
    question: "Can I send SMS in the Nepali language?",
    answer: `Yes you can send messages in the Nepali language using our bulk sms service in Nepal. Our bulk sms service fully supports Unicode, which is the Devanagari script. This lets you talk to your customers in their language. Speaking in Nepali builds trust and keeps customers more engaged.

There is a technical difference you have to remember. English messages can have up to 160 characters in one SMS. Likewise Nepali messages can only have 70 characters. Whether you are sending Dashain greetings or local notices using sms, in Nepali language makes sure your message is clear.`
  },
  {
    id: "item-7",
    question: "Is there a limit on how many SMS I can send based on my available credits?",
    answer: `No, there is no fixed limit on the number of text messages you can send through NestSMS. The number of SMS you can send depends mainly on the SMS credits available in your account and the rate per SMS. For example, if you have enough credits to send 10,000 messages, you can send them to 10,000 recipients in a campaign.

You can also add credits to your NestSMS account whenever needed and use them for your SMS campaigns. The dashboard also shows your available credits, SMS rate, recipients, and current balance. You can check your credit usage before sending a campaign. This gives you the flexibility to send small or large bulk SMS campaigns according to your needs.`
  },
  {
    id: "item-8",
    question: "Can I track the delivery status of my SMS messages?",
    answer: `Tracking your messages will be very easy with our bulk SMS service in Nepal. With the help of our tracking tools you can keep a close eye on each and every campaign you make direct from your portal. 
Below are the steps on how to check your delivery report: 
Go to Menu : On the side of your dashboard you will find an option called SMS Report. 
Select your report: Under this section there are three options available. Click on Sent SMS to view your dispatch logs. 
Filter your logs: On the right side of the dashboard you can easily sort your logs to find what you're looking for. You can use the Select Date dropdown, choose the Logwise view or filter by All Statuses (such as Delivered, Pending or Failed).`
  },
  {
    id: "item-9",
    question: "How can I top up my SMS credit balance for bulk SMS in Nepal?",
    answer: `SMS credit can be easily recharged by using integrated payment methods such as eSewa, Khalti and FonePay.
Here are the complete steps:
Go to the main Dashboard and click on the arrow icon next to Available Credits widget and then Open the Load Credits window.
Enter the Credit Number you need to purchase or you can select the predefined amount.
Select your payment method from the dropdown menu, such as eSewa, Khalti, or Fonepay.
Check your payment summary and make sure calculated credits are correct based on your rate per SMS.
Click the Proceed to Payment button and complete your transaction.`
  },
  {
    id: "item-10",
    question: "Can resellers set their own SMS credit prices for clients?",
    answer: `Yes, resellers can set their own pricing tiers and can manually set custom SMS credit rates for every client from their reseller profile settings.

Following are the steps for setting up custom pricing for clients:
On the left hand side of your reseller dashboard, click Client and then choose the target client from the list.
Select the Edit button in the Tier section of the client profile Summary tab. 
Enter your new custom SMS rate for each SMS into the input field.
Click Save to update the new rate and successfully add the new private pricing tier for that client.`
  },
  {
    id: "item-11",
    question: "What are the payment systems available in Nest SMS?",
    answer: `NestSMS makes it easy to add SMS credits using popular payment options available in Nepal. You can pay through local wallets like eSewa, Fonepay, and Khalti. Once the payment is completed, you can use the available credits for your SMS campaigns, notifications, alerts, OTPs, and other messaging services available in NestSMS.

You can choose the most convenient payment method to top up your SMS balance whenever you need more credits. Your account balance and credit usage can be checked directly from your NestSMS dashboard. If you ever face an issue with payment, credits, or sending SMS, our 24/7 expert support team is available to help you whenever you need assistance.`
  }
];

export const GENERAL_FAQS: FaqItem[] = NEW_FAQS;
export const HOME_FAQS: FaqItem[] = NEW_FAQS;