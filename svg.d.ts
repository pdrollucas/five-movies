declare module "*.svg" {
  import type { FC, SVGProps } from "react";
  const Componente: FC<SVGProps<SVGSVGElement>>;
  export default Componente;
}
