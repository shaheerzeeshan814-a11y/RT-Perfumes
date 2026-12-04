export type FAQ = {
  id: string;
  question: string;
  answer: string;
};

export const FAQS: FAQ[] = [
  {
    id: "faq-1",
    question: "How do I place an order?",
    answer:
      "RT Perfumes does not process online payments. To order, send us a message on WhatsApp using the button on this site with the name of the fragrance and size you would like. Our team will confirm availability and guide you through next steps.",
  },
  {
    id: "faq-2",
    question: "Are all fragrances available right now?",
    answer:
      "Availability varies by fragrance and size. Please WhatsApp us with the product you are interested in, and we will confirm current stock before you place your order.",
  },
  {
    id: "faq-3",
    question: "What collections do you offer?",
    answer:
      "RT Perfumes offers two principal collections — For Him and For Her — alongside signature unisex expressions. Browse the collections page or speak with us on WhatsApp for guidance.",
  },
  {
    id: "faq-4",
    question: "How are prices shared?",
    answer:
      "Prices are quoted in Pakistani Rupees (PKR). Because availability and stock change, please WhatsApp us for the most current price of any fragrance.",
  },
  {
    id: "faq-5",
    question: "How is delivery handled?",
    answer:
      "Delivery arrangements are confirmed individually with our team over WhatsApp based on your location and order. Please contact us to discuss delivery options and timelines.",
  },
  {
    id: "faq-6",
    question: "How can I get customer assistance?",
    answer:
      "For any assistance — product selection, ordering, or after-sales support — message us on WhatsApp. We respond to every enquiry personally.",
  },
];
