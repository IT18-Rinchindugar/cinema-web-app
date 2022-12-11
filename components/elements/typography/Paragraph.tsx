import React from "react";
import Colors from "constants/Colors";

import {
  ParagraphDefaultProps,
  ParagraphProps,
} from "@/types/elements/Typography";

function Paragraph({
  type,
  label,
  color,
  className,
}: ParagraphProps & typeof ParagraphDefaultProps) {
  return (
    <p className={`${type} ${className}`} style={{ color: Colors[color] }}>
      {label}
    </p>
  );
}

Paragraph.defaultProps = ParagraphDefaultProps;

export default Paragraph;
