import { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchApiData, axiosApiData } from "../features/api/apiSlice";

export default function ApiForm() {
  const dispatch = useDispatch();

  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");
  const [body, setBody] = useState("{}");

  const handleFetch = () => {
    dispatch(fetchApiData({ url, method, body: JSON.parse(body) }));
  };

  const handleAxios = () => {
    dispatch(axiosApiData({ url, method, body: JSON.parse(body) }));
  };

  return (
    <div className="card shadow p-4">
      <h4 className="text-primary mb-3"> API Panel</h4>

      <input
        className="form-control mb-3"
        placeholder="Enter API URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <select
        className="form-select mb-3"
        value={method}
        onChange={(e) => setMethod(e.target.value)}
      >
        <option>GET</option>
        <option>POST</option>
      </select>

      {method === "POST" && (
        <textarea
          className="form-control mb-3"
          rows="4"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      )}

      <div className="d-flex gap-2">
        <button className="btn btn-primary w-50" onClick={handleFetch}>
          Fetch
        </button>
        <button className="btn btn-success w-50" onClick={handleAxios}>
          Axios
        </button>
      </div>
    </div>
  );
}