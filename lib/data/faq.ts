export interface FAQItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    q: "How do I place an order?",
    a: "Add products to your cart, fill in your delivery details at checkout, and confirm — it opens a pre-filled WhatsApp message to our team for confirmation.",
  },
  {
    q: "Do you deliver outside Nairobi?",
    a: "Yes, we deliver countrywide. Delivery time depends on your county and is shown at checkout.",
  },
  {
    q: "Are your products genuine?",
    a: "All products are sourced directly from authorized distributors and brand agents in Kenya.",
  },
  {
    q: "How do I pay?",
    a: "Payment is arranged directly with our team over WhatsApp after order confirmation — usually via M-Pesa.",
  },
  {
    q: "Can I return a product?",
    a: "Unopened, sealed products can be returned within 7 days of delivery. Reach out to us on WhatsApp to arrange a return.",
  },
  {
    q: "How do I know which supplement is right for me?",
    a: "Message us on WhatsApp with your goal and we'll recommend a stack that fits your training and budget — completely free.",
  },
];
