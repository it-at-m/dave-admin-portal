import type { Zaehlart } from "@/api/client";
import type BaseEntity from "@/types/common/BaseEntity";

import Status from "@/types/enum/Status";

export default interface OpenZaehlung extends BaseEntity {
  // ZaehlstellenInfos
  zaehlstellenNummer: string;
  zaehlstellenId: string;
  stadtbezirkNummer: number | undefined;
  // ZaehlungsInfos
  datum: string;
  zaehlart: Zaehlart;
  projektNummer: string;
  projektName: string;
  kreuzungsname: string;
  status: Status;
}
