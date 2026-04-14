import { useSelector } from "react-redux";

const ApiResult = () => {
  const { loading, data, error, status, method, url } = useSelector(
    (state) => state.api
  );

  return (
    <div style={styles.box}>
      {url && <p>Endpoint: {url}</p>}
      {method && <p>Method: {method}</p>}
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {status && <p>Status: {status}</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
};

const styles = {
  box: {
    maxWidth: "700px",
    margin: "20px auto",
    padding: "20px",
    background: "#fff",
  },
};

export default ApiResult;