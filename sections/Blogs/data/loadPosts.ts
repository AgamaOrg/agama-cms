import "server-only";
import fs from "fs";
import path from "path";
import type { BlogPost } from "./types";

function parseDate(dateStr: string): Date {
	const parts = dateStr.split(", ");
	const monthDay = parts[0].split(" ");
	const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
	const month = monthNames.indexOf(monthDay[0]);
	const day = parseInt(monthDay[1], 10);
	const year = parseInt(parts[1], 10);
	return new Date(year, month, day);
}

export function loadPosts(): BlogPost[] {
	const dataDir = path.join(process.cwd(), "sections", "Blogs", "data");
	const files = fs.readdirSync(dataDir).filter((f) => f.endsWith(".json") && f !== "loadPosts.ts" && f !== "types.ts");

	const posts: BlogPost[] = files.map((file) => {
		const raw = fs.readFileSync(path.join(dataDir, file), "utf-8");
		const data = JSON.parse(raw);
		return {
			...data,
			content: Array.isArray(data.content) ? data.content.join("\n") : data.content,
		};
	});

	return posts.sort((a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime());
}
