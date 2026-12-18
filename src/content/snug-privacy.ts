/** Copy for the privacy policy of Snug Block Puzzle, Didi Build's Android game. */
export type LegalSection = {
  heading: string;
  paragraphs: readonly string[];
};

export type LegalDocument = {
  meta: { title: string; description: string };
  title: string;
  lastUpdated: string;
  intro: string;
  sections: readonly LegalSection[];
};

export const snugPrivacyContent: LegalDocument = {
  meta: {
    title: "Snug Block Puzzle privacy policy",
    description:
      "What Snug Block Puzzle and the Google services inside it do with your information.",
  },
  title: "Snug Block Puzzle privacy policy",
  lastUpdated: "Last updated: December 18, 2026",
  intro:
    "Snug Block Puzzle (Snug) is a puzzle game for Android made by Didi Build. This policy explains what information the game and the Google services inside it use.",
  sections: [
    {
      heading: "What stays on your phone",
      paragraphs: [
        "Your best score, buttons, settings, the round in progress and whether you hold the Free rewards pass are saved on your phone. We don't run servers and never receive this information.",
      ],
    },
    {
      heading: "Google Play Games (optional)",
      paragraphs: [
        "If you sign in to Google Play Games, Google stores your achievements and a copy of your progress (best score, buttons and stats) in your Google account so it follows you to a new phone. Google's privacy policy applies: https://policies.google.com/privacy",
      ],
    },
    {
      heading: "Ads",
      paragraphs: [
        "Snug shows ads through Google AdMob. AdMob may collect your device's advertising ID, approximate location from your IP address, and how you interact with ads, to show and measure ads and prevent fraud.",
        "In regions that require it, Google asks for your consent first, and you can change your choice in the game under Settings, Privacy and ad choices. You can reset or delete your advertising ID in your phone's settings. Learn more: https://policies.google.com/technologies/partner-sites",
      ],
    },
    {
      heading: "Purchases",
      paragraphs: [
        "Subscriptions and in-app purchases are handled by Google Play. We never see your payment details. Google tells the game which passes and items you own so it can unlock them.",
      ],
    },
    {
      heading: "Children",
      paragraphs: [
        "Snug is not directed at children under 13, and we don't knowingly collect information from them.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        "You can play fully offline, skip signing in to Play Games, delete your Play Games data from the Play Games app, and clear all of Snug's data by uninstalling it.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: ["We will post any changes on this page with a new date."],
    },
    {
      heading: "Contact",
      paragraphs: ["Questions about this policy: hello@didi.build"],
    },
  ],
};
