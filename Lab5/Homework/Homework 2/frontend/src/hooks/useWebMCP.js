import { useEffect, useState } from "react";

import {
  isWebMCPSupported,
  registerWebMCPTools,
} from "../agent/webmcpRegistry.js";

export function useWebMCP() {
  const [status, setStatus] = useState({
    supported: isWebMCPSupported(),
    registered: [],
    error: "",
  });

  useEffect(() => {
    let registry;

    try {
      registry = registerWebMCPTools();

      setStatus({
        supported: registry.supported,
        registered: registry.registered,
        error: "",
      });
    } catch (error) {
      setStatus({
        supported: isWebMCPSupported(),
        registered: [],
        error: error.message,
      });
    }

    return () => registry?.cleanup();
  }, []);

  return status;
}
