import type { WorkExperience } from "@/types";

// Employment dates and titles matched to LinkedIn on November 26, 2026.
export const workExperience: WorkExperience[] = [
  {
    role: "Product Lead",
    company: "Hilbert",
    duration: "Jun 2026 - Present",
    logo: "/logos/hilbert.png",
    link: "https://hilberts.ai",
    description: "Lead the product team and expand Hilbert's AI and data offering, working with the CEO and engineering leadership on strategy, priorities, hiring, and customer outcomes.",
    highlights: [
      "Expanded Hilbert's offering with Supplier Intelligence, turning a retailer's request into a new product used by its suppliers. Led the first release about six weeks after resetting the scope, on the agreed date.",
      "Helped sign Hilbert's first customer in Latin America, its first in financial services, three months after the first meeting.",
      "Led product scope and rollout planning for a shared data and metrics foundation across four business units at FreshDirect and Blank Street.",
      "Led product work on Blank Street's forecasting and ordering workflows, with weekly forecast coverage across 52 US stores. In November, UK pilot waste was 15% versus 19% in control stores.",
    ],
    projects: [
      { title: "Supplier Intelligence, from zero to one", href: "/project/supplier-intelligence" },
      { title: "Expanding Hilbert's product offering", href: "/project/hilbert" },
    ],
  },
  {
    role: "Senior Product Manager",
    company: "SE Ranking",
    duration: "Apr 2025 - Jul 2026",
    logo: "/logos/seranking.png",
    link: "https://seranking.com",
    description: "Owned Data API product strategy, pricing, and go-to-market, working with eight engineers, two designers, and the commercial teams.",
    highlights: [
      "Helped grow the Data API business from $0 to $50K MRR in nine months.",
      "Led a strategy to replace monthly API plans with pay-per-use for occasional customers and discounted annual plans for recurring business use. API NDR rose from 55% in January to 112% in June 2026.",
      "Launched the first enterprise API in under two months; the business reached 100+ customers in six months.",
      "Built an MCP integration that accounted for approximately 30% of company signups. A hosted, pay-as-you-go model reduced setup to approximately 30 seconds.",
    ],
    projects: [
      { title: "From $0 to $50K MRR in Nine Months", href: "/project/api-launch" },
      { title: "API NDR from 55% to 112%", href: "/project/pricing-revamp" },
      { title: "MCP Driving 30% of Signups", href: "/project/mcp-integration" },
    ],
  },
  {
    role: "Senior Product Manager - Platform Engineering",
    company: "Eventbrite",
    duration: "Oct 2023 - Apr 2025",
    logo: "/logos/eventbrite.png",
    link: "https://eventbrite.com",
    description: "Owned platform product work, built alignment across 12 engineering leads, and mentored two associate PMs.",
    highlights: [
      "Grew adoption of independent deployments from 0 to 40 engineering teams, reaching 90% adoption of the new architecture.",
      "Launched self-service repository provisioning for 150 engineers, reducing setup from two weeks to 30 minutes.",
    ],
    projects: [
      { title: "Independent Deployments for 40 Teams", href: "/project/polyrepo-migration" },
      { title: "Repo Provisioning in 30 Minutes", href: "/project/repo-creation" },
    ],
  },
  {
    role: "Senior Technical Product Manager",
    company: "Getir",
    duration: "Oct 2022 - Oct 2023",
    logo: "/logos/getir.png",
    link: "https://getir.com",
    description: "Owned developer experience for 200+ engineers. Led adoption of platform tools across 15 product teams.",
    highlights: [
      "Led deployment modernization that increased release frequency by approximately 60% and reduced deployment time from hours to approximately five minutes.",
      "Launched an internal developer platform used monthly by 200+ engineers, reducing time to a new hire's 10th pull request from 60 to 20 days.",
    ],
    projects: [
      { title: "60% More Releases", href: "/project/gitops-migration" },
      { title: "Implemented IDP for Faster Onboarding", href: "/project/backstage-idp" },
    ],
  },
  {
    role: "Product Manager",
    company: "Twilio",
    duration: "Sep 2021 - Oct 2022",
    logo: "/logos/twilio.png",
    link: "https://twilio.com",
    description: "Helped build Twilio Live for the emerging large-scale streaming market within the Video business unit.",
    highlights: [
      "Contributed to approximately $200K in new incremental MRR through Twilio Live.",
      "Turned requirements from major at-risk accounts into a streaming offering available across the customer base, partnering with sales on early adoption.",
    ],
    projects: [
      { title: "New Streaming Revenue with Twilio Live", href: "/project/twilio-video" },
    ],
  },
  {
    role: "Product Manager",
    company: "Stayforlong",
    duration: "Jan 2020 - Sep 2021",
    logo: "/logos/stayforlong.png",
    link: "https://stayforlong.com",
    description: "Led the post-pandemic launch of the US market for a European online travel platform.",
    highlights: [
      "The US market reached approximately 20% of company revenue within two months.",
      "Coordinated product, payments, localization, supply, and go-to-market to unlock US bookings.",
    ],
    projects: [
      { title: "Opened the US Market Post-Pandemic", href: "/project/stayforlong" },
    ],
  },
  {
    role: "Product Owner",
    company: "PayFit",
    duration: "Jan 2019 - Jan 2020",
    logo: "/logos/payfit.png",
    link: "https://payfit.com",
    description: "First PM hired in Spain. Adapted the French payroll and HR product to Spanish requirements and customer needs, partnering with sales on local priorities and go-to-market.",
  },
  {
    role: "Co-founder",
    company: "Skuld",
    duration: "Aug 2018 - Nov 2018",
    description: "Co-founded and built a tool to help engineering and product teams identify technical debt and understand its impact. Led customer discovery and product iteration; we did not find sufficient demand for a sustainable business.",
  },
  {
    company: "UPCnet",
    duration: "Jun 2016 - Aug 2018",
    positions: [
      {
        role: "BI Engineer",
        duration: "Jan 2017 - Aug 2018",
        description: "Designed and developed analytics and big-data solutions, including R Shiny visualizations, MicroStrategy dashboards, and data transformation with Python and Pentaho.",
      },
      {
        role: "Intern BI Engineer",
        duration: "Jun 2016 - Jan 2017",
        description: "Supported analytics projects through ETL development, databases, and Python programming.",
      },
    ],
  },
];
