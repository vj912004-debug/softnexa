export type Industry = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  challenges: string[];
  modules: { title: string; text: string }[];
  flow: string[];
};

export const industries: Industry[] = [
  {
    slug: "steel-metals", title: "Steel & metals", short: "Manage stock, quotations, dispatch and receivables in one connected system.",
    intro: "For steel traders, profile suppliers and metal processors, connect stock by grade, size and weight with the sales and purchase workflows your team already uses.",
    challenges: ["Multiple stock sizes, grades and units", "Manual quotations, weighment and rate calculations", "Disconnected dispatch, invoicing and payment records"],
    modules: [
      {title:"Stock & material",text:"Track grades, profiles, dimensions, weights, batches and stock movements."},
      {title:"Sales & quotations",text:"Create quotations, orders and pro forma invoices from reusable customer and product data."},
      {title:"Purchasing & dispatch",text:"Manage purchase orders, inward material, loading and delivery documents."},
      {title:"Accounts & reporting",text:"Bring balances, receivables, approvals and margin views into one workflow."},
    ],
    flow: ["Enquiry & quotation","Order & stock check","Dispatch & invoice","Payment & reporting"],
  },
  {
    slug: "manufacturing", title: "Manufacturing", short: "Connect production planning, inventory, quality checks and order fulfilment.",
    intro: "Bring production, procurement, shop-floor work, quality and finance together. Start with the modules you need and expand as your operations grow.",
    challenges: ["Disconnected production and inventory records", "Unclear work-in-progress and order timelines", "Repetitive reporting and approval work"],
    modules: [
      {title:"Planning & production",text:"Plan jobs, bills of material, work orders and production stages."},
      {title:"Inventory & purchase",text:"Track materials and replenishment against project and production requirements."},
      {title:"Quality & dispatch",text:"Record checks, nonconformance and finished-goods dispatch."},
      {title:"Performance dashboards",text:"View order status, open jobs, stock and operational activity."},
    ],
    flow: ["Customer order","Material planning","Production & quality","Dispatch & billing"],
  },
  {
    slug: "petroleum-industrial", title:"Petroleum & industrial equipment", short:"Connect enquiries, equipment sales, service visits and spare-part management.",
    intro:"Build a connected workflow for equipment suppliers and industrial service businesses, from initial requirement and quotation to delivery, commissioning and ongoing service.",
    challenges:["Enquiries scattered across calls, email and spreadsheets","Manual quotations and technical documentation","Service history and spare parts tracked separately"],
    modules:[
      {title:"Enquiry & CRM",text:"Organize leads, requirements, quotations and customer follow-ups."},
      {title:"Equipment & spares",text:"Manage catalogues, specifications, inventory and purchasing."},
      {title:"Service operations",text:"Track installations, site visits, work reports and service reminders."},
      {title:"Documents & accounts",text:"Generate reusable project documents, invoices and operational reports."},
    ],
    flow:["Enquiry & requirements","Quote & order","Delivery & commissioning","Service & follow-up"],
  },
  {
    slug:"trading-distribution", title:"Trading & distribution", short:"Track purchases, warehouses, sales and deliveries from a single workspace.",
    intro:"Make everyday buying, selling and dispatch easier with a system that tracks customers, stock, suppliers and order progress together.",
    challenges:["Duplicate entries across buying and selling","Stock availability across locations","Payment and delivery follow-ups"],
    modules:[
      {title:"Sales & purchase",text:"Connect quotations, orders, supplier purchases and invoices."},
      {title:"Inventory & warehouses",text:"Monitor stock movement and available quantities across locations."},
      {title:"Logistics & dispatch",text:"Plan deliveries, document shipment progress and organize proofs of delivery."},
      {title:"Receivables & insights",text:"Follow outstanding balances, due dates and operational trends."},
    ],
    flow:["Purchase & receiving","Sales order","Pick & dispatch","Invoice & collection"],
  },
  {
    slug:"field-services", title:"Field services", short:"Simplify job scheduling, technician activity, approvals and customer updates.",
    intro:"Coordinate field teams and the people they serve with mobile-friendly tools, clear schedules and a shared history of work.",
    challenges:["Jobs coordinated through calls and messages","Missing visit reports and proof of work","Inconsistent customer updates and invoicing"],
    modules:[
      {title:"Job scheduling",text:"Assign visits, track availability and manage job priorities."},
      {title:"Mobile workflows",text:"Capture checklists, photos, notes and work completion on site."},
      {title:"Customer records",text:"Keep site history, equipment records and service requests together."},
      {title:"Reporting & billing",text:"Generate visit summaries, approvals and invoice-ready records."},
    ],
    flow:["Request & schedule","Assign & visit","Capture work","Review & invoice"],
  },
  {
    slug:"retail-commerce", title:"Retail & commerce", short:"Build a better online presence and connect products, orders and customer service.",
    intro:"Create customer-facing websites and portals that connect enquiries or purchases with the operational systems behind your business.",
    challenges:["Customers struggle to find products online","Manual order, inventory and customer data entry","Inconsistent customer communication"],
    modules:[
      {title:"Website & catalogue",text:"Show products and services in a responsive, easy-to-navigate experience."},
      {title:"Orders & stock",text:"Connect order information with available stock and fulfilment."},
      {title:"Customer CRM",text:"Organize customer records, enquiries and follow-up activity."},
      {title:"Workflow automation",text:"Reduce repeated updates with configured notifications and reporting."},
    ],
    flow:["Browse & enquire","Order & confirmation","Fulfilment","Customer follow-up"],
  },
];

export const getIndustry = (slug: string) => industries.find(item => item.slug === slug);
