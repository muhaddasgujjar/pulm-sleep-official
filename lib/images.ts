import lungs from "@/public/assets/lungs.png";
import logo from "@/public/assets/logo.png";
import drFareeha from "@/public/assets/dr_fareeha.jpg";
import drNasir from "@/public/assets/dr_nasir.jpg";
import drFareehaThumb from "@/public/assets/dr_fareeha_thumb.jpg";
import drNasirThumb from "@/public/assets/dr_nasir_thumb.jpg";
import drFareehaCard from "@/public/assets/dr_fareeha_card.jpg";
import drNasirCard from "@/public/assets/dr_nasir_card.jpg";
import officeHamilton from "@/public/assets/office_hamilton.jpg";
import officeYardley from "@/public/assets/office_yardley.jpg";
import xrayLungs from "@/public/assets/xray_lungs.jpg";

export const img = { lungs, logo, officeHamilton, officeYardley, xrayLungs };

/*
 * Doctor photos. All three sets come from the two office-entrance portraits
 * (dr_fareeha.jpg, dr_nasir.jpg); the thumb and card files are crops of them.
 */

/** Full portraits at the office entrance, used on the Our doctors page. */
export const doctorPortrait = {
  hafeez: drFareeha,
  malik: drNasir,
};

/** Head-and-shoulders crops of the portraits above, for small thumbnails (homepage appointment cards). */
export const doctorThumb = {
  hafeez: drFareehaThumb,
  malik: drNasirThumb,
};

/** Wider head-to-chest crops, for the Therapy page doctor cards (130x150 on laptop, full width on phones). */
export const doctorCard = {
  hafeez: drFareehaCard,
  malik: drNasirCard,
};
