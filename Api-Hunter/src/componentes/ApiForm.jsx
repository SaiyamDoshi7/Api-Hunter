import { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchApi, axiosApi } from "../features/api/ApiSlice";

const ApiForm = () => {
  const dispatch = useDispatch();

  const [endpoint, setEndpoint] = useState("");
  const [method, setMethod] = useState("GET");
  const [requestBody, setRequestBody] = useState("");
  const [client, setClient] = useState("fetch");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!endpoint) return;

    let parsed = {};

    try {
      parsed = requestBody ? JSON.parse(requestBody) : {};
    } catch {
      return;
    }

    const payload = {
      url: endpoint,
      method,
      body: parsed,
    };

    client === "fetch"
      ? dispatch(fetchApi(payload))
      : dispatch(axiosApi(payload));

    setEndpoint("");
    setRequestBody("");
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>API Hunter</h2>

      <form onSubmit={submitHandler} style={styles.form}>
        <input
          type="text"
          placeholder="Enter API Endpoint"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          style={styles.input}
        />

        <div style={styles.row}>
          <select value={method} onChange={(e) => setMethod(e.target.value)} style={styles.select}>
            <option value="GET">GET</option>
            <option value="POST">POST</option>
          </select>

          <select value={client} onChange={(e) => setClient(e.target.value)} style={styles.select}>
            <option value="fetch">Fetch</option>
            <option value="axios">Axios</option>
          </select>
        </div>

        {method === "POST" && (
          <textarea
            placeholder='{"key":"value"}'
            value={requestBody}
            onChange={(e) => setRequestBody(e.target.value)}
            style={styles.textarea}
          />
        )}

        <button type="submit" style={styles.button}>
          Send
        </button>
      </form>
    </div>
  );
};

const styles = {
  card: {
    maxWidth: "500px",
    margin: "30px auto",
    padding: "20px",
    background: "#f4f6f8",
    borderRadius: "10px",
  },
  heading: {
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
  },
  row: {
    display: "flex",
    gap: "10px",
  },
  select: {
    flex: 1,
    padding: "10px",
  },
  textarea: {
    padding: "10px",
  },
  button: {
    padding: "10px",
    background: "#003767",
    color: "#fff",
    border: "none",
  },
};

export default ApiForm;