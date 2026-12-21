import marwa1 from "../assets/hotels/makkah-clock-tower-marwa-rotana/271752293.jpg.jpeg";
import marwa2 from "../assets/hotels/makkah-clock-tower-marwa-rotana/271861882.jpg.jpeg";
import marwa3 from "../assets/hotels/makkah-clock-tower-marwa-rotana/271893243.jpg.jpeg";
import marwa4 from "../assets/hotels/makkah-clock-tower-marwa-rotana/271931663.jpg.jpeg";
import marwa5 from "../assets/hotels/makkah-clock-tower-marwa-rotana/863445545.jpg.jpeg";

import makarim1 from "../assets/hotels/makkah-makarim-ajyad/MAKARIM AJYAD 1.jpg.jpeg";
import makarim2 from "../assets/hotels/makkah-makarim-ajyad/RECEPTION.jpg.jpeg";
import makarim3 from "../assets/hotels/makkah-makarim-ajyad/331353685.jpg.jpeg";
import makarim4 from "../assets/hotels/makkah-makarim-ajyad/331354403.jpg.jpeg";
import makarim5 from "../assets/hotels/makkah-makarim-ajyad/904187730.jpg.jpeg";
import makarim6 from "../assets/hotels/makkah-makarim-ajyad/904188170.jpg.jpeg";

import dallah1 from "../assets/hotels/madinah-dallah-taiba/DALLAAH TAIBA.webp";
import dallah2 from "../assets/hotels/madinah-dallah-taiba/118309669.jpg.jpeg";
import dallah3 from "../assets/hotels/madinah-dallah-taiba/118309729.jpg.jpeg";
import dallah4 from "../assets/hotels/madinah-dallah-taiba/318194380.jpg.jpeg";
import dallah5 from "../assets/hotels/madinah-dallah-taiba/800bbdbd3df5912c21eb1edbc7c93949.webp";
import dallah6 from "../assets/hotels/madinah-dallah-taiba/9930f5200522509544da755cec0e8677.webp";
import dallah7 from "../assets/hotels/madinah-dallah-taiba/9d64da39efc084c89820fd2c33adf0a3.webp";
import dallah8 from "../assets/hotels/madinah-dallah-taiba/bf324a37b4f72963426bcb5c2fa5db39.webp";

import newMadina1 from "../assets/hotels/madinah-new-madina/13301603.jpg.jpeg";
import newMadina2 from "../assets/hotels/madinah-new-madina/275711940.jpg.jpeg";
import newMadina3 from "../assets/hotels/madinah-new-madina/439222713.jpg.jpeg";
import newMadina4 from "../assets/hotels/madinah-new-madina/46745487.jpg.jpeg";
import newMadina5 from "../assets/hotels/madinah-new-madina/4918086.jpg.jpeg";
import newMadina6 from "../assets/hotels/madinah-new-madina/4918504.jpg.jpeg";

import aziziya1 from "../assets/hotels/makkah-aziziya-nice-furnished-building/aziziya-1.jpg";
import aziziya2 from "../assets/hotels/makkah-aziziya-nice-furnished-building/aziziya-2.jpg";
import aziziya3 from "../assets/hotels/makkah-aziziya-nice-furnished-building/aziziya-3.jpg";
import aziziya4 from "../assets/hotels/makkah-aziziya-nice-furnished-building/aziziya-4.jpg";
import aziziya5 from "../assets/hotels/makkah-aziziya-nice-furnished-building/aziziya-5.jpg";
import aziziya6 from "../assets/hotels/makkah-aziziya-nice-furnished-building/aziziya-6.jpg";
import aziziya7 from "../assets/hotels/makkah-aziziya-nice-furnished-building/aziziya-7.jpg";

export type HotelCity = "makkah" | "madinah";

export type HajjHotel = {
  id: string;
  name: string;
  city: HotelCity;
  images: string[];
};

export const HAJJ_2027_HOTELS: HajjHotel[] = [
  {
    id: "makkah-clock-tower-marwa-rotana",
    name: "Makkah Hotel Clock Tower Marwa Rotana",
    city: "makkah",
    images: [marwa1, marwa2, marwa3, marwa4, marwa5],
  },
  {
    id: "makkah-makarim-ajyad",
    name: "Makkah Hotel Makarim Ajyad Makkah",
    city: "makkah",
    images: [makarim1, makarim2, makarim3, makarim4, makarim5, makarim6],
  },
  {
    id: "makkah-aziziya-nice-furnished-building",
    name: "Aziziya Nice Furnished Building",
    city: "makkah",
    images: [aziziya2, aziziya1, aziziya3, aziziya4, aziziya5, aziziya6, aziziya7],
  },
  {
    id: "madinah-dallah-taiba",
    name: "Madina Hotel Dallah Taiba",
    city: "madinah",
    images: [dallah1, dallah2, dallah3, dallah4, dallah5, dallah6, dallah7, dallah8],
  },
  {
    id: "madinah-new-madina",
    name: "Madina Hotel New Madina",
    city: "madinah",
    images: [newMadina1, newMadina2, newMadina3, newMadina4, newMadina5, newMadina6],
  },
];
