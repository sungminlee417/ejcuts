import { groq } from "next-sanity";

export const siteContentQuery = groq`*[_type == "siteContent"][0]{
  brandName,
  tagline,
  heroHeading,
  heroSubheading,
  aboutHeading,
  aboutBody,
  services[]{ name, description, price, duration },
  hours[]{ days, time },
  location,
  phone,
  email,
  bookingUrl,
  instagramUrl,
  faqs[]{ question, answer }
}`;
