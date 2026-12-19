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
    lede: "A named host for the day you book. Foshan, Shenzhen, and Macau are the days that leave from here. The rest of China is not on the list.",
    photo: photos.hero,
    position: "center 62%",
  },
  {
    id: "foshan",
    label: "Foshan",
    h1: "Foshan, with a host beside you.",
    lede: "Lion dance, the kiln, and lunch in that district. One morning. Not a loop around Guangdong.",
    photo: photos.foshan,
    position: "center",
  },
  {
    id: "shenzhen",
    label: "Shenzhen",
    h1: "Shenzhen, timed to the train.",
    lede: "A day from Guangzhou, or a night in Futian. Hong Kong is outside the service.",
    photo: photos.skyline,
    position: "center",
  },
  {
    id: "macau",
    label: "Macau",
    h1: "Macau, and no further.",
    lede: "The historic center, on the Macau side of the border. The day does not run on into Zhuhai.",
    photo: photos.macau,
    position: "center",
  },
  {
    id: "culture",
    label: "Culture",
    h1: "The breadth of Chinese culture.",
    lede: "An ancestral hall, a kiln, lion dance, and the tea in front of you. The country is larger than the day. The day is what we host.",
    photo: photos.chen,
    position: "center",
  },
];
