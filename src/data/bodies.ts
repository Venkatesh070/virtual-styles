import bodyMaleSlim from "@/assets/body-male-slim.png";
import bodyMaleAverage from "@/assets/body-male-average.png";
import bodyFemaleSlim from "@/assets/body-female-slim.png";
import bodyFemaleCurvy from "@/assets/body-female-curvy.png";

export interface BodyType {
  id: string;
  label: string;
  image: string;
  description: string;
  gender: "male" | "female";
}

export const bodies: BodyType[] = [
  {
    id: "male-slim",
    label: "Male - Slim",
    image: bodyMaleSlim,
    description: "Slim male body type",
    gender: "male",
  },
  {
    id: "male-average",
    label: "Male - Athletic",
    image: bodyMaleAverage,
    description: "Athletic male body type",
    gender: "male",
  },
  {
    id: "female-slim",
    label: "Female - Slim",
    image: bodyFemaleSlim,
    description: "Slim female body type",
    gender: "female",
  },
  {
    id: "female-curvy",
    label: "Female - Curvy",
    image: bodyFemaleCurvy,
    description: "Curvy female body type",
    gender: "female",
  },
];
