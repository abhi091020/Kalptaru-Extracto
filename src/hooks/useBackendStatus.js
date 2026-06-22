import { useEffect, useState } from "react";
import BASE_URL from "../services/api";

export function useBackendStatus() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    fetch(`${BASE_URL}/`, { mode: "no-cors" })
      .then(() => setStatus("online"))
      .catch(() => setStatus("offline"));
  }, []);

  return status;
}
