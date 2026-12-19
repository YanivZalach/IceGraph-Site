import { useState } from "react";

interface CopyCommandProps {
  command: string;
}

const CopyCommand = ({ command }: CopyCommandProps) => {
  const [status, setStatus] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("Copied");
    } catch {
      setStatus("Select the command to copy it manually.");
    }
  };

  return (
    <div className="command-shell">
      <div className="command-bar">
        <span role="status">{status || "TERMINAL"}</span>
        <button
          type="button"
          onClick={() => {
            void handleCopy();
          }}
        >
          Copy command
        </button>
      </div>
      <code>{command}</code>
    </div>
  );
};

export default CopyCommand;
