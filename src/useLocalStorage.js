import { useEffect, useState } from "react";

export default function useLocalStorage(key, defaultValue) {
    


  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(defaultValue));
  }, []);

  
}