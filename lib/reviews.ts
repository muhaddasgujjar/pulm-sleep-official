/**
 * Patient reviews, copied word for word from the practice's Google Business listing (as shown on the previous
 * pulmsleep.org). All five are 5-star. Do not edit the wording, and do not add reviews that are not on Google.
 * To update: copy new reviews from the listing below, verbatim.
 */
export const GOOGLE_PLACE_ID = "ChIJZQQxh2VXwYkRKpIL_x182wg";
export const GOOGLE_REVIEWS_URL = `https://search.google.com/local/reviews?placeid=${GOOGLE_PLACE_ID}`;
export const GOOGLE_WRITE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`;

export type Review = { name: string; rating: 1 | 2 | 3 | 4 | 5; text: string };

export const REVIEWS: Review[] = [
  {
    name: "William Weisman",
    rating: 5,
    text: "Very caring, smart Doctor! Pays careful attention to how you sound and to what symptoms you are describing..Just a great person!",
  },
  {
    name: "Wayne Ku",
    rating: 5,
    text: "Service in a timely manner. Answer all questions with detail explanation.",
  },
  {
    name: "Erin Umlauf",
    rating: 5,
    text: "I put complete trust in Dr. Hafeez for my care. She is empathetic, kind, warm, and professional. She is knowledgable about current research, medication options, and billing/financial accessibility. I sincerely appreciate her patience and attention during our appointments, where she carefully answers all of my questions. She's been incredibly helpful as I navigate a new diagnosis. Her team is also great to work with - they are friendly, efficient, and create an environment that is optimal for receiving care.",
  },
  {
    name: "Gulraiz Amer",
    rating: 5,
    text: "Best experience ever, Starting with making an appointment, Phone call was answered on first attempt(very rare with any other specialist) Dr Nasir is awesome with lot of experience, I highly recommend Pulmonary & sleep association of mercer Bucks.",
  },
  {
    name: "Gail Hadley",
    rating: 5,
    text: "Dr Faheez & the practice are the best move I have ever made! She is caring, very knowledgeable & goes beyond to get me the treatments & medication I need. The office is efficient and I always can reach someone when I call. Most times I am able to come in the next morn if im not feeling well. HIGHLY recommend!!!!!",
  },
];

export const REVIEW_AVERAGE = REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length;
