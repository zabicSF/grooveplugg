// src/data/provinces.js
export const provinceData = [
  {
    id: "gauteng",
    name: "Gauteng",
    image: "/images/provinces/gauteng.jpg",
    cities: [
      {
        id: "jhb",
        name: "Johannesburg",
        events: ["Soweto Amapiano Night", "Braamfontein Art & Groove"]
      },
      {
        id: "pta",
        name: "Pretoria (Mamelodi)",
        events: ["Mamelodi Deep House Session", "Gqom vs Amapiano Battle"]
      }
    ]
  },
  {
    id: "western-cape",
    name: "Western Cape",
    image: "/images/provinces/westerncape.jpg",
    cities: [
      {
        id: "cape-town",
        name: "Cape Town (Khayelitsha)",
        events: ["Rooftop Sunset Groove", "Khayelitsha Chesa Nyama Party"]
      },
      {
        id: "stellenbosch",
        name: "Stellenbosch",
        events: ["Student Night Madness", "Wine & House Beats"]
      }
    ]
  },
  {
    id: "kwazulu-natal",
    name: "KwaZulu-Natal",
    image: "/images/provinces/kzn.jpg",
    cities: [
      {
        id: "durban",
        name: "Durban (Umlazi)",
        events: ["Beachfront Party", "Umlazi Kasi Vibes"]
      },
      {
        id: "pmb",
        name: "Pietermaritzburg",
        events: ["Town Hall Gqom Night", "Afro Soul Live"]
      }
    ]
  }
];
