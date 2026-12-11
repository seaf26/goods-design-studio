/* Home page FAQ. Shared by the visible section and the FAQPage JSON-LD so
   the structured data can never drift from what the page shows. */
export const homeFaqItems = [
  { id: "build", questionKey: "home.faq.build.q", answerKey: "home.faq.build.a" },
  { id: "fit", questionKey: "home.faq.fit.q", answerKey: "home.faq.fit.a" },
  { id: "process", questionKey: "home.faq.process.q", answerKey: "home.faq.process.a" },
  {
    id: "integration",
    questionKey: "home.faq.integration.q",
    answerKey: "home.faq.integration.a",
  },
  { id: "markets", questionKey: "home.faq.markets.q", answerKey: "home.faq.markets.a" },
  { id: "stack", questionKey: "home.faq.stack.q", answerKey: "home.faq.stack.a" },
  { id: "start", questionKey: "home.faq.start.q", answerKey: "home.faq.start.a" },
] as const;
