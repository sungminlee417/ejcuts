/**
 * EJ Cuts site content.
 *
 * Real content from EJ's poster (Dec 16, 2026). EJ is a licensed
 * cosmetologist and hair stylist, not a barber. He comes to the
 * customer's home. Once Sanity fields are filled in, Sanity values
 * override these; empty Sanity fields keep these values.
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
  tagline: "Licensed hair stylist — I come to your home",
  heroHeading: "EJ CUTS",
  heroSubheading:
    "I come to your home. No driving, no waiting at a shop. Kind, careful haircuts by EJ, a licensed stylist in Austin.",
  aboutHeading: "Meet EJ",
  aboutBody:
    "I am EJ, a licensed hair stylist in Austin. I really like cutting hair, and I have been doing it for years — men's cuts, fades, beard trims, women's cuts, and kids' haircuts too. I am kind and patient. I listen carefully to what you want, and I take my time to do it right. Your haircut should feel good and look good, and you should feel comfortable the whole time. That is why I come to your home: no driving, no waiting, just a careful haircut at your own pace.",
  services: [
    {
      name: "EJ Classic Cut",
      description: "A clean, classic haircut, done with care.",
      price: "$35",
      duration: "",
    },
    {
      name: "Zero Fade",
      description: "Skin fade, blended smooth. Takes more time, done right.",
      price: "$45",
      duration: "",
    },
    {
      name: "EJ Long Cut",
      description: "For longer men's hair. Scissor work, natural shape.",
      price: "$45",
      duration: "",
    },
    {
      name: "Senior Neighbor Cut (65+)",
      description: "A gentle, careful cut for senior neighbors.",
      price: "$30",
      duration: "",
    },
    {
      name: "Easy Buzz",
      description: "Simple one-length buzz cut, clean and fast.",
      price: "$30",
      duration: "",
    },
    {
      name: "Little Neighbor Cut (kids)",
      description: "Patient, friendly haircuts for kids.",
      price: "$30",
      duration: "",
    },
    {
      name: "Women's Style Cut",
      description: "A styled cut for women, shaped to you.",
      price: "$60",
      duration: "",
    },
    {
      name: "Beard Clean-Up",
      description: "Beard trim and clean lines.",
      price: "$20",
      duration: "",
    },
    {
      name: "Haircut + Beard Clean-Up Combo",
      description: "Haircut and beard clean-up together. Save $5.",
      price: "$50",
      duration: "",
    },
  ],
  hours: [
    { days: "By appointment", time: "Message me to book a time" },
  ],
  location: "I come to your home in Austin. No driving, no waiting at a shop.",
  phone: "(908) 331-2387",
  email: "",
  bookingUrl: "https://calendar.app.google/Bu9K49zTCfC7PbB87",
  instagramUrl: "https://www.instagram.com/j.j.sola",
  faqs: [
    {
      question: "How do I book an appointment?",
      answer:
        "Tap Book a haircut on this website and pick a time on Google Calendar. Or text (908) 331-2387 for questions.",
    },
    {
      question: "Where do you cut hair?",
      answer: "I come to your home. No driving, no waiting at a shop.",
    },
    {
      question: "Are there any discounts?",
      answer:
        "New clients get $5 off the first haircut. Bring a neighbor and you both get $5 off. Your 12th haircut is free with the stamp card.",
    },
  ],
};
