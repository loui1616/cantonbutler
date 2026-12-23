import { priceMovers, site, usd } from "@/data/site";

export type ServicePage = {
  slug: string;
  href: string;
  title: string;
  emphasis?: string;
  lede: string;
  meta: string;
  price: string;
  priceNote: string;
  included: string[];
  excluded: string[];
  steps: { title: string; body: string }[];
  movers: string[];
};

const tripFrom = usd(site.prices.tripDesign.from);
const tripTo = usd(site.prices.tripDesign.to);
const dayFrom = usd(site.prices.dayButler.from);
const dayTo = usd(site.prices.dayButler.to);
const remote = usd(site.prices.remote.amount);

export const servicePages: ServicePage[] = [
  {
    slug: "trip-design",
    href: "/services/trip-design/",
    title: "Trip design",
    lede: "Trip design is one fee for the plan and the setup. We start with a call, write a day-by-day itinerary, place the reservations, and prepare the payments you will need on the ground. A seven-seat car, an executive MPV, a transfer, or airport pickup can be placed with the plan. A host beside you on the days themselves is booked separately, as a day butler.",
    meta: "We plan the trip day by day, place the reservations, and set up payments before you leave. One fee, from $150.",
    price: `From ${tripFrom}`,
    priceNote: `${tripFrom}–${tripTo}, once. The fee moves with the length of the trip and the number of reservations we place.`,
    included: [
      "A call to hear how you actually travel",
      "A day-by-day itinerary for Guangzhou, Foshan, Shenzhen, and Macau",
      "Reservations placed in your name",
      "A seven-seat car, an executive MPV, transfers, or airport pickup, when the plan needs them",
      "Payment setup so the first day is not spent on apps",
    ],
    excluded: [
      "A host walking with you (that is the day butler)",
      "Hotels, trains, meals, tickets, and the car. You pay these directly.",
      "A second round of replanning after the trip has started",
    ],
    steps: [
      {
        title: "A call",
        body: "You tell us who is coming, the dates, the pace, and what you refuse to waste a day on.",
      },
      {
        title: "The plan",
        body: "You receive a day-by-day itinerary with the bookings named and the rough spend at each stop.",
      },
      {
        title: "The setup",
        body: "Payments, a working phone line, and the reservations are in place before you land.",
      },
      {
        title: "The handoff",
        body: "If you want company on the ground, we book day-butler dates. If not, WhatsApp remote support can cover the gaps.",
      },
    ],
    movers: [
      "More cities inside one itinerary",
      "More reservations to place and confirm",
      "Payment and eSIM setup folded into the same job",
      "A Canton Fair week or a public holiday",
    ],
  },
  {
    slug: "day-butler",
    href: "/services/day-butler/",
    title: "Day butler",
    emphasis:
      "A host stays with the day. You pay your own meals, tickets, and hotels, and the host's accompanying costs for that day.",
    lede: `A day butler is a host beside you in Guangzhou, Foshan, Shenzhen, or Macau. The day covers translation, reservations made in person, and the route through the city, for up to ${site.dayHours} hours. The published range is ${dayFrom} to ${dayTo} a day.`,
    meta: "A host beside you for up to 10 hours in Guangzhou, Foshan, Shenzhen, or Macau: translation, reservations, and the route, from $300.",
    price: `From ${dayFrom}`,
    priceNote: `${dayFrom}–${dayTo} a day. The rate is confirmed before you pay.`,
    included: [
      `A host for up to ${site.dayHours} hours`,
      "Translation as the day moves",
      "Reservations made with you, including mini-programs",
      "Help in shops. You pay the shop directly.",
      "A route through the city, planned around the day",
    ],
    excluded: [
      "Your meals, tickets, shopping, hotels, and transport",
      "The host's accompanying ticket, train, border crossing, or meal for that day",
      "A seven-seat car or an executive MPV. We can arrange it. You pay the driver.",
      "Airport pickup at Baiyun, Bao'an, or Macau airport. We can arrange it. You pay for the car.",
      "Flights between cities",
      "A second host",
      "Hong Kong, including a meeting in the Hong Kong arrivals hall",
    ],
    steps: [
      {
        title: "Write on WhatsApp",
        body: "Share the date, the city, and the kind of day you want. Foshan, a food walk, a fair day, a border day.",
      },
      {
        title: "Confirm the fee",
        body: "We quote the day from the published range before any payment. You see the number in the chat.",
      },
      {
        title: "The host meets you",
        body: "We tell you who is coming when the day is confirmed. That person arrives and stays with the day.",
      },
      {
        title: "You pay the venues",
        body: "You pay restaurants, tickets, and shops directly. The host's accompanying costs for that day are stated with the fee. The butler fee is a separate payment.",
      },
    ],
    movers: [...priceMovers],
  },
  {
    slug: "remote-support",
    href: "/services/remote-support/",
    title: "Remote support",
    lede: `Remote support is ${remote} for one problem. Before you fly, we set up a payment app, an eSIM, or the reservation that is blocking the trip. On the dates you book, WhatsApp stays open when something on the ground needs a Chinese speaker.`,
    meta: "Remote support is $79 for one problem: a payment app, an eSIM, or a reservation before you fly, then WhatsApp on the trip.",
    price: remote,
    priceNote: `${remote} for one problem. A separate problem is a separate fee. A person beside you is the day butler.`,
    included: [
      "One defined job: payments, an eSIM, or reservations",
      "The steps done with you, not a link dumped in a chat",
      "WhatsApp on the trip dates you name",
    ],
    excluded: [
      "A host on the ground",
      "Unlimited errands across a whole week",
      "Paying your hotel or shopping bills from our account",
    ],
    steps: [
      {
        title: "Name the problem",
        body: "Alipay, a phone line, a restaurant that only takes a mini-program. One problem at a time.",
      },
      {
        title: "We do it with you",
        body: "You stay on the thread. We translate the screen and stop when a real payment has to be yours.",
      },
      {
        title: "The trip dates",
        body: "During the dates you booked, WhatsApp is there when a driver, a desk, or a menu gets stuck.",
      },
      {
        title: "A day, if you want one",
        body: "If the problem turns into a day on the ground, we quote the day rate instead of stretching this fee.",
      },
    ],
    movers: [
      `The fee stays at ${remote}`,
      `A second problem is another ${remote}`,
      "A day on the ground is quoted from the day-butler range",
    ],
  },
];

export function getService(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
