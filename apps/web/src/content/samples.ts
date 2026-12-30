import type { City, FigureId, TradeId } from "./trades";

export type Worker = {
  id: string;
  name: string;
  trade: TradeId;
  city: City;
  area: string;
  years: number | null;
  dailyRate: number;
  freeToday: boolean;
  about: string;
  phone: string;
  /** Sample numbers are masked and must not become call links. */
  sample: boolean;
  figure: FigureId;
  photoUrl: string | null;
};

export type Job = {
  id: string;
  title: string;
  people: number;
  city: City;
  area: string;
  when: string;
  dailyPay: number;
  mine: boolean;
};

function worker(
  id: string,
  name: string,
  trade: TradeId,
  city: City,
  area: string,
  years: number,
  dailyRate: number,
  freeToday: boolean,
  figure: FigureId,
  about: string,
): Worker {
  return { id, name, trade, city, area, years, dailyRate, freeToday, figure, about, phone: "98XXXXXXXX", sample: true, photoUrl: null };
}

/** Placeholder people for the preview. Remove when the database is connected. */
export const sampleWorkers: Worker[] = [
  worker("rajesh", "Rajesh Shrestha", "plumbing", "Kathmandu", "Baneshwor", 7, 1600, true, "w1", "Leaking taps, bathroom fitting, water tanks and motors. Brings own tools."),
  worker("sita", "Sita Gurung", "cleaning", "Kathmandu", "Boudha", 4, 1200, true, "w5", "House and office cleaning, and deep cleaning before you move in."),
  worker("hari", "Hari Tamang", "masonry", "Kathmandu", "Kalanki", 15, 1800, true, "w3", "Brickwork, plaster and tiles. Can bring two helpers for bigger jobs."),
  worker("dil-bahadur", "Dil Bahadur Magar", "general_labour", "Kathmandu", "Balkhu", 3, 1100, true, "w7", "Loading, unloading, shifting and site work."),
  worker("amit", "Amit Khadka", "electrical", "Kathmandu", "Chabahil", 6, 1700, false, "w2", "House wiring, switchboards, fans and inverter connections."),
  worker("suman", "Suman Maharjan", "painting", "Lalitpur", "Patan", 8, 1500, true, "w4", "Inside and outside painting, putty and waterproofing."),
  worker("kiran", "Kiran Bishwakarma", "carpentry", "Lalitpur", "Jawalakhel", 11, 1800, true, "w6", "Doors, windows, kitchen cabinets and furniture repair."),
  worker("maya", "Maya Chaudhary", "cleaning", "Bhaktapur", "Suryabinayak", 5, 1200, true, "w8", "Regular home cleaning, mornings or full days."),
  worker("krishna", "Krishna Prajapati", "masonry", "Bhaktapur", "Dattatraya", 28, 2000, true, "w9", "Traditional brickwork, repairs to old houses, and stone paving."),
  worker("nabin", "Nabin Thapa", "electrical", "Pokhara", "Lakeside", 5, 1600, true, "w10", "Wiring, lights and water pump repair for homes and hotels."),
];

export const sampleJobs: Job[] = [
  { id: "cement", title: "Unload two trucks of cement", people: 8, city: "Kathmandu", area: "Kalanki", when: "Tomorrow, 7 am", dailyPay: 1200, mine: false },
  { id: "flat", title: "Shift a 2-room flat to Patan", people: 4, city: "Kathmandu", area: "Baneshwor", when: "Saturday, 9 am", dailyPay: 1300, mine: false },
  { id: "rooms", title: "Paint three rooms", people: 2, city: "Lalitpur", area: "Jawalakhel", when: "This week", dailyPay: 1500, mine: false },
  { id: "wedding", title: "Clean up after a wedding", people: 5, city: "Bhaktapur", area: "Suryabinayak", when: "Sunday, 6 am", dailyPay: 1100, mine: false },
  { id: "wall", title: "Build a garden wall", people: 3, city: "Pokhara", area: "Lakeside", when: "This week", dailyPay: 1800, mine: false },
];
