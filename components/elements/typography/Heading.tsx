import React from "react";
import Colors from "constants/Colors";

import { HeadingDefaultProps, HeadingProps } from "@/types/elements/Typography";

function Heading({
  type,
  label,
  color = "white",
  className,
}: HeadingProps & typeof HeadingDefaultProps) {
  return (
    <p className={`${type} ${className}`} style={{ color: Colors[color] }}>
      {`${label}`}
    </p>
  );
}

Heading.defaultProps = HeadingDefaultProps;

export default Heading;
