import shirtWhite from "@/assets/shirt-white.png";
import shirtNavy from "@/assets/shirt-navy.png";
import pantsJeans from "@/assets/pants-jeans.png";
import pantsBlack from "@/assets/pants-black.png";
import jacketLeather from "@/assets/jacket-leather.png";
import jacketHoodie from "@/assets/jacket-hoodie.png";

export interface ApparelItem {
  id: string;
  label: string;
  category: "top" | "bottom" | "outerwear";
  image: string;
  price: string;
  description: string;
}

export const apparels: ApparelItem[] = [
  {
    id: "shirt-white",
    label: "White Dress Shirt",
    category: "top",
    image: shirtWhite,
    price: "$49.99",
    description: "an elegant white dress shirt with crisp collar and button front",
  },
  {
    id: "shirt-navy",
    label: "Navy T-Shirt",
    category: "top",
    image: shirtNavy,
    price: "$29.99",
    description: "a casual navy blue crew neck t-shirt",
  },
  {
    id: "pants-jeans",
    label: "Classic Jeans",
    category: "bottom",
    image: pantsJeans,
    price: "$79.99",
    description: "classic blue denim jeans with a regular fit",
  },
  {
    id: "pants-black",
    label: "Black Trousers",
    category: "bottom",
    image: pantsBlack,
    price: "$69.99",
    description: "formal black dress trousers with a tailored fit",
  },
  {
    id: "jacket-leather",
    label: "Leather Jacket",
    category: "outerwear",
    image: jacketLeather,
    price: "$199.99",
    description: "a stylish black leather jacket with zipper and collar",
  },
  {
    id: "jacket-hoodie",
    label: "Gray Hoodie",
    category: "outerwear",
    image: jacketHoodie,
    price: "$59.99",
    description: "a comfortable gray pullover hoodie with front pocket",
  },
];
