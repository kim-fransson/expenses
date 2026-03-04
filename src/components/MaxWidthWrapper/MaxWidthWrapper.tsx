import React from "react";

import styles from "./MaxWidthWrapper.module.css";
import clsx from "clsx";

interface MaxWidthWrapperProps {
  as: React.ElementType;
  children: React.ReactNode;
  className?: string;
}

function MaxWidthWrapper({
  as = "div",
  children,
  className,
}: MaxWidthWrapperProps) {
  const Element = as;
  return (
    <Element className={clsx(styles.wrapper, className)}>
      {children}
    </Element>
  );
}

export default MaxWidthWrapper;
