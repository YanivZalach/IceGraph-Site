import { useState } from "react";
import ExpandImage from "../components/ExpandImage";
import ProductImage from "../components/ProductImage";

const views = [
  {
    name: "Partition Files",
    filename: "partition-files-view.webp",
    question: "Which files belong to this partition?",
    detail:
      "Pick a snapshot and a partition. Trace data and delete files to their manifests, or group files in FileTree to check sizes, row counts and column statistics.",
    alt: "Graph of one hour of events at the latest snapshot, connecting manifests to five data files.",
  },
  {
    name: "Ask AI",
    filename: "ai-assistant-view.webp",
    question: "Why did logins drop if the row count stayed the same?",
    detail: "Choose which metadata to share with your AI model.",
    alt: "Example Ask AI answer showing how an overwrite reduced login rows from two to one and added a purchase, keeping the total at seven.",
  },
  {
    name: "Metadata",
    filename: "metadata-view.webp",
    question: "How was this table defined?",
    detail:
      "Check the current schema, partition spec and table properties. See how they’ve changed over time.",
    alt: "Table metadata showing the schema, partition fields and write sort order.",
  },
] as const;
const ProductStorySection = () => {
  const [view, setView] = useState<(typeof views)[number]>(views[0]);
  return (
    <section className="story" id="product">
      <div>
        <p className="section-kicker">Explore the table</p>
        <div className="choices" role="group" aria-label="More product views">
          {views.map((item) => (
            <button
              type="button"
              key={item.name}
              aria-pressed={item === view}
              onClick={() => {
                setView(item);
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <h2>{view.question}</h2>
          <p>{view.detail}</p>
        </div>
      </div>
      <div className="preview" data-view={view.name}>
        <ProductImage key={view.name} alt={view.alt} filename={view.filename} />
        <ExpandImage name={view.name} filename={view.filename} alt={view.alt} />
      </div>
    </section>
  );
};
export default ProductStorySection;
