// data/pricingData.js
const pricingData = [
  {
    id:1,
    heading: "Stater",
    tagline: "Kickstart your productivity journey",
    price: "9",
    features: ["Up to 5 team members", "Access to all core features", "Kanban, List & Grid views","Task labels, due dates, and priorities","Email support"],
    isRecommended: false,
    tags:[]
  },
  {
    id:2,
    heading: "Pro",
    tagline: "Built for fast-growing teams",
    price: "19",
    features: ["Up to 25 team members", "Recurring tasks & reminders", "Commenting & file attachments","Priority support"],
    isRecommended: true,
    tags:["Recommended"]

  },
  {
    id:3,
    heading: "Enterprise",
    tagline: "Customized for large teams & organizations",
    price: "999",
    features: ["Unlimited members & projects", "Advanced admin controls & roles", "Dedicated account manager","Custom integrations","SAML/SSO and team analytics"],
    isRecommended: false,
    tags:[]

  },
];

export default pricingData;
