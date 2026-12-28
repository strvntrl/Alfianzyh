import type { Metadata } from "next";
import CtaSection from "@/components/CtaSection";
import ProjectGrid from "@/components/ProjectGrid";
import { delay } from "@/lib/delay";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Portfolio" };

export default function PortfolioPage() {
  return (
    <>
      <section className="page-hero portfolio-hero">
        <div className="container">
          <div className="page-indexline reveal">
            <span>03 / Work archive</span>
            <span>{String(projects.length).padStart(2, "0")} selected projects</span>
          </div>
          <div className="portfolio-intro">
            <div>
              <span className="crumb reveal">
                <b>Selected work</b> / Portfolio
              </span>
              <h1 className="reveal" style={delay(1)}>
                Things I’ve <span className="grad">built.</span>
              </h1>
            </div>
            <p className="reveal" style={delay(2)}>
              Web3 products, production systems, data dashboards, and frontend work. Ordered by
              complexity, from the first problem to the final detail.
            </p>
          </div>
        </div>
      </section>
      <section className="portfolio-collection">
        <div className="container">
          <div className="archive-bar reveal">
            <span>Project index</span>
            <span>01 — {String(projects.length).padStart(2, "0")}</span>
            <span>Browse by discipline ↓</span>
          </div>
          <ProjectGrid filterable />
        </div>
      </section>
      <CtaSection />
    </>
  );
}
