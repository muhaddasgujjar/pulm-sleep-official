export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pulmsleep.org";

export const PRACTICE = {
  name: "Pulmonary & Sleep Associates of Mercer Bucks",
  short: "PulmSleep",
  phone: "609-710-5526",
  phoneHref: "tel:+16097105526",
  fax: "609-503-4194",
  email: "info@pulmsleep.org",
  billingPhone: "844-705-3309",
  billingHref: "tel:+18447053309",
  payUrl: "https://pay.balancecollect.com/m/pandsa",
  hours: "Monday to Friday, 9:00 AM to 4:00 PM",
  offices: [
    {
      id: "hamilton",
      name: "Hamilton, NJ",
      street: "2113 Klockner Rd",
      city: "Hamilton",
      region: "NJ",
      postal: "08690",
      maps: "https://www.google.com/maps/search/?api=1&query=2113%20Klockner%20Rd%2C%20Hamilton%2C%20NJ%2008690",
    },
    {
      id: "yardley",
      name: "Yardley, PA",
      street: "301 Oxford Valley Rd, Suite 104B",
      city: "Yardley",
      region: "PA",
      postal: "19067",
      maps: "https://www.google.com/maps/search/?api=1&query=301%20Oxford%20Valley%20Rd%2C%20Suite%20104B%2C%20Yardley%2C%20PA%2019067",
    },
  ],
} as const;

/** Official social profiles (tracking parameters removed from the shared links). */
export const SOCIAL = {
  facebook: "https://www.facebook.com/share/1Heb2S5m79/",
  instagram: "https://www.instagram.com/pulmsleep/",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/doctors", label: "Our Doctors" },
  { href: "/approach", label: "Our Approach" },
  { href: "/locations", label: "Locations" },
] as const;
