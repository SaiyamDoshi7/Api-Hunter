import { useSelector } from "react-redux";

export default function ApiResult() {
  const { loading, data, error, status } = useSelector(
    (state) => state.api
  );

  return (
    <div className="card shadow p-4">
      <h4 className="mb-3"> Response</h4>

      {loading && <div className="alert alert-info">Loading...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {status && (
        <div className="mb-2">
          Status: <span className="badge bg-success">{status}</span>
        </div>
      )}

      {data && (
        <pre className="bg-dark text-white p-3 rounded">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}