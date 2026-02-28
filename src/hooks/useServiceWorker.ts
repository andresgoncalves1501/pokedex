import { useEffect, useState } from "react";

interface ServiceWorkerState {
  isReady: boolean;
  isSupported: boolean;
  registration: ServiceWorkerRegistration | null;
}

export const useServiceWorker = () => {
  const [state, setState] = useState<ServiceWorkerState>({
    isReady: false,
    isSupported: "serviceWorker" in navigator,
    registration: null,
  });

  useEffect(() => {
    if (!state.isSupported) {
      console.warn("Service Workers are not supported in this browser");
      return;
    }

    const registerServiceWorker = async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
        });

        await navigator.serviceWorker.ready;

        setState({
          isReady: true,
          isSupported: true,
          registration,
        });
      } catch (error) {
        console.error("Service Worker registration failed:", error);
        setState((prev) => ({ ...prev, isReady: false }));
      }
    };

    registerServiceWorker();
  }, [state.isSupported]);

  const clearCache = async (): Promise<boolean> => {
    const activeWorker = state.registration?.active;

    if (!activeWorker) {
      console.warn("Service Worker not active");
      return false;
    }

    return new Promise((resolve) => {
      const messageChannel = new MessageChannel();

      messageChannel.port1.onmessage = (event) => {
        resolve(event.data.success);
      };

      activeWorker.postMessage({ type: "CLEAR_CACHE" }, [messageChannel.port2]);
    });
  };

  return {
    ...state,
    clearCache,
  };
};
