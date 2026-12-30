import { useEffect } from "react";
import { useLocation } from "react-router";

export function ScrollManager() {
  // `key` changes on every navigation, so re-clicking the same section link scrolls again.
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash, key]);

  return null;
}
