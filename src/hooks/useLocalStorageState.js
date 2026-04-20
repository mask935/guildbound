import { useEffect, useState } from "react";
import { getData, setData } from "../lib/storage";

export default function useLocalStorageState(key, fallback) {
  const [value, setValue] = useState(() => getData(key, fallback));

  useEffect(() => {
    setData(key, value);
  }, [key, value]);

  return [value, setValue];
}