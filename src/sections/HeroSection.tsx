import Investigation from "./Investigation";
import { GITHUB_URL, LIVE_DEMO_URL } from "../shared/product";

const HeroSection = () => (
  <section className="hero-section">
    <div className="hero-copy">
      <p className="eyebrow">
        <span /> Read-only metadata visualizer
      </p>
      <h1>
        <span className="sr-only">IceGraph. </span>Debug{" "}
        <span className="format-name">Apache Iceberg</span>{" "}
        <em>down to the file.</em>
      </h1>
      <p className="hero-description">
        <strong>See what’s behind the rows.</strong>
        IceGraph turns your table’s metadata into a visual timeline. Jump from a
        commit to a graph showing how snapshots, manifests and files fit
        together.
      </p>
      <div className="hero-actions">
        <a className="button button-primary" href={LIVE_DEMO_URL}>
          Try the live demo <span aria-hidden="true">↗</span>
        </a>
        <a className="button button-secondary" href={GITHUB_URL}>
          View on GitHub
        </a>
      </div>
      <p className="trust-row">
        Open source <span>·</span> Iceberg v1, v2, v3
      </p>
    </div>
    <Investigation />
  </section>
);
export default HeroSection;
