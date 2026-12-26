import { testContent } from "./build";
import Market from "./writeups/marikina-market-ticketing.mdx";
import Agri from "./writeups/agri-agent.mdx";
import Flood from "./writeups/flood-monitoring.mdx";
import Enrollment from "./writeups/enrollment-system.mdx";

export const publishedWriteups = new Map([
  ["marikina-market-ticketing", Market],
  ["agri-agent", Agri],
  ["flood-monitoring", Flood],
]);

if (testContent !== "partial") {
  publishedWriteups.set("enrollment-system", Enrollment);
}
