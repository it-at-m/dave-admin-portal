import type {
  ConfigurationDto,
  DienstleisterDto,
  EmailAddressDto,
  GebietseinheitenDto,
  HochrechnungsfaktorDto,
  MapConfigurationDto,
  SearchAndFilterOptionsDto,
  TenantConfigurationDto,
  ZaehlstelleConfigurationDto,
} from "@/api/client";
import type MessstelleEdit from "@/types/messstelle/MessstelleEdit";
import type Zaehlstelle from "@/types/zaehlstelle/Zaehlstelle";
import type Zaehlung from "@/types/zaehlung/Zaehlung";

import { LatLng } from "leaflet";

import { MessstelleKarteDtoStatusEnum, Verkehrsart } from "@/api/client";
import Quelle from "@/types/enum/Quelle";
import Status from "@/types/enum/Status";
import Wetter from "@/types/enum/Wetter";
import Suggest from "@/types/suche/Suggest";

export default class DefaultObjectCreator {
  private static readonly MUNICH_CENTER_LATITUDE: number = 48.137227;
  private static readonly MUNICH_CENTER_LONGITUDE: number = 11.575517;

  public static createDefaultSuggestion(): Suggest {
    return {
      text: "",
      type: "",
      zaehlstelleId: "",
      zaehlungId: "",
      mstId: "",
      props: {},
    };
  }

  public static createCenterOfMunichLatLng(): LatLng {
    return new LatLng(
      this.MUNICH_CENTER_LATITUDE,
      this.MUNICH_CENTER_LONGITUDE
    );
  }

  public static createDefaultZaehlungDTO(): Zaehlung {
    const zaehlung: Zaehlung = {} as Zaehlung;
    zaehlung.customSuchwoerter = [];
    zaehlung.knotenarme = [];
    zaehlung.querungsverkehr = [];
    zaehlung.laengsverkehr = [];
    zaehlung.verkehrsbeziehungen = [];
    zaehlung.kategorien = [];
    zaehlung.quelle = Quelle.MANUALLY;
    zaehlung.wetter = Wetter.NO_INFORMATION;
    zaehlung.status = Status.CREATED;
    zaehlung.kreisverkehr = false;
    zaehlung.sonderzaehlung = false;
    return zaehlung;
  }

  public static createDefaultZaehlstelleDTO(): Zaehlstelle {
    const zaehlstelle: Zaehlstelle = {} as Zaehlstelle;
    zaehlstelle.sichtbarDatenportal = true;
    zaehlstelle.customSuchwoerter = [];
    return zaehlstelle;
  }

  public static createDefaultMessstelleEditDTO(): MessstelleEdit {
    const messstelle: MessstelleEdit = {} as MessstelleEdit;
    messstelle.sichtbarDatenportal = false;
    messstelle.lageplanVorhanden = false;
    messstelle.status = MessstelleKarteDtoStatusEnum.InPlanung;
    messstelle.customSuchwoerter = [];
    messstelle.messquerschnitte = [];
    return messstelle;
  }

  public static createDefaultHochrechnungsfaktor(): HochrechnungsfaktorDto {
    const faktor: HochrechnungsfaktorDto = {} as HochrechnungsfaktorDto;
    faktor.matrix = "";
    faktor.kfz = 1;
    faktor.sv = 1;
    faktor.gv = 1;
    faktor.active = false;
    faktor.defaultFaktor = false;
    return faktor;
  }

  public static createDefaulDienstleisterDTO(): DienstleisterDto {
    const dienstleisterDto: DienstleisterDto = {} as DienstleisterDto;
    dienstleisterDto.name = "";
    dienstleisterDto.kennung = "";
    dienstleisterDto.emailAddresses = [];
    dienstleisterDto.active = false;
    dienstleisterDto.erasable = true;
    return dienstleisterDto;
  }

  public static createDefaultEmailaddressDTO(): EmailAddressDto {
    const emailaddressDTO: EmailAddressDto = {} as EmailAddressDto;
    emailaddressDTO.emailAddress = "";
    return emailaddressDTO;
  }

  public static createDefaultSearchAndFilterOptionsDTO(): SearchAndFilterOptionsDto {
    return {
      searchInMessstellen: true,
      searchInZaehlstellen: true,
      messstelleVerkehrsart: [
        Verkehrsart.Kfz,
        Verkehrsart.Rad,
        Verkehrsart.Unbekannt,
      ],
    } as SearchAndFilterOptionsDto;
  }

  public static createDefaultConfigurationDTO(): ConfigurationDto {
    return {
      zaehlstelle: this.createDefaultZaehlstelleConfigurationDTO(),
      tenant: this.createDefaultTenantConfigurationDTO(),
    };
  }

  public static createDefaultZaehlstelleConfigurationDTO(): ZaehlstelleConfigurationDto {
    return {
      automaticNumberAssignment: true,
    };
  }

  public static createDefaultMapConfigurationDTO(): MapConfigurationDto {
    return {
      // München Zentrum
      lat: "48.137227",
      lng: "11.575517",
      zoom: 12,
      baseLayers: [],
      overlayLayers: [],
    };
  }

  public static createDefaultTenantConfigurationDTO(): TenantConfigurationDto {
    return {
      datenportalHeader: "",
      mapConfiguration: this.createDefaultMapConfigurationDTO(),
    };
  }

  public static createDefaultGebietseinheitenDTO(): GebietseinheitenDto {
    return {
      stadtbezirke: [],
      stadtbezirksviertel: [],
    };
  }
}
