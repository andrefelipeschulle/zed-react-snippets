import type { ReactNode } from "react";
import React from "react";

type ComponentNameProps = {
  children: ReactNode;
};

export function ComponentName({ children }: ComponentNameProps) {
  useEffect(() => {}, []);

  return <div>{children}</div>;
}
