"use client";

import { useEffect, useState } from "react";

const useActivation = (
  arrayLength: number,
  speedDuration: number,
  options?: {
    delay?: number;
    initialization?: boolean;
  }
) => {
  const { initialization = true, delay = 0 } = options || {};

  const [initialite, setInitialite] = useState<boolean>(initialization);
  const [activationArr, setActivationArr] = useState(() =>
    Array.from({ length: arrayLength }, (_, index) => ({
      active: false,
      index,
    }))
  );

  useEffect(() => {
    // Reset array on length change
    setActivationArr(
      Array.from({ length: arrayLength }, (_, index) => ({
        active: false,
        index,
      }))
    );

    const timeout = setTimeout(() => {
      setInitialite(initialization);
    }, delay);

    if (!initialite) return;

    const timeouts: NodeJS.Timeout[] = [];

    for (let i = 0; i < arrayLength; i++) {
      const timeout = setTimeout(() => {
        setActivationArr((prev) =>
          prev.map(({ active, index }) => {
            if (index === i) return { ...{ active, index }, active: true };

            return { active, index };
          })
        );
      }, i * speedDuration);
      timeouts.push(timeout);
    }

    return () => {
      timeouts.forEach(clearTimeout);
      clearTimeout(timeout);
    };
  }, [speedDuration, arrayLength, initialite, initialization, delay]);

  return { activationArr };
};

export default useActivation;
