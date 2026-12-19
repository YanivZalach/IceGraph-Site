export const backends = {
  "Spark Connect": {
    description:
      "Connect to your existing Spark Connect server. Spark handles catalog and storage access.",
    command:
      "docker run -e SPARK_REMOTE=sc://<spark-connect-ip>:15002 -p 5050:5050 yanivzalach/icegraph:latest",
  },
  DuckDB: {
    description:
      "Connect to a DuckDB 2.x server over Quack. The server holds your catalogs and storage credentials.",
    command:
      "docker run -e DUCKDB_REMOTE=quack:<duckdb-server-ip>:9494 -e DUCKDB_TOKEN=<token> -p 5050:5050 yanivzalach/icegraph:latest",
  },
  PyIceberg: {
    description:
      "Read a REST, SQL, Glue or Hive catalog directly from IceGraph. No separate compute engine required.",
    command: `docker run -e PYICEBERG_CATALOG_NAME=prod \\
  -e PYICEBERG_CATALOG__PROD__TYPE=rest \\
  -e PYICEBERG_CATALOG__PROD__URI=https://<rest-catalog-host> \\
  -e PYICEBERG_CATALOG__PROD__S3__ACCESS_KEY_ID=<key> \\
  -e PYICEBERG_CATALOG__PROD__S3__SECRET_ACCESS_KEY=<secret> \\
  -e PYICEBERG_CATALOG__PROD__S3__REGION=<region> \\
  -p 5050:5050 yanivzalach/icegraph:latest`,
  },
};

export type Backend = keyof typeof backends;
export interface BackendProps {
  backend: Backend;
  onSelect: (backend: Backend) => void;
}
