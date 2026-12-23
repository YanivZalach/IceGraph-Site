import { AGENT_DOCS_URL, getProductMediaUrl } from "../shared/product";

const AgentSection = () => (
  <section className="story agent" id="agents">
    <div>
      <p className="section-kicker">Built for AI agents</p>
      <h2>Let your AI debug the table.</h2>
      <p>
        Add the IceGraph skill and ask in plain language. Your agent gets
        read-only access through IceGraph and links you to what it finds.
      </p>
      <a className="button button-secondary" href={AGENT_DOCS_URL}>
        Add the skill <span aria-hidden="true">↗</span>
      </a>
    </div>
    <figure className="agent-demo">
      <figcaption className="window-bar">Example with Claude Code</figcaption>
      <div className="agent-chat">
        <p className="agent-question">
          <span className="sr-only">You ask: </span>
          Yesterday’s orders are missing. What happened?
        </p>
        <p>
          <span className="sr-only">The agent answers: </span>A delete commit
          removed all 1,260 of yesterday’s orders.
        </p>
        <p className="agent-source">↳ Linked view: IceGraph Timeline</p>
      </div>
      <img
        src={getProductMediaUrl("agent-timeline.webp")}
        alt="IceGraph Timeline of sales.orders with the agent’s finding selected: data deleted, 1,260 rows removed."
        width="1737"
        height="654"
        loading="lazy"
      />
    </figure>
  </section>
);

export default AgentSection;
