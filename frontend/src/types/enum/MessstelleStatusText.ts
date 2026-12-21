import { MessstelleKarteDtoStatusEnum } from "@/api/client";

export const messstelleStatusText = new Map<string, string>([
  [MessstelleKarteDtoStatusEnum.InPlanung, "In Planung"],
  [MessstelleKarteDtoStatusEnum.InBestand, "In Bestand"],
  [MessstelleKarteDtoStatusEnum.AusserBetrieb, "Außer Betrieb"],
  [MessstelleKarteDtoStatusEnum.Abgebaut, "Abgebaut"],
  [MessstelleKarteDtoStatusEnum.Unbekannt, "unbekannt"],
]);
