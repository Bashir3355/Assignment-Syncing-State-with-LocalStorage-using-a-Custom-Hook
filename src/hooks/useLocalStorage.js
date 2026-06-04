import { useEffect, useState } from "react";

/*
Assignment: Syncing State with LocalStorage
using a Custom React Hook

Purpose:
This custom hook works like React's useState,
but it also automatically saves data to the
browser's localStorage.

Benefits:
- Data remains after page refresh.
- Logic can be reused in multiple components.
- Reduces duplicate code.
*/

function useLocalStorage(key, initialValue) {
  /*
  This state stores the current value.

  We use a function inside useState so React only
  reads localStorage once when the component first loads.
  */
  const [value, setValue] = useState(() => {
    try {
      // Check if a saved value already exists
      const savedValue = localStorage.getItem(key);

      // If data exists, convert JSON text back into JavaScript
      if (savedValue !== null) {
        return JSON.parse(savedValue);
      }

      // Otherwise use the default value
      return initialValue;
    } catch (error) {
      console.log("Error reading localStorage:", error);

      // Return default value if something goes wrong
      return initialValue;
    }
  });

  /*
  useEffect runs whenever value changes.

  Its job is to automatically save the latest state
  into localStorage so the information survives page refreshes.
  */
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log("Error saving localStorage:", error);
    }
  }, [key, value]);

  /*
  Return both pieces just like React's useState:
  value = current data
  setValue = function used to update data
  */
  return [value, setValue];
}

export default useLocalStorage;