import "react";

declare module "react" {
  interface CSSProperties {
    // CSS custom properties used by the design (--i, --d, ...)
    [key: `--${string}`]: string | number | undefined;
  }
}
