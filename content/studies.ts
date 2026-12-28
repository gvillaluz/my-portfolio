export const studies: Record<
  string,
  {
    status: string;
    role: string;
    story: string;
    flow?: string[];
    demo?: string;
  }
> = {
  "marikina-market-ticketing": {
    status: "Capstone · Completed · Handover pending",
    role: "Sole full-stack developer",
    story:
      "I built a mobile app and web dashboard for the Marikina City Public Market Office. Enforcers can record violations at a stall, and administrators can see which penalties still need attention and where the same problems keep coming up.",
  },
  "flood-monitoring": {
    status: "Academic · Tested with river data · Not deployed",
    role: "Sole full-stack developer",
    story:
      "I built LigtasCheckAI so people near the Marikina River could check the latest recorded water level, compare it with a one-hour forecast and find nearby evacuation centers and emergency contacts in one app.",
  },
  "agri-agent": {
    status: "Academic · Tested with agricultural data · Not deployed",
    role: "Sole full-stack developer",
    story:
      "I built PoultryPilot to help poultry farmers decide when to sell a flock. They can check growth by batch, compare feed costs and see how market prices might change over the next two weeks.",
  },
  crimson: {
    status: "Personal · Live",
    role: "Frontend developer",
    story:
      "I built Crimson so viewers could find films and TV shows, save favorites and return to unfinished titles without creating an account.",
    demo: "https://movie-streamer-six.vercel.app/",
  },
  "enrollment-system": {
    status: "Academic · Demonstrated · Handover pending",
    role: "Sole developer",
    story:
      "I built a desktop app for Antipolo City Senior High School so staff could register Grade 11 and Grade 12 students, track documents and turn enrollment records into class lists.",
  },
};
