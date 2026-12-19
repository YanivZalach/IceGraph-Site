import type { BackendProps } from "../shared/backends";

const names = ["Spark Connect", "DuckDB", "PyIceberg"] as const;

const BackendPicker = ({ backend, onSelect }: BackendProps) => (
  <div className="choices" role="group" aria-label="IceGraph backend">
    {names.map((name) => (
      <button
        type="button"
        key={name}
        aria-pressed={backend === name}
        onClick={() => {
          onSelect(name);
        }}
      >
        {name}
      </button>
    ))}
  </div>
);

export default BackendPicker;
