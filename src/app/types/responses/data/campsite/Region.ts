export type Region =
  | 'TANGER_TETOUAN_AL_HOCEIMA'
  | 'ORIENTAL'
  | 'FES_MEKNES'
  | 'RABAT_SALE_KENITRA'
  | 'BENI_MELLAL_KHENIFRA'
  | 'CASABLANCA_SETTAT'
  | 'MARRAKECH_SAFI'
  | 'DRAA_TAFILALET'
  | 'SOUSS_MASSA'
  | 'GUELMIM_OUED_NOUN'
  | 'LAAYOUNE_SAKIA_EL_HAMRA'
  | 'DAKHLA_OUED_ED_DAHAB';

export const REGION_LABELS: Record<Region, string> = {
  TANGER_TETOUAN_AL_HOCEIMA: 'Tanger-Tétouan-Al Hoceïma',
  ORIENTAL: 'Oriental',
  FES_MEKNES: 'Fès-Meknès',
  RABAT_SALE_KENITRA: 'Rabat-Salé-Kénitra',
  BENI_MELLAL_KHENIFRA: 'Béni Mellal-Khénifra',
  CASABLANCA_SETTAT: 'Casablanca-Settat',
  MARRAKECH_SAFI: 'Marrakech-Safi',
  DRAA_TAFILALET: 'Drâa-Tafilalet',
  SOUSS_MASSA: 'Souss-Massa',
  GUELMIM_OUED_NOUN: 'Guelmim-Oued Noun',
  LAAYOUNE_SAKIA_EL_HAMRA: 'Laâyoune-Sakia El Hamra',
  DAKHLA_OUED_ED_DAHAB: 'Dakhla-Oued Ed-Dahab',
};
