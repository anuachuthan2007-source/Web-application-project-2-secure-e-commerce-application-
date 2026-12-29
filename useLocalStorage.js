import { useState, useEffect } from "react";

// Custom hook: works like useState, but the value is also saved in localStorage.
// isValid lets us reject broken saved data (for example, a cart that is not an array).
function useLocalStorage(key, initialValue, isValid = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (!saved) return initialValue; // nothing saved yet
      const parsed = JSON.parse(saved);
      return isValid(parsed) ? parsed : initialValue;
    } catch {
      return initialValue; // saved text was broken
    }
  });

  // Runs every time the value changes, so storage is always up to date
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
