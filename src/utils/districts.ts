export type AppointmentType = "E-DEVLET" | "BELEDIYE";

export interface District {
  id: string;
  name: string;
  appointmentType: AppointmentType;
  appointmentUrl: string;
}

const rawDistricts: District[] = [
  { id: "adalar", name: "Adalar", appointmentType: "BELEDIYE", appointmentUrl: "https://www.adalar.bel.tr/hizmetlerimiz/evlendirme-islemleri" },
  { id: "arnavutkoy", name: "Arnavutköy", appointmentType: "BELEDIYE", appointmentUrl: "https://www.arnavutkoy.bel.tr/hizmet/evlendirme-islemleri" },
  { id: "atasehir", name: "Ataşehir", appointmentType: "BELEDIYE", appointmentUrl: "https://www.atasehir.bel.tr/evlendirme-dairesi" },
  { id: "avcilar", name: "Avcılar", appointmentType: "BELEDIYE", appointmentUrl: "https://www.avcilar.bel.tr/hizmet/evlendirme" },
  { id: "bagcilar", name: "Bağcılar", appointmentType: "BELEDIYE", appointmentUrl: "https://www.bagcilar.bel.tr/hizmet/evlendirme" },
  { id: "bahcelievler", name: "Bahçelievler", appointmentType: "BELEDIYE", appointmentUrl: "https://www.bahcelievler.bel.tr/hizmet/evlendirme" },
  { id: "bakirkoy", name: "Bakırköy", appointmentType: "BELEDIYE", appointmentUrl: "https://www.bakirkoy.bel.tr/hizmet/evlendirme" },
  { id: "basaksehir", name: "Başakşehir", appointmentType: "E-DEVLET", appointmentUrl: "https://www.turkiye.gov.tr/basaksehir-belediyesi-nikah-salonu-basvurusu" },
  { id: "bayrampasa", name: "Bayrampaşa", appointmentType: "BELEDIYE", appointmentUrl: "https://www.bayrampasa.bel.tr/hizmet/evlendirme" },
  { id: "besiktas", name: "Beşiktaş", appointmentType: "BELEDIYE", appointmentUrl: "https://besiktas.bel.tr/hizmetler/evlendirme-islemleri" },
  { id: "beykoz", name: "Beykoz", appointmentType: "BELEDIYE", appointmentUrl: "https://www.beykoz.bel.tr/hizmet/evlendirme" },
  { id: "beylikduzu", name: "Beylikdüzü", appointmentType: "BELEDIYE", appointmentUrl: "https://www.beylikduzu.ist/evlendirme-islemleri" },
  { id: "beyoglu", name: "Beyoğlu", appointmentType: "E-DEVLET", appointmentUrl: "https://www.turkiye.gov.tr/beyoglu-belediyesi-nikah-salonu-basvurusu" },
  { id: "buyukcekmece", name: "Büyükçekmece", appointmentType: "BELEDIYE", appointmentUrl: "https://www.bcekmece.bel.tr/hizmet/evlendirme" },
  { id: "catalca", name: "Çatalca", appointmentType: "BELEDIYE", appointmentUrl: "https://www.catalca.bel.tr/hizmet/evlendirme" },
  { id: "cekmekoy", name: "Çekmeköy", appointmentType: "BELEDIYE", appointmentUrl: "https://www.cekmekoy.bel.tr/hizmet/evlendirme" },
  { id: "esenler", name: "Esenler", appointmentType: "E-DEVLET", appointmentUrl: "https://www.turkiye.gov.tr/esenler-belediyesi-nikah-salonu-basvurusu" },
  { id: "esenyurt", name: "Esenyurt", appointmentType: "BELEDIYE", appointmentUrl: "https://www.esenyurt.bel.tr/hizmet/evlendirme" },
  { id: "eyupsultan", name: "Eyüpsultan", appointmentType: "BELEDIYE", appointmentUrl: "https://www.eyupsultan.bel.tr/tr/main/pages/evlendirme-islemleri" },
  { id: "fatih", name: "Fatih", appointmentType: "E-DEVLET", appointmentUrl: "https://www.turkiye.gov.tr/fatih-belediyesi-nikah-salonu-basvurusu" },
  { id: "gaziosmanpasa", name: "Gaziosmanpaşa", appointmentType: "BELEDIYE", appointmentUrl: "https://www.gaziosmanpasa.bel.tr/hizmet/evlendirme" },
  { id: "gungoren", name: "Güngören", appointmentType: "BELEDIYE", appointmentUrl: "https://www.gungoren.bel.tr/hizmet/evlendirme" },
  { id: "kadikoy", name: "Kadıköy", appointmentType: "E-DEVLET", appointmentUrl: "https://www.turkiye.gov.tr/kadikoy-belediyesi-nikah-salonu-basvurusu" },
  { id: "kagithane", name: "Kağıthane", appointmentType: "BELEDIYE", appointmentUrl: "https://www.kagithane.istanbul/hizmetlerimiz/evlendirme" },
  { id: "kartal", name: "Kartal", appointmentType: "BELEDIYE", appointmentUrl: "https://www.kartal.bel.tr/tr/HizmetRehberi/EvlenmeIslemleri.aspx" },
  { id: "kucukcekmece", name: "Küçükçekmece", appointmentType: "BELEDIYE", appointmentUrl: "https://www.kucukcekmece.istanbul/hizmet/evlendirme" },
  { id: "maltepe", name: "Maltepe", appointmentType: "BELEDIYE", appointmentUrl: "https://maltepe.bel.tr/evlendirme-islemleri" },
  { id: "pendik", name: "Pendik", appointmentType: "E-DEVLET", appointmentUrl: "https://www.turkiye.gov.tr/pendik-belediyesi-nikah-salonu-basvurusu" },
  { id: "sancaktepe", name: "Sancaktepe", appointmentType: "BELEDIYE", appointmentUrl: "https://www.sancaktepe.bel.tr/hizmet/evlendirme" },
  { id: "sariyer", name: "Sarıyer", appointmentType: "BELEDIYE", appointmentUrl: "https://www.sariyer.bel.tr/hizmet/evlendirme" },
  { id: "silivri", name: "Silivri", appointmentType: "BELEDIYE", appointmentUrl: "https://www.silivri.bel.tr/hizmet/evlendirme" },
  { id: "sultanbeyli", name: "Sultanbeyli", appointmentType: "E-DEVLET", appointmentUrl: "https://www.turkiye.gov.tr/sultanbeyli-belediyesi-nikah-salonu-basvurusu" },
  { id: "sultangazi", name: "Sultangazi", appointmentType: "BELEDIYE", appointmentUrl: "https://www.sultangazi.bel.tr/hizmet/evlendirme" },
  { id: "sile", name: "Şile", appointmentType: "BELEDIYE", appointmentUrl: "https://www.sile.bel.tr/hizmet/evlendirme" },
  { id: "sisli", name: "Şişli", appointmentType: "BELEDIYE", appointmentUrl: "https://www.sisli.bel.tr/hizmet-rehberi/evlendirme-islemleri" },
  { id: "tuzla", name: "Tuzla", appointmentType: "E-DEVLET", appointmentUrl: "https://www.turkiye.gov.tr/tuzla-belediyesi-nikah-salonu-basvurusu" },
  { id: "umraniye", name: "Ümraniye", appointmentType: "BELEDIYE", appointmentUrl: "https://www.umraniye.bel.tr/hizmet/evlendirme" },
  { id: "uskudar", name: "Üsküdar", appointmentType: "BELEDIYE", appointmentUrl: "https://www.uskudar.bel.tr/tr/main/pages/evlendirme-islemleri/46" },
  { id: "zeytinburnu", name: "Zeytinburnu", appointmentType: "E-DEVLET", appointmentUrl: "https://www.turkiye.gov.tr/zeytinburnu-belediyesi-nikah-salonu-basvurusu" }
];

export const districts = rawDistricts.sort((a, b) => a.name.localeCompare(b.name, 'tr-TR'));
