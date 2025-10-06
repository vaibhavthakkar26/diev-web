import {
  Battery,
  Zap,
  Shield,
  Gauge,
  Lock,
  MapPin,
  Ruler,
  Disc3,
  User,
} from "lucide-react";

export interface Vehicle {
  slug: string;
  heroTitle: string;
  heroBgImage: string;
  heroMainImage: string;
  specificationImages: string[];
  price: number;
  colorOptions: VehicleColorOption[];
  scooterImagesByColor: Record<string, string>;
  features: {
    icon: string;
    title: string;
    description: string;
  }[];
}

export interface VehicleFeature {
  icon: string; // Icon component from Lucide
  title: string;
  description: string;
}

export interface VehicleColorOption {
  name: string;
  hex: string;
}

export interface Vehicle {
  slug: string;
  heroTitle: string;
  heroBgImage: string;
  heroMainImage: string;
  specificationImages: string[];
  price: number;
  colorOptions: VehicleColorOption[];
  scooterImagesByColor: Record<string, string>;
  features: VehicleFeature[];
}

export const vehicles: Vehicle[] = [
  {
    slug: "appro",
    heroTitle: "Appro",
    heroBgImage: "/vehicle-detail/heroBg.png",
    heroMainImage: "/vehicle-detail/appro/appro-blue/left.png",
    specificationImages: [
      "/vehicle-detail/appro/appro-wheel.png",
      "/vehicle-detail/appro/appro-scooter.png",
      "/vehicle-detail/appro/appro-motor.png",
    ],
    price: 69999,
    colorOptions: [
      { name: "Navy Blue", hex: "#273a50" },
      { name: "Pearl White", hex: "#ffffff" },
      { name: "Midnight Black", hex: "#1a1a1a" },
    ],
    scooterImagesByColor: {
      "Navy Blue": "/vehicle-detail/appro/appro-blue/left.png",
      "Pearl White": "/vehicle-detail/appro/appro-white/left.png",
      "Midnight Black": "/vehicle-detail/appro/appro-black/left.png",
    },
    features: [
      { icon: "MapPin", title: "Motor", description: "BLDC Hub (Waterproof)" },
      {
        icon: "Gauge",
        title: "Speedometer",
        description: "Digital Odometer / Digital LED",
      },
      { icon: "Battery", title: "Battery", description: "LFP" },
      {
        icon: "Disc3",
        title: "Brake Type",
        description: "Front Disc / Rear Disc",
      },
      {
        icon: "Zap",
        title: "Tyre Size",
        description: "90/90-12 (Tubeless)",
      },
      { icon: "User", title: "Loading Capacity", description: "108 Kgs" },
      { icon: "Shield", title: "Suspension", description: "Hydraulic" },
      { icon: "Lock", title: "Central Lock", description: "Yes" },
    ],
  },

  {
    slug: "cado",
    heroTitle: "Cado",
    heroBgImage: "/vehicle-detail/heroBg.png",
    heroMainImage: "/vehicle-detail/cado/cado-black/left.png",
    specificationImages: [
      "/vehicle-detail/appro/appro-wheel.png",
      "/vehicle-detail/appro/appro-scooter.png",
      "/vehicle-detail/appro/appro-motor.png",
    ],
    price: 79999,
    colorOptions: [
      { name: "Navy Blue", hex: "#273a50" },
      { name: "Midnight Black", hex: "#1a1a1a" },
      { name: "Gray", hex: "#888888" },
      { name: "Silver", hex: "#C0C0C0" },
    ],
    scooterImagesByColor: {
      "Navy Blue": "/vehicle-detail/cado/cado-blue/left.png",
      "Midnight Black": "/vehicle-detail/cado/cado-black/left.png",
      Gray: "/vehicle-detail/cado/cado-grey/left.png",
      Silver: "/vehicle-detail/cado/cado-silver/left.png",
    },
    features: [
      { icon: "MapPin", title: "Motor", description: "BLDC Hub (Waterproof)" },
      {
        icon: "Gauge",
        title: "Speedometer",
        description: "Digital Odometer / Digital LED",
      },
      { icon: "Battery", title: "Battery", description: "LFP" },
      {
        icon: "Disc3",
        title: "Brake Type",
        description: "Front Disc / Rear Disc",
      },
      {
        icon: "Zap",
        title: "Tyre Size",
        description: "90/90-12 (Tubeless)",
      },
      { icon: "User", title: "Loading Capacity", description: "108 Kgs" },
      { icon: "Shield", title: "Suspension", description: "Hydraulic" },
      { icon: "Lock", title: "Central Lock", description: "Yes" },
    ],
  },

  {
    slug: "grace",
    heroTitle: "Grace",
    heroBgImage: "/vehicle-detail/heroBg.png",
    heroMainImage: "/vehicle-detail/grace/grace-grey/front-left.png",
    specificationImages: [
      "/vehicle-detail/appro/appro-wheel.png",
      "/vehicle-detail/appro/appro-scooter.png",
      "/vehicle-detail/appro/appro-motor.png",
    ],
    price: 79999,
    colorOptions: [
      { name: "Gray", hex: "#888888" },
      { name: "Red", hex: "#D32F2F" },
    ],

    scooterImagesByColor: {
      Gray: "/vehicle-detail/grace/grace-grey/front-left.png",
      Red: "/vehicle-detail/grace/grace-red/front-left.png",
    },
    features: [
      { icon: "MapPin", title: "Motor", description: "BLDC Hub (Waterproof)" },
      {
        icon: "Gauge",
        title: "Speedometer",
        description: "Digital Odometer / Digital LED",
      },
      { icon: "Battery", title: "Battery", description: "LFP" },
      {
        icon: "Disc3",
        title: "Brake Type",
        description: "Front Disc / Rear Disc",
      },
      {
        icon: "Zap",
        title: "Tyre Size",
        description: "90/90-12 (Tubeless)",
      },
      { icon: "User", title: "Loading Capacity", description: "108 Kgs" },
      { icon: "Shield", title: "Suspension", description: "Hydraulic" },
      { icon: "Lock", title: "Central Lock", description: "Yes" },
      { icon: "Zap", title: "Charge", description: "3 Hours" },
      {
        icon: "Ruler",
        title: "Dimensions",
        description: "1800*700*1150 mm",
      },
    ],
  },

  {
    slug: "max",
    heroTitle: "Appro Copy",
    heroBgImage: "/vehicle-detail/heroBg.png",
    heroMainImage: "/vehicle-detail/appro/appro-blue/left.png",
    specificationImages: [
      "/vehicle-detail/appro/appro-wheel.png",
      "/vehicle-detail/appro/appro-scooter.png",
      "/vehicle-detail/appro/appro-motor.png",
    ],
    price: 69999,
    colorOptions: [
      { name: "Navy Blue", hex: "#273a50" },
      { name: "Pearl White", hex: "#ffffff" },
      { name: "Midnight Black", hex: "#1a1a1a" },
    ],
    scooterImagesByColor: {
      "Navy Blue": "/vehicle-detail/appro/appro-blue/left.png",
      "Pearl White": "/vehicle-detail/appro/appro-white/left.png",
      "Midnight Black": "/vehicle-detail/appro/appro-black/left.png",
    },
    features: [
      { icon: "MapPin", title: "Motor", description: "BLDC Hub (Waterproof)" },
      {
        icon: "Gauge",
        title: "Speedometer",
        description: "Digital Odometer / Digital LED",
      },
      { icon: "Battery", title: "Battery", description: "LFP" },
      {
        icon: "Disc3",
        title: "Brake Type",
        description: "Front Disc / Rear Disc",
      },
      {
        icon: "Zap",
        title: "Tyre Size",
        description: "90/90-12 (Tubeless)",
      },
      { icon: "User", title: "Loading Capacity", description: "108 Kgs" },
      { icon: "Shield", title: "Suspension", description: "Hydraulic" },
      { icon: "Lock", title: "Central Lock", description: "Yes" },
      { icon: "Zap", title: "Charge", description: "3 Hours" },
      {
        icon: "Ruler",
        title: "Dimensions",
        description: "1800*700*1150 mm",
      },
    ],
  },

  {
    slug: "skyhawk",
    heroTitle: "Appro Copy",
    heroBgImage: "/vehicle-detail/heroBg.png",
    heroMainImage: "/vehicle-detail/appro/appro-blue/left.png",
    specificationImages: [
      "/vehicle-detail/appro/appro-wheel.png",
      "/vehicle-detail/appro/appro-scooter.png",
      "/vehicle-detail/appro/appro-motor.png",
    ],
    price: 69999,
    colorOptions: [
      { name: "Navy Blue", hex: "#273a50" },
      { name: "Pearl White", hex: "#ffffff" },
      { name: "Midnight Black", hex: "#1a1a1a" },
    ],
    scooterImagesByColor: {
      "Navy Blue": "/vehicle-detail/appro/appro-blue/left.png",
      "Pearl White": "/vehicle-detail/appro/appro-white/left.png",
      "Midnight Black": "/vehicle-detail/appro/appro-black/left.png",
    },
    features: [
      { icon: "MapPin", title: "Motor", description: "BLDC Hub (Waterproof)" },
      {
        icon: "Gauge",
        title: "Speedometer",
        description: "Digital Odometer / Digital LED",
      },
      { icon: "Battery", title: "Battery", description: "LFP" },
      {
        icon: "Disc3",
        title: "Brake Type",
        description: "Front Disc / Rear Disc",
      },
      {
        icon: "Zap",
        title: "Tyre Size",
        description: "90/90-12 (Tubeless)",
      },
      { icon: "User", title: "Loading Capacity", description: "108 Kgs" },
      { icon: "Shield", title: "Suspension", description: "Hydraulic" },
      { icon: "Lock", title: "Central Lock", description: "Yes" },
      { icon: "Zap", title: "Charge", description: "3 Hours" },
      {
        icon: "Ruler",
        title: "Dimensions",
        description: "1800*700*1150 mm",
      },
    ],
  },
];
