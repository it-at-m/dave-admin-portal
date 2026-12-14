import type {
  ErhebungsstelleKarteDto,
  SearchAndFilterOptionsDto,
  SucheComplexSuggestsDto,
} from "@/api/client";

import { SucheControllerApi } from "@/api/client";
import createBackendApiConfiguration from "@/api/util/BackendApiConfiguration";
import BaseUrlProvider from "@/api/util/BaseUrlProvider";
import { handleOpenApiError } from "@/api/util/OpenApiErrorHandler";

export default class SucheService {
  private static readonly ENDPOINT = `${BaseUrlProvider.getBaseUrl()}/api/dave-backend-service`;
  private static readonly API = new SucheControllerApi(
    createBackendApiConfiguration(this.ENDPOINT)
  );

  static getSuggestions(
    query: string,
    searchAndFilterOptions: SearchAndFilterOptionsDto
  ): Promise<SucheComplexSuggestsDto> {
    return handleOpenApiError(
      this.API.suggest({
        query,
        searchAndFilterOptionsDto: searchAndFilterOptions,
      }).then((response) => response),
      "Beim Lesen der Vorschläge ist ein Fehler aufgetreten."
    );
  }

  static searchErhebungsstelle(
    query: string,
    searchAndFilterOptions: SearchAndFilterOptionsDto
  ): Promise<Array<ErhebungsstelleKarteDto>> {
    return handleOpenApiError(
      this.API.searchErhebungsstelleForKarte({
        query,
        searchAndFilterOptionsDto: searchAndFilterOptions,
      }).then((response) => Array.from(response)),
      "Beim Suchen von Zähl-/Messstellen ist ein Fehler aufgetreten."
    );
  }
}
