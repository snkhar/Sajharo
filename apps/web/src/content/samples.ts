import type { Job, Listing, Report } from "@/data/types";
import { nepalDay } from "@/lib/format";
import type { City, TradeId } from "./trades";

export const samplePhone = "98XXXXXXXX";

function worker(
  id: string,
  name: string,
  trade: TradeId,
  city: City,
  area: string,
  years: number,
  dailyRate: number,
  about: string,
  photoUrl: string | null = null,
): Listing {
  return { id, name, trade, city, area, years, dailyRate, available: id !== "amit", about, photoUrl, phone: samplePhone, verified: ["rajesh", "sita", "suman"].includes(id), hidden: false };
}

/** Placeholder people, shown only while no database is connected. */
export const sampleWorkers: Listing[] = [
  worker("rajesh", "Rajesh Shrestha", "plumbing", "Kathmandu", "Baneshwor", 7, 1600, "Leaking taps, bathroom fitting, water tanks and motors. Brings own tools.", "/photos/plumbing.jpg"),
  worker("sita", "Sita Gurung", "cleaning", "Kathmandu", "Boudha", 4, 1200, "House and office cleaning, and deep cleaning before you move in.", "/photos/cleaning.jpg"),
  worker("hari", "Hari Tamang", "masonry", "Kathmandu", "Kalanki", 15, 1800, "Brickwork, plaster and tiles. Can bring two helpers for bigger jobs."),
  worker("dil-bahadur", "Dil Bahadur Magar", "general_labour", "Kathmandu", "Balkhu", 3, 1100, "Loading, unloading, shifting and site work.", "/photos/shifting.jpg"),
  worker("amit", "Amit Khadka", "electrical", "Kathmandu", "Chabahil", 6, 1700, "House wiring, switchboards, fans and inverter connections.", "/photos/electrical.jpg"),
  worker("suman", "Suman Maharjan", "painting", "Lalitpur", "Patan", 8, 1500, "Inside and outside painting, putty and waterproofing.", "/photos/painting.jpg"),
  worker("kiran", "Kiran Bishwakarma", "carpentry", "Lalitpur", "Jawalakhel", 11, 1800, "Doors, windows, kitchen cabinets and furniture repair.", "/photos/carpentry.jpg"),
  worker("maya", "Maya Chaudhary", "cleaning", "Bhaktapur", "Suryabinayak", 5, 1200, "Regular home cleaning, mornings or full days."),
  worker("krishna", "Krishna Prajapati", "masonry", "Bhaktapur", "Dattatraya", 28, 2000, "Traditional brickwork, repairs to old houses, and stone paving."),
  worker("nabin", "Nabin Thapa", "electrical", "Pokhara", "Lakeside", 5, 1600, "Wiring, lights and water pump repair for homes and hotels."),
];

export function sampleJobs(): Job[] {
  return [
    { id: "cement", title: "Unload two trucks of cement", people: 8, city: "Kathmandu", area: "Kalanki", date: nepalDay(1), time: "07:00", dailyPay: 1200 },
    { id: "flat", title: "Shift a 2-room flat to Patan", people: 4, city: "Kathmandu", area: "Baneshwor", date: nepalDay(2), time: "09:00", dailyPay: 1300 },
    { id: "rooms", title: "Paint three rooms", people: 2, city: "Lalitpur", area: "Jawalakhel", date: nepalDay(3), time: null, dailyPay: 1500 },
    { id: "hall", title: "Clean up after a wedding", people: 5, city: "Bhaktapur", area: "Suryabinayak", date: nepalDay(4), time: "06:00", dailyPay: 1100 },
    { id: "wall", title: "Build a garden wall", people: 3, city: "Pokhara", area: "Lakeside", date: nepalDay(6), time: null, dailyPay: 1800 },
  ];
}

export function sampleReports(): Report[] {
  return [
    { id: "r1", reason: "wrong_number", note: "Someone else picks up this number.", createdAt: new Date().toISOString(), worker: { id: "nabin", name: "Nabin Thapa" } },
  ];
}
