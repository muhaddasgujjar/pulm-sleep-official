import lungs from "@/public/assets/lungs.png";
import logo from "@/public/assets/logo.png";
import docHafeez from "@/public/assets/doc_hafeez.jpg";
import docMalik from "@/public/assets/doc_malik.jpg";
import drFareeha from "@/public/assets/dr_fareeha.jpg";
import drNasir from "@/public/assets/dr_nasir.jpg";
import drFareehaThumb from "@/public/assets/dr_fareeha_thumb.jpg";
import drNasirThumb from "@/public/assets/dr_nasir_thumb.jpg";
import drFareehaCard from "@/public/assets/dr_fareeha_card.jpg";
import drNasirCard from "@/public/assets/dr_nasir_card.jpg";
import officeHamilton from "@/public/assets/office_hamilton.jpg";
import officeYardley from "@/public/assets/office_yardley.jpg";
import xrayLungs from "@/public/assets/xray_lungs.jpg";

export const img = { lungs, logo, docHafeez, docMalik, officeHamilton, officeYardley, xrayLungs };

/**
 * Doctor photo assignment. The design assumed the woman is Dr. Hafeez and the man is Dr. Malik.
 * If that is wrong, swap the two values here and every page follows.
 */
export const doctorPhoto = {
  hafeez: docHafeez,
  malik: docMalik,
};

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
