/**
 * EJ Cuts site content.
 *
 * PLACEHOLDER CONTENT: EJ's real services, prices, hours, location, phone,
 * booking link, and photos are not confirmed yet. Everything marked
 * "to be added / confirm" below must be replaced before launch.
 * Once Sanity is connected, the same fields are editable in Sanity Studio
 * at /studio (see src/sanity/schemaTypes). This file is the fallback used
 * when Sanity is not configured or returns no document.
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
  tagline: "Barber services by EJ",
  heroHeading: "Clean cuts, done with care.",
  heroSubheading:
    "Welcome to EJ Cuts. [Placeholder intro: add a short line about EJ, her experience, and who she serves.]",
  aboutHeading: "Meet EJ",
  aboutBody:
    "[Placeholder bio: add EJ's story here. How long she has been cutting hair, what she specializes in, and what clients can expect in her chair. Add a photo of EJ in Sanity Studio.]",
  services: [
    {
      name: "[Service 1, to be confirmed]",
      description: "[Placeholder description. Confirm the service name and details with EJ.]",
      price: "Price to be added",
      duration: "Duration to be added",
    },
    {
      name: "[Service 2, to be confirmed]",
      description: "[Placeholder description. Confirm the service name and details with EJ.]",
      price: "Price to be added",
      duration: "Duration to be added",
    },
    {
      name: "[Service 3, to be confirmed]",
      description: "[Placeholder description. Confirm the service name and details with EJ.]",
      price: "Price to be added",
      duration: "Duration to be added",
    },
  ],
  hours: [
    { days: "Monday to Friday", time: "Hours to be added" },
    { days: "Saturday", time: "Hours to be added" },
    { days: "Sunday", time: "Hours to be added" },
  ],
  location: "[Shop name and address to be added]",
  phone: "[Phone number to be added]",
  email: "[Email to be added]",
  bookingUrl: "",
  instagramUrl: "",
  faqs: [
    {
      question: "How do I book an appointment?",
      answer: "[Placeholder: add booking instructions once the booking link or phone number is confirmed.]",
    },
    {
      question: "Do you take walk-ins?",
      answer: "[Placeholder: confirm walk-in policy with EJ.]",
    },
    {
      question: "What payment methods do you accept?",
      answer: "[Placeholder: confirm payment methods with EJ.]",
    },
  ],
};
