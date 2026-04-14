import axios from "axios";

export const fetchRequest = async (url, method, body) => {
  const config = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (method === "POST") {
    config.body = JSON.stringify(body);
  }

  const res = await fetch(url, config);

  if (!res.ok) {
    throw new Error("Request Failed");
  }

  const data = await res.json();

  return {
    data,
    status: res.status,
  };
};

export const axiosRequest = async (url, method, body) => {
  let res;

  if (method === "GET") {
    res = await axios.get(url);
  } else {
    res = await axios.post(url, body);
  }

  return {
    data: res.data,
    status: res.status,
  };
};