import React from "react";

type IonIconProps = React.HTMLAttributes<HTMLElement> & {
  name: string;
};

export default function IonIcon({ name, className, ...rest }: IonIconProps) {
  const mergedClassName = ["ion-icon", className].filter(Boolean).join(" ");
  return React.createElement("ion-icon", { name, className: mergedClassName, ...rest });
}
