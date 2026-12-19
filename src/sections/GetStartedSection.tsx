import { useState } from "react";
import BackendPicker from "../components/BackendPicker";
import CopyCommand from "../components/CopyCommand";
import { backends, type BackendProps } from "../shared/backends";
import {
  DOCS_URL,
  DOCKER_HUB_URL,
  GITHUB_URL,
  PYPI_URL,
} from "../shared/product";

const systems = [
  ["Windows", "x64", "windows-x64-setup.exe"],
  ["macOS", "Apple silicon", "macos-arm64.dmg"],
  ["Linux", "x86_64", "linux-x86_64.AppImage"],
] as const;
const release = "0.26.3";
const GetStartedSection = ({ backend, onSelect }: BackendProps) => {
  const [isDocker, setDocker] = useState(false);
  const config = backends[backend];
  return (
    <section className="start" id="start">
      <div className="intro">
        <p className="section-kicker">Get started</p>
        <h2>How do you want to run IceGraph?</h2>
        <p>
          Desktop and Docker run the same app. Both support Spark Connect,
          DuckDB and PyIceberg.
        </p>
        <p>
          IceGraph never changes your tables. Use read-only credentials in
          production.
        </p>
      </div>
      <div className="setup">
        <div role="group" aria-label="Run IceGraph with" className="steps">
          <button
            type="button"
            aria-pressed={!isDocker}
            onClick={() => {
              setDocker(false);
            }}
          >
            Desktop
          </button>
          <button
            type="button"
            aria-pressed={isDocker}
            onClick={() => {
              setDocker(true);
            }}
          >
            Docker
          </button>
        </div>
        <div className="setup-body" aria-live="polite">
          {isDocker ? (
            <>
              <h3>Configure the Docker command</h3>
              <BackendPicker backend={backend} onSelect={onSelect} />
              <p>
                {backend === "PyIceberg"
                  ? "Example for a REST catalog over S3. "
                  : backend === "DuckDB"
                    ? "For a TLS-enabled Quack server. "
                    : ""}
                Replace the placeholders, run the command and open
                localhost:5050.
              </p>
              <CopyCommand key={backend} command={config.command} />
              <a href={DOCKER_HUB_URL}>Docker Hub ↗</a>
            </>
          ) : (
            <>
              <h3>Download IceGraph v{release}</h3>
              <p>
                On first launch, choose how to connect to your tables in Backend
                settings.
              </p>
              <div className="downloads">
                {systems.map(([system, arch, file]) => (
                  <a
                    key={system}
                    href={`${GITHUB_URL}/releases/download/v${release}/IceGraph-${release}-${file}`}
                  >
                    {system} ↓<small>{arch}</small>
                  </a>
                ))}
              </div>
              <p>
                Installers are unsigned.{" "}
                <a href={`${GITHUB_URL}#desktop-app`}>
                  First launch instructions ↗
                </a>
              </p>
            </>
          )}
        </div>
      </div>
      <div className="resources">
        <a href={DOCS_URL}>Documentation ↗</a>
        <a href={PYPI_URL}>Python client &amp; CLI ↗</a>
      </div>
    </section>
  );
};
export default GetStartedSection;
