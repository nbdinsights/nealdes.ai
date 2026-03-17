import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { SideRail } from "@/components/layout/SideRail";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { Projects } from "@/components/sections/Projects";
import { Insights } from "@/components/sections/Insights";
import { Currently } from "@/components/sections/Currently";
import { Contact } from "@/components/sections/Contact";
import type { Insight } from "@/lib/types";

function getInsights(): Insight[] {
  const insightsDir = path.join(process.cwd(), "data", "insights");
  const files = fs.readdirSync(insightsDir).filter((f) => f.endsWith(".md"));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(insightsDir, file), "utf-8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(".md", ""),
        title: data.title as string,
        tag: data.tag as string,
        date: data.date as string,
        body: content.trim(),
      };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

export default function Home() {
  const insights = getInsights();

  return (
    <>
      <SideRail />
      <main
        style={{
          marginLeft: "220px",
          minHeight: "100vh",
        }}
        className="md:ml-[220px] ml-0 mt-14 md:mt-0"
      >
        <Hero />
        <About />
        <WhatIDo />
        <Projects />
        <Insights insights={insights} />
        <Currently />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
