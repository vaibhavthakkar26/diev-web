export type AccessoryStatus = "Most Selling" | "In Stock" | "Coming Soon" | "Out of Stock";

export interface AccessoryFeature {
  point: string;
}

export interface RelatedAccessory {
  id: number;
  name: string;
  image: string;
  hoverImage: string;
  price: string;
  slug: string;
}

export interface AccessoryDetail {
  id: number;
  slug: string;
  name: string;
  price: string;
  status: AccessoryStatus;
  productImages: string[];
  features: AccessoryFeature[];
  relatedProducts: RelatedAccessory[];
}

export const accessoryDetails: AccessoryDetail[] = [
  {
    id: 1,
    slug: "footrest",
    name: "Foot Rest",
    price: "4999",
    status: "Most Selling",
    productImages: ["/Images/foot-rest.jpg"],
    features: [
      { point: "Durable and sturdy construction for long-term use" },
      { point: "Ergonomic design for enhanced passenger comfort" },
      { point: "Corrosion-resistant finish" },
      { point: "Easy to install on all compatible scooters" },
    ],
    relatedProducts: [
      {
        id: 2,
        name: "Seat Cover",
        image: "/Images/scooter-seat.png",
        hoverImage: "/Images/front-visor.jpg",
        price: "1499",
        slug: "seat-cover",
      },
      {
        id: 4,
        name: "Bodyguard",
        image: "/Images/bodyguard.png",
        hoverImage: "/Images/foot-rest.jpg",
        price: "12999",
        slug: "bodyguard",
      },
      {
        id: 6,
        name: "Front Visor",
        image: "/Images/front-visor.jpg",
        hoverImage: "/Images/scooter-seat.png",
        price: "799",
        slug: "front-visor",
      },
    ],
  },
  {
    id: 2,
    slug: "seat-cover",
    name: "Seat Cover",
    price: "1499",
    status: "In Stock",
    productImages: ["/Images/scooter-seat.png"],
    features: [
      { point: "Premium stitching for added durability" },
      { point: "Water-resistant and easy to clean" },
      { point: "Perfect fit for most scooter seats" },
      { point: "Enhances overall look and comfort" },
    ],
    relatedProducts: [
      {
        id: 1,
        name: "FootRest",
        image: "/Images/foot-rest.jpg",
        hoverImage: "/Images/bodyguard.png",
        price: "4999",
        slug: "footrest",
      },
      {
        id: 4,
        name: "Bodyguard",
        image: "/Images/bodyguard.png",
        hoverImage: "/Images/front-visor.jpg",
        price: "12999",
        slug: "bodyguard",
      },
      {
        id: 6,
        name: "Front Visor",
        image: "/Images/front-visor.jpg",
        hoverImage: "/Images/foot-rest.jpg",
        price: "799",
        slug: "front-visor",
      },
    ],
  },
  {
    id: 4,
    slug: "bodyguard",
    name: "Bodyguard",
    price: "12999",
    status: "Out of Stock",
    productImages: ["/Images/bodyguard.png"],
    features: [
      { point: "Protects scooter body from scratches and damage" },
      { point: "Solid metal frame for robust protection" },
      { point: "Sleek design with powder-coated finish" },
      { point: "Essential for city riding and parking safety" },
    ],
    relatedProducts: [
      {
        id: 1,
        name: "Foot Rest",
        image: "/Images/foot-rest.jpg",
        hoverImage: "/Images/front-visor.jpg",
        price: "4999",
        slug: "footrest",
      },
      {
        id: 2,
        name: "Seat Cover",
        image: "/Images/scooter-seat.png",
        hoverImage: "/Images/foot-rest.jpg",
        price: "1499",
        slug: "seat-cover",
      },
      {
        id: 6,
        name: "Front Visor",
        image: "/Images/front-visor.jpg",
        hoverImage: "/Images/scooter-seat.png",
        price: "799",
        slug: "front-visor",
      },
    ],
  },
  {
    id: 6,
    slug: "front-visor",
    name: "Front Visor",
    price: "799",
    status: "In Stock",
    productImages: ["/Images/front-visor.jpg"],
    features: [
      { point: "Aerodynamic design to reduce wind resistance" },
      { point: "Scratch-resistant transparent visor" },
      { point: "Easy to install and remove" },
      { point: "Perfect fit for DIEV scooters" },
    ],
    relatedProducts: [
      {
        id: 1,
        name: "Foot Rest",
        image: "/Images/foot-rest.jpg",
        hoverImage: "/Images/bodyguard.png",
        price: "4999",
        slug: "footrest",
      },
      {
        id: 2,
        name: "Seat Cover",
        image: "/Images/scooter-seat.png",
        hoverImage: "/Images/front-visor.jpg",
        price: "1499",
        slug: "seat-cover",
      },
      {
        id: 4,
        name: "Bodyguard",
        image: "/Images/bodyguard.png",
        hoverImage: "/Images/foot-rest.jpg",
        price: "12999",
        slug: "bodyguard",
      },
    ],
  },
];
