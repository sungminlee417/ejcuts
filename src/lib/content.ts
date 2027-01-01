/**
 * EJ Cuts site content.
 *
 * Updated Jan 1, 2027: EJ now works at Mary's Hair Studio.
 * EJ is a licensed cosmetologist and hair stylist, not a barber.
 * Prices are Mary's website prices for now, except EJ's corrections:
 * Facial + Foot Massage $110 and Manicure $30.
 */

export interface Service {
  name: string;
  description: string;
  price: string;
  duration: string;
}

export interface SiteContent {
  brandName: string;
  tagline: string;
  heroHeading: string;
  heroSubheading: string;
  aboutHeading: string;
  aboutBody: string;
  services: Service[];
  hours: { days: string; time: string }[];
  location: string;
  phone: string;
  email: string;
  bookingUrl: string;
  instagramUrl: string;
  faqs: { question: string; answer: string }[];
}

export const placeholderContent: SiteContent = {
  brandName: "EJ Cuts",
  tagline: "EJ at Mary's Hair Studio",
  heroHeading: "EJ CUTS",
  heroSubheading:
    "EJ at Mary's Hair Studio, 1508 Lavaca St, Austin, TX 78701. Haircuts, shampoo & blow dry, perm, color, facial, manicure, pedicure, and waxing.",
  aboutHeading: "Meet EJ",
  aboutBody:
    "I am EJ, a licensed hair stylist in Austin. I now work at Mary's Hair Studio, 1508 Lavaca St, Austin, TX 78701. I am kind and patient. I listen carefully to what you want, and I take my time to do it right. I do men's haircuts, women's haircuts, kids' haircuts, shampoo & blow dry, perms, color, facials, manicures, pedicures, and waxing. For facial services, we use Aveda products. Mary's is an Aveda salon, and we use Aveda products in our services.",
  services: [
    {
      name: "Men's Haircut",
      description: "Men's haircut, including long hair and fade, done with care.",
      price: "$40-$65+",
      duration: "",
    },
    {
      name: "Women's Haircut",
      description: "Women's haircut, shaped to you.",
      price: "$40-$65+",
      duration: "",
    },
    {
      name: "Kids' Haircut",
      description: "Patient, friendly haircuts for kids.",
      price: "$25+",
      duration: "",
    },
    {
      name: "Shampoo & Blow Dry",
      description: "Shampoo, blow dry, smooth finish with Aveda products.",
      price: "$50+",
      duration: "",
    },
    {
      name: "Perm",
      description: "Perm service. Price can change by hair length and density.",
      price: "$80+",
      duration: "",
    },
    {
      name: "Color",
      description: "Color service. Price can change by hair length and density.",
      price: "$50+",
      duration: "",
    },
    {
      name: "Facial",
      description: "Facial service with Aveda products. For facial products we use Aveda.",
      price: "$75+",
      duration: "",
    },
    {
      name: "Facial + Foot Massage",
      description: "Facial service with foot massage. For facial products we use Aveda.",
      price: "$110",
      duration: "",
    },
    {
      name: "Manicure",
      description: "Manicure service with cleaning, shaping, massage, and polish.",
      price: "$30",
      duration: "",
    },
    {
      name: "Pedicure",
      description: "Pedicure service with cleaning, shaping, massage, and polish.",
      price: "$45",
      duration: "",
    },
    {
      name: "Waxing",
      description: "Waxing service. Price can change by area.",
      price: "$10+",
      duration: "",
    },
  ],
  hours: [
    { days: "Monday, Wednesday, Thursday, Friday", time: "9am-5pm" },
    { days: "Saturday", time: "9am-4pm" },
    { days: "Tuesday", time: "Off" },
    { days: "Sunday", time: "Closed" },
    {
      days: "Holidays",
      time: "Closed January 1, July 4, Thanksgiving Day, Christmas Day, and Easter Day",
    },
  ],
  location: "Mary's Hair Studio, 1508 Lavaca St, Austin, TX 78701",
  phone: "(512) 477-7068",
  email: "",
  bookingUrl: "https://calendar.app.google/Bu9K49zTCfC7PbB87",
  instagramUrl: "https://www.instagram.com/j.j.sola",
  faqs: [
    {
      question: "How do I book an appointment?",
      answer:
        "Book on Google Calendar on this website, or call Mary's Hair Studio at (512) 477-7068 and ask for EJ.",
    },
    {
      question: "Are walk-ins welcome?",
      answer:
        "Walk-ins are welcome when EJ is working, but an appointment is best. EJ's hours are Monday, Wednesday, Thursday, and Friday 9am-5pm, and Saturday 9am-4pm. Tuesday off. Sunday closed. Closed January 1, July 4, Thanksgiving Day, Christmas Day, and Easter Day.",
    },
    {
      question: "Where is EJ?",
      answer: "EJ works at Mary's Hair Studio, 1508 Lavaca St, Austin, TX 78701.",
    },
    {
      question: "Where do I park?",
      answer:
        "Client parking available by the garage exit on 16th St. Look for Mary's Hair Studio signs. Please call (512) 477-7068 for directions.",
    },
    {
      question: "What are EJ's hours?",
      answer:
        "Monday, Wednesday, Thursday, and Friday 9am-5pm. Saturday 9am-4pm. Tuesday off. Sunday closed. Closed January 1, July 4, Thanksgiving Day, Christmas Day, and Easter Day.",
    },
    {
      question: "Are prices exact?",
      answer:
        "Prices can change by hair length and density. Please call Mary's Hair Studio at (512) 477-7068 to confirm your price.",
    },
    {
      question: "What products do you use for facials?",
      answer: "For facial services, we use Aveda products.",
    },
  ],
};
