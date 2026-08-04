export interface Testimonial {
  name: string;
  county: string;
  rating: number;
  text: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Brian K.",
    county: "Nairobi",
    rating: 5,
    text: "Ordered whey on a Tuesday, delivered to Westlands the next day. Product was genuine and sealed.",
  },
  {
    name: "Faith W.",
    county: "Kisumu",
    rating: 5,
    text: "Their WhatsApp support helped me pick the right creatine dose for my training block. Solid service.",
  },
  {
    name: "Dennis M.",
    county: "Eldoret",
    rating: 4,
    text: "Prices are fair and the pre-workout actually matches what's on the label. Will reorder.",
  },
];
