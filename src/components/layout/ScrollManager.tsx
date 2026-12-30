import { useEffect } from "react";
import { useLocation } from "react-router";

export function ScrollManager() {
<<<<<<< HEAD
  // `key` changes on every navigation, so re-clicking the same section link scrolls again.
  const { pathname, hash, key } = useLocation();
=======
  const { pathname, hash } = useLocation();
>>>>>>> origin/main

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
<<<<<<< HEAD
  }, [pathname, hash, key]);
=======
  }, [pathname, hash]);
>>>>>>> origin/main

  return null;
}
