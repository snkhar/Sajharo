import type { CategoryPhotoKey, PortraitKey } from "../assets/visuals";

export const locations = ["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara"] as const;

export const workCategories = [
  "Construction labour",
  "Loading and unloading",
  "House shifting",
  "Cleaning labour",
  "Farming and agricultural work",
  "Event helpers",
  "General labour",
  "Other",
] as const;

export const serviceCategories: {
  id: CategoryPhotoKey;
  label: string;
  summary: string;
  includes: string[];
}[] = [
  {
    id: "plumbing",
    label: "Plumbing",
    summary: "Leaks, fittings, and bathroom or kitchen pipe work.",
    includes: ["Leak checks", "Tap and pipe fitting", "Blocked drain visits"],
  },
  {
    id: "electrical",
    label: "Electrical",
    summary: "Wiring, switches, and small electrical repairs.",
    includes: ["Outlet and switch work", "Light fitting", "Wiring checks"],
  },
  {
    id: "cleaning",
    label: "Cleaning",
    summary: "Home cleaning by a specialist you choose.",
    includes: ["Kitchen and bath", "Floor cleaning", "Move-out refresh"],
  },
  {
    id: "carpentry",
    label: "Carpentry",
    summary: "Wood repair, fitting, and small furniture work.",
    includes: ["Door and frame fitting", "Shelf repair", "Wood finishing"],
  },
  {
    id: "painting",
    label: "Painting",
    summary: "Interior wall painting and touch-ups.",
    includes: ["Wall prep", "Roller painting", "Small touch-ups"],
  },
  {
    id: "appliance",
    label: "Appliance Repair",
    summary: "Repair visits for home appliances.",
    includes: ["Washer checks", "Basic appliance diagnosis", "Part inspection"],
  },
  {
    id: "ac",
    label: "AC Repair",
    summary: "Split air-conditioner service and repair.",
    includes: ["Filter cleaning", "Cooling checks", "Indoor unit service"],
  },
  {
    id: "shifting",
    label: "Home Shifting",
    summary: "Household moving with a specialist crew preview.",
    includes: ["Packing help", "Furniture moving", "Local transport"],
  },
];

export type DemoProfessional = {
  id: string;
  name: string;
  role: string;
  categoryId: CategoryPhotoKey;
  portrait: PortraitKey;
  experience: string;
  skills: string[];
  rating: number;
  reviews: number;
  pricePlaceholder: string;
  availabilityPlaceholder: string;
  summary: string;
};

export const professionals: DemoProfessional[] = [
  {
    id: "rajesh",
    name: "Rajesh Shrestha",
    role: "Plumber",
    categoryId: "plumbing",
    portrait: "rajesh",
    experience: "5+ years sample experience",
    skills: ["Pipe fitting", "Leak repair", "Bathroom fixtures"],
    rating: 4.8,
    reviews: 245,
    pricePlaceholder: "Pricing is not live yet",
    availabilityPlaceholder: "Availability is not connected yet",
    summary: "Sample home-service profile for plumbing. This person is not a verified KaamSathi professional.",
  },
  {
    id: "sita",
    name: "Sita Gurung",
    role: "Cleaner",
    categoryId: "cleaning",
    portrait: "sita",
    experience: "4+ years sample experience",
    skills: ["Home cleaning", "Kitchen detail", "Move-out clean"],
    rating: 4.7,
    reviews: 189,
    pricePlaceholder: "Pricing is not live yet",
    availabilityPlaceholder: "Availability is not connected yet",
    summary: "Sample home-service profile for cleaning. This person is not a verified KaamSathi professional.",
  },
  {
    id: "amit",
    name: "Amit Khadka",
    role: "Electrician",
    categoryId: "electrical",
    portrait: "amit",
    experience: "6+ years sample experience",
    skills: ["Wiring", "Switch repair", "Light installation"],
    rating: 4.9,
    reviews: 320,
    pricePlaceholder: "Pricing is not live yet",
    availabilityPlaceholder: "Availability is not connected yet",
    summary: "Sample home-service profile for electrical work. This person is not a verified KaamSathi professional.",
  },
];

export type RequestStatus = "active" | "completed" | "cancelled";

export type DemoRequest = {
  id: string;
  flow: "labour" | "home";
  title: string;
  status: RequestStatus;
  place: string;
  when: string;
  summary: string;
  steps: { label: string; state: "done" | "current" | "waiting" | "stopped" }[];
};

export const demoRequests: DemoRequest[] = [
  {
    id: "labour-active",
    flow: "labour",
    title: "Construction labour",
    status: "active",
    place: "Kathmandu",
    when: "12 Dec 2026 · 08:00 · 4 workers",
    summary: "Demo active request. KaamSathi would arrange the crew. No worker profiles were selected.",
    steps: [
      { label: "Preview created", state: "done" },
      { label: "KaamSathi reviewing the job", state: "current" },
      { label: "Crew arranged", state: "waiting" },
      { label: "Work finished", state: "waiting" },
    ],
  },
  {
    id: "home-active",
    flow: "home",
    title: "Plumbing · sample profile",
    status: "active",
    place: "Lalitpur",
    when: "14 Dec 2026 · 10:30",
    summary: "Demo home-service request for a sample profile. Nothing was booked.",
    steps: [
      { label: "Preview created", state: "done" },
      { label: "Waiting for a real booking system", state: "current" },
      { label: "Visit completed", state: "waiting" },
    ],
  },
  {
    id: "home-done",
    flow: "home",
    title: "Cleaning · sample profile",
    status: "completed",
    place: "Bhaktapur",
    when: "2 Nov 2026 · 09:00",
    summary: "Demo completed request. This visit did not happen.",
    steps: [
      { label: "Preview created", state: "done" },
      { label: "Marked complete in sample data", state: "done" },
    ],
  },
  {
    id: "labour-cancelled",
    flow: "labour",
    title: "Event helpers",
    status: "cancelled",
    place: "Pokhara",
    when: "20 Nov 2026 · 16:00 · 6 workers",
    summary: "Demo cancelled request. No crew was sent.",
    steps: [
      { label: "Preview created", state: "done" },
      { label: "Cancelled in sample data", state: "stopped" },
    ],
  },
];

export const demoNotifications = [
  {
    id: "n1",
    title: "Sample crew update",
    body: "A daily-wage preview would show here when KaamSathi assigns a crew.",
    time: "Today",
  },
  {
    id: "n2",
    title: "Sample home-service note",
    body: "Professional requests stay separate from daily-wage labour.",
    time: "Yesterday",
  },
  {
    id: "n3",
    title: "This inbox is illustrative",
    body: "No live notifications are connected yet.",
    time: "This week",
  },
] as const;

export const demoProfile = {
  name: "Sample customer",
  phone: "+977 9800000000",
  email: "guest@example.com",
  note: "Demo profile. This is not a signed-in account.",
};

export const demoAddresses = [
  { id: "home", label: "Home", line: "Pulchowk, Lalitpur", note: "Sample address" },
  { id: "site", label: "Work site", line: "New Baneshwor, Kathmandu", note: "Sample address" },
];
