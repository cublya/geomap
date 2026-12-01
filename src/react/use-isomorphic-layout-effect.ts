import { useEffect, useLayoutEffect } from "react";

// useLayoutEffect warns during server-side rendering.
export const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;
