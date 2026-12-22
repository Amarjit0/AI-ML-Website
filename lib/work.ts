import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { z } from "zod";
import { industries, serviceSlugs } from "@/lib/site-config";

export const coverKeys = ["invoices", "leads", "support", "dashboard"] as const;
export type CoverKey = (typeof coverKeys)[number];

const caseStudySchema = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  client: z.string().min(1),
  /** True when the client is described rather than named. */
  anonymised: z.boolean(),
  industry: z.enum(industries),
  services: z.array(z.enum(serviceSlugs)).min(1),
  summary: z.string().min(1),
  heroMetric: z.string().min(1),
  results: z.array(z.object({ value: z.string(), label: z.string() })).min(1).max(4),
  timeline: z.string().min(1),
  stack: z.array(z.string()).min(1),
  testimonial: z.object({ quote: z.string(), name: z.string(), role: z.string() }).optional(),
  cover: z.enum(coverKeys),
  order: z.number(),
  /** Invented example content, shown with a "Sample" chip. */
  sample: z.boolean(),
});

export type CaseStudy = z.infer<typeof caseStudySchema> & { body: string };

const WORK_DIR = path.join(process.cwd(), "content", "work");

/** All case studies, validated, in display order. A bad file fails the build. */
export const getCaseStudies = cache(async (): Promise<CaseStudy[]> => {
  const files = (await fs.readdir(WORK_DIR)).filter((file) => file.endsWith(".mdx"));
  const studies = await Promise.all(
    files.map(async (file) => {
      const { data, content } = matter(await fs.readFile(path.join(WORK_DIR, file), "utf8"));
      const parsed = caseStudySchema.safeParse(data);
      if (!parsed.success) {
        throw new Error(`Invalid frontmatter in content/work/${file}:\n${z.prettifyError(parsed.error)}`);
      }
      if (`${parsed.data.slug}.mdx` !== file) {
        throw new Error(`content/work/${file}: slug "${parsed.data.slug}" must match the file name`);
      }
      return { ...parsed.data, body: content };
    }),
  );
  return studies.sort((a, b) => a.order - b.order);
});
