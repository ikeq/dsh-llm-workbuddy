import { useEffect, useRef } from "react";
import { subscribeAuthState } from "./api.ts";

export function useAuthStateListener(listener: () => void): void {
  const ref = useRef(listener);
  ref.current = listener;
  useEffect(() => subscribeAuthState(() => { ref.current(); }), []);
}

export function useMountedRef() {
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  return mounted;
}
