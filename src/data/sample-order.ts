import { rupees } from "@/lib/format";
import type { StampStatus } from "@/components/ui/stamp";

const qty = 120;
const rate = 450;
const subtotal = qty * rate;
const gstRate = 0.18;
const gst = subtotal * gstRate;
const stockBefore = 80;

/** Sample data used in the hero and the order story. Not a real customer. */
export const order = {
  no: "1048",
  customer: "Sample Traders",
  item: "Steel brackets, 40 mm",
  qty,
  rate,
  subtotal,
  gst,
  total: subtotal + gst,
  invoiceNo: "INV-0312",
  rack: "A-12",
  boxes: 6,
  vehicle: "Truck 4",
  stock: { before: stockBefore, inStock: stockBefore + qty, left: stockBefore },
} as const;

export const stageIds = [
  "enquiry",
  "quotation",
  "job",
  "stock",
  "dispatch",
  "invoice",
  "paid",
] as const;

export type StageId = (typeof stageIds)[number];

export type Stage = {
  id: StageId;
  name: string;
  status: StampStatus;
  /** Title of the screen shown at this stage */
  screen: string;
  /** What changed, in plain words */
  text: string;
  /** The one fact this stage adds to the record */
  gained: string;
  /** Whether the order has a price yet */
  priced: boolean;
};

export const stages: readonly Stage[] = [
  {
    id: "enquiry",
    name: "Enquiry",
    status: "New",
    screen: "Enquiries",
    text: "A message comes in. It gets a number, a customer and a place in the list, so nobody has to remember it.",
    gained: `${order.qty} pieces`,
    priced: false,
  },
  {
    id: "quotation",
    name: "Quotation",
    status: "Sent",
    screen: "Quotations",
    text: "The same record gets a rate. Tax and total are worked out for you, and the quotation is ready to send.",
    gained: rupees(order.total),
    priced: true,
  },
  {
    id: "job",
    name: "Job",
    status: "In progress",
    screen: "Job board",
    text: "The customer says yes. The quotation becomes a job card with a team and a due date.",
    gained: "Line 2",
    priced: true,
  },
  {
    id: "stock",
    name: "Stock",
    status: "Reserved",
    screen: "Stock",
    text: "Finished brackets go into stock and are held for this order. Sales can see what is left to sell.",
    gained: `${order.qty} held`,
    priced: true,
  },
  {
    id: "dispatch",
    name: "Dispatch",
    status: "Dispatched",
    screen: "Dispatch",
    text: "Stores print the label from the order. Everyone can see that the goods have left.",
    gained: order.vehicle,
    priced: true,
  },
  {
    id: "invoice",
    name: "Invoice",
    status: "Pending",
    screen: "Invoices",
    text: "The invoice fills itself in from the order. Quantity, rate and tax already match.",
    gained: order.invoiceNo,
    priced: true,
  },
  {
    id: "paid",
    name: "Paid",
    status: "Paid",
    screen: "Payments",
    text: "The payment is matched and the order closes. Its full history stays in one place.",
    gained: "Closed",
    priced: true,
  },
];
