import type { HochrechnungsfaktorDto } from "@/api/client";

export default class ObjectToTextTranslator {
  public static getHochrechnungsfaktorAsText(
    hf: HochrechnungsfaktorDto
  ): string {
    return `${hf.matrix} - KFZ: ${hf.kfz} - SV: ${hf.sv} - GV: ${hf.gv}`;
  }
}
