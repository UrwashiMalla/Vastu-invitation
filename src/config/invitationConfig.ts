/**
 * Central Configuration for Shalini Niwas Invitation
 */

export interface InvitationConfig {
  houseName: string;
  tagline: string;
  subTagline: string;
  eventHeading: string;
  eventTitle: string;
  introDevanagari: string;
  invitedByLine: string;
  invitationMessage: {
    paragraph1: string;
  };
  eventDetails: {
    event: string;
    date: string;
    shortDate: string;
    targetDateIso: string;
    time: string;
    venue: string;
  };
  venueSection: {
    heading: string;
    address: string;
    houseLine: string;
    colonyLine: string;
    cityState: string;
    googleMapsUrl: string;
    googleMapsDirectionsUrl: string;
    googleMapsEmbedUrl: string;
  };
  noGiftsSection: {
    title: string;
    message: string;
  };
  closingSection: {
    heading: string;
    message: string;
    familySignoff: string;
  };
  hosts: {
    name: string;
    relation: string;
  }[];
}

const FULL_ADDRESS =
  "House no. 13 A, Shalini Niwas, Gurukrupa Vihar, Pushapak Colony, Amravati";
const EXACT_MAP_PLACE_URL =
  "https://www.google.com/maps/place/WPCP%2BW9+Gurukrupa+colony,+E14-3856,+near+gadgadeshwar+temple,+Sai+Nagar,+Amravati,+Maharashtra+444605/@20.922263,77.7334157,17z/data=!3m1!4b1!4m6!3m5!1s0x3bd6bb4fd01f3177:0x957cac78fde93ed6!8m2!3d20.922258!4d77.7359906!16s%2Fg%2F11n99btlvl?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D";
const EXACT_MAP_DIRECTIONS_URL =
  "https://www.google.com/maps/dir//WPCP%2BW9+Gurukrupa+colony,+E14-3856,+near+gadgadeshwar+temple,+Sai+Nagar,+Amravati,+Maharashtra+444605/@20.922263,77.7334157,17z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bd6bb4fd01f3177:0x957cac78fde93ed6!2m2!1d77.7359906!2d20.922258";
const EXACT_MAP_PLACE_QUERY = encodeURIComponent(
  "WPCP+W9 Gurukrupa colony, E14-3856, near gadgadeshwar temple, Sai Nagar, Amravati, Maharashtra 444605"
);
const EXACT_MAP_COORDS = "20.922258,77.7359906";

export const invitationConfig: InvitationConfig = {
  houseName: "Shalini Niwas",
  tagline: "A New Beginning, A Lifetime of Memories",
  subTagline: "A place built with dreams, filled with love.",
  introDevanagari: "॥ श्री गणेशाय नमः ॥",
  invitedByLine: "Vishal Babulal Malla & Manisha Vishal Malla",

  eventHeading: "You Are Invited!",
  eventTitle: "Vastu Shanti Puja & Griha Pravesh",

  invitationMessage: {
    paragraph1:
      "With the blessings of the Almighty and our elders, we warmly invite you and your family to celebrate the auspicious beginning of our new home.",
  },

  eventDetails: {
    event: "Vastu Shanti Puja & Griha Pravesh",
    date: "19 January 2027",
    shortDate: "19 Jan 2027",
    targetDateIso: "2027-01-19T12:00:00+05:30",
    time: "12:00 PM – 4:00 PM",
    venue: FULL_ADDRESS,
  },

  venueSection: {
    heading: "Location",
    address: FULL_ADDRESS,
    houseLine: "House no. 13 A, Shalini Niwas",
    colonyLine: "Gurukrupa Vihar, Pushapak Colony, Amravati",
    cityState: "Tap below to open exact location on Google Maps",
    googleMapsUrl: EXACT_MAP_PLACE_URL,
    googleMapsDirectionsUrl: EXACT_MAP_DIRECTIONS_URL,
    googleMapsEmbedUrl: `https://maps.google.com/maps?q=${EXACT_MAP_PLACE_QUERY}&ll=${EXACT_MAP_COORDS}&t=&z=17&ie=UTF8&iwloc=&output=embed`,
  },

  noGiftsSection: {
    title: "Your Presence Is Our Gift",
    message:
      "We don't want any presents. Your presence, love, and warm blessings are all we ask for.",
  },

  closingSection: {
    heading: "With Love & Blessings",
    message: "We look forward to celebrating this blessed occasion with you and your family!",
    familySignoff: "Vishal Babulal Malla & Manisha Vishal Malla",
  },

  hosts: [
    { name: "Vishal Babulal Malla", relation: "Host" },
    { name: "Manisha Vishal Malla", relation: "Host" },
  ],
};
