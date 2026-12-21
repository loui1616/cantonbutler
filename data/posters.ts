import { photos, type Photo } from "@/data/photos";

export type Poster = {
  id: string;
  label: string;
  h1: string;
  lede: string;
  photo: Photo;
  position: string;
};

export const posters: Poster[] = [
  {
    id: "guangzhou",
    label: "Guangzhou",
    h1: "A private butler in Guangzhou.",
    lede: "A named host for the day you book. The host translates, places the reservations, and stays with the route in Guangzhou, Foshan, Shenzhen, and Macau.",
    photo: photos.hero,
    position: "center 62%",
  },
  {
    id: "foshan",
    label: "Foshan",
    h1: "Foshan, with a host beside you.",
    lede: "Lion dance, the Nanfeng kiln, a pottery studio, and lunch. A short ride from Guangzhou.",
    photo: photos.foshan,
    position: "center",
  },
  {
    id: "shenzhen",
    label: "Shenzhen",
    h1: "Shenzhen, timed to the train.",
    lede: "A day from Guangzhou by high-speed train, or a night in Futian. The host plans the train and the hours on the ground.",
    photo: photos.skyline,
    position: "center",
  },
  {
    id: "macau",
    label: "Macau",
    h1: "Macau, with the border in the plan.",
    lede: "The historic center, the Portuguese streets, and a long lunch. The host writes the crossing into the day.",
    photo: photos.macau,
    position: "center",
  },
  {
    id: "culture",
    label: "Culture",
    h1: "Cantonese culture, up close.",
    lede: "An ancestral hall, a kiln, lion dance, and the tea in front of you. The day is what we host.",
    photo: photos.chen,
    position: "center",
  },
];
