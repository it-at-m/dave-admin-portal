import type { DienstleisterDto } from "@/api/client";

import { DienstleisterControllerApi } from "@/api/client";
import createBackendApiConfiguration from "@/api/util/BackendApiConfiguration";
import BaseUrlProvider from "@/api/util/BaseUrlProvider";
import { handleOpenApiError } from "@/api/util/OpenApiErrorHandler";

export default class DienstleisterService {
  private static readonly ENDPOINT = `${BaseUrlProvider.getBaseUrl()}/api/dave-backend-service`;
  private static readonly API = new DienstleisterControllerApi(
    createBackendApiConfiguration(this.ENDPOINT)
  );

  static save(data: DienstleisterDto): Promise<DienstleisterDto> {
    return handleOpenApiError(
      this.API.saveDienstleister({ dienstleisterDto: data }).then(
        (response) => response
      ),
      "Beim Speichern des Dienstleisters ist ein Fehler aufgetreten. Bitte Daten kontrollieren."
    );
  }

  static update(data: DienstleisterDto): Promise<DienstleisterDto> {
    return handleOpenApiError(
      this.API.saveDienstleister({ dienstleisterDto: data }).then(
        (response) => response
      ),
      "Beim Aktualisieren des Dienstleisters ist ein Fehler aufgetreten. Bitte Daten kontrollieren."
    );
  }

  static getAll(): Promise<DienstleisterDto[]> {
    return handleOpenApiError(
      this.API.getAllDienstleister().then((response) => response),
      "Beim Laden der Dienstleister ist ein Fehler aufgetreten."
    );
  }

  static getAllActive(): Promise<DienstleisterDto[]> {
    return handleOpenApiError(
      this.API.getAllActiveDienstleister().then((response) => response),
      "Beim Laden der aktiven Dienstleister ist ein Fehler aufgetreten."
    );
  }

  static delete(data: DienstleisterDto): Promise<void> {
    if (!data.id) {
      throw new Error(
        "Dienstleister mit leerer ID kann nicht gelöscht werden."
      );
    }
    return handleOpenApiError(
      this.API.deleteDienstleister({ id: data.id }).then(
        (response) => response
      ),
      "Beim Löschen des Dienstleisters ist ein Fehler aufgetreten. Bitte Daten kontrollieren."
    );
  }
}
