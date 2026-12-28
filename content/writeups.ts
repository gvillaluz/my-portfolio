import { projects } from "./projects";
import { testContent } from "./build";
import Crimson from "./writeups/crimson.mdx";
import Market from "./writeups/marikina-market-ticketing.mdx";
import Agri from "./writeups/agri-agent.mdx";
import Flood from "./writeups/flood-monitoring.mdx";
import Enrollment from "./writeups/enrollment-system.mdx";

const bodies = new Map([
  ["marikina-market-ticketing", Market],
  ["agri-agent", Agri],
  ["crimson", Crimson],
  ["flood-monitoring", Flood],
]);

if (testContent !== "partial") {
  bodies.set("enrollment-system", Enrollment);
}

export const publishedWriteups = projects.flatMap((project) => {
  const Body = bodies.get(project.id);
  return Body ? [{ project, Body }] : [];
});
