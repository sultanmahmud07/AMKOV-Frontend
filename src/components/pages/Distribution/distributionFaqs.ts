export interface IDistributorFaq {
  question: string;
  answer: string;
}

export const DISTRIBUTOR_FAQS: IDistributorFaq[] = [
  {
    question: "Who can apply to distribute AMKOV cameras?",
    answer:
      "Retail stores, e-commerce sellers, regional importers, and consumer electronics wholesalers interested in carrying AMKOV-branded digital cameras can submit an application for commercial review.",
  },
  {
    question: "What happens after I submit the distributor application?",
    answer:
      "Our B2B sales team in Shenzhen reviews your company profile, target market, sales channel, and selected camera lines, then follows up by email with verified SKU availability, quotation terms, and next steps for a trial order.",
  },
  {
    question:
      "How are MOQ, wholesale pricing, samples, and delivery terms confirmed?",
    answer:
      "Minimum order quantities, wholesale price lists, sample evaluation options, warranty terms, model-level compliance documents, and delivery schedules vary by SKU and destination market and are confirmed in writing after application review.",
  },
  {
    question:
      "What is the difference between AMKOV Distribution and OEM/ODM manufacturing?",
    answer:
      "AMKOV Distribution is for partners selling ready-to-retail AMKOV-branded camera models, while OEM and ODM solutions are for brands developing custom-branded, private-label, or custom-engineered cameras.",
  },
];
