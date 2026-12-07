export const categories = ["Semua", "Pantai", "Alam", "Gunung", "Air Terjun", "Budaya", "Kuliner"];

const sisparnas = (id) => `https://sisparnas.kemenpar.go.id/p/${id}`;
const sisparnasPhoto = (file) => `https://sisparnas.kemenpar.go.id/imgdata/${file}`;
const garutFoodSource = "https://www.garutkab.go.id/page/makanan-khas";
const travelFoodSource = "https://www.indonesia.travel/id/id/travel-ideas/gastronomy/kuliner-yang-wajib-dicoba-saat-berlibur-ke-garut";

export const places = [
  {
    id: "pantai-santolo", title: "Pantai Santolo", location: "Pamalayan · Cikelet", category: "Pantai",
    description: "Profil resmi Kemenpar mencatat Pantai Santolo di Jalan Cilauteureun, Desa Pamalayan, Kecamatan Cikelet.",
    image: sisparnasPhoto("266480.jpg"), label: "Pesisir selatan", tone: "blue",
    source: sisparnas("26648"), photoSource: sisparnas("26648"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "sayang-heulang", title: "Pantai Sayang Heulang", location: "Mancagahar · Pameungpeuk", category: "Pantai",
    description: "Destinasi pesisir di Desa Mancagahar, Kecamatan Pameungpeuk, menurut profil pariwisata nasional.",
    image: sisparnasPhoto("261070.jpg"), label: "Pantai Garut Selatan", tone: "blue",
    source: sisparnas("26107"), photoSource: sisparnas("26107"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "rancabuaya", title: "Pantai Rancabuaya", location: "Purbayani · Caringin", category: "Pantai",
    description: "Pantai di Desa Purbayani, Kecamatan Caringin. Cek kondisi ombak dan akses sebelum berangkat.",
    image: sisparnasPhoto("262420.jpg"), label: "Bentang laut selatan", tone: "blue",
    source: sisparnas("26242"), photoSource: sisparnas("26242"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "pantai-cijeruk", title: "Pantai Cijeruk", location: "Garut Selatan", category: "Pantai",
    description: "Salah satu daya tarik wisata pesisir yang tercatat di SISPARNAS Kementerian Pariwisata.",
    image: sisparnasPhoto("734540.jpg"), label: "Pantai", tone: "blue",
    source: sisparnas("73454"), photoSource: sisparnas("73454"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "puncak-guha", title: "Pantai Puncak Guha", location: "Garut Selatan", category: "Pantai",
    description: "Tercatat sebagai atraksi wisata Kabupaten Garut di direktori resmi SISPARNAS.",
    image: sisparnasPhoto("734750.jpg"), label: "Pesisir", tone: "blue",
    source: sisparnas("73475"), photoSource: sisparnas("73475"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "taman-manalusu", title: "Pantai Taman Manalusu", location: "Garut Selatan", category: "Pantai",
    description: "Foto dan profil atraksi tersedia di direktori SISPARNAS Kementerian Pariwisata.",
    image: sisparnasPhoto("734710.jpg"), label: "Pesisir selatan", tone: "blue",
    source: sisparnas("73471"), photoSource: sisparnas("73471"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "karangpapak", title: "Pantai Karangpapak", location: "Garut Selatan", category: "Pantai",
    description: "Profil destinasi dan foto tercatat pada direktori daya tarik wisata nasional.",
    image: sisparnasPhoto("734600.jpg"), label: "Pantai", tone: "blue",
    source: sisparnas("73460"), photoSource: sisparnas("73460"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "situ-bagendit", title: "Situ Bagendit", location: "Banyuresmi", category: "Alam",
    description: "Danau wisata di Jalan H. Hasan Arif, Banyuresmi. Profil resmi mencatat kawasan ini mulai beroperasi pada 1971.",
    image: sisparnasPhoto("289750.jpg"), label: "Wisata danau", tone: "sage",
    source: sisparnas("28975"), photoSource: sisparnas("28975"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "cangkuang", title: "Situ & Candi Cangkuang", location: "Desa Cangkuang · Leles", category: "Budaya",
    description: "Situs budaya dan wisata air di kawasan Leles; profil UPT Cangkuang tersedia di SISPARNAS.",
    image: sisparnasPhoto("287570.jpg"), label: "Sejarah & budaya", tone: "sage",
    source: sisparnas("28757"), photoSource: sisparnas("28757"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "papandayan", title: "TWA Gunung Papandayan", location: "Cisurupan", category: "Gunung",
    description: "Kawasan wisata alam di Desa Karamat Wangi dan Desa Sirnajaya, Kecamatan Cisurupan.",
    image: sisparnasPhoto("265101.jpg"), label: "Wisata alam", tone: "sage",
    source: sisparnas("26510"), photoSource: sisparnas("26510"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "talaga-bodas", title: "TWA Talaga Bodas", location: "Kabupaten Garut", category: "Gunung",
    description: "Daya tarik wisata alam yang tercatat di SISPARNAS. Entri resmi yang dibuka belum menyediakan foto utama yang dapat dipastikan.",
    image: null, label: "Kawah & pegunungan", tone: "sage",
    source: sisparnas("138744"), photoSource: null, photoCredit: null,
  },
  {
    id: "kamojang-ecopark", title: "Kamojang Ecopark", location: "Samarang", category: "Alam",
    description: "Atraksi wisata bertema alam dan buatan yang tercatat pada direktori resmi Kementerian Pariwisata.",
    image: sisparnasPhoto("704880.jpg"), label: "Hutan & rekreasi", tone: "sage",
    source: sisparnas("70488"), photoSource: sisparnas("70488"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "darajat-pass", title: "Darajat Pass", location: "Karyamekar · Pasirwangi", category: "Alam",
    description: "Profil SISPARNAS mencatat lokasinya di Jalan Puncak Darajat KM 14, Desa Karyamekar, Pasirwangi.",
    image: sisparnasPhoto("260400.jpg"), label: "Wisata pegunungan", tone: "blue",
    source: sisparnas("26040"), photoSource: sisparnas("26040"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "karacak-valley", title: "Karacak Valley", location: "Garut Kota", category: "Alam",
    description: "Atraksi wisata alam yang tercatat dan diverifikasi dalam direktori SISPARNAS.",
    image: sisparnasPhoto("713640.jpg"), label: "Ruang hijau", tone: "sage",
    source: sisparnas("71364"), photoSource: sisparnas("71364"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "kebun-mawar", title: "Kebun Mawar", location: "Kabupaten Garut", category: "Alam",
    description: "Atraksi taman wisata; profil SISPARNAS mencatat tahun mulai beroperasi 2012.",
    image: sisparnasPhoto("685470.jpg"), label: "Taman wisata", tone: "rose",
    source: sisparnas("68547"), photoSource: sisparnas("68547"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "curug-orok", title: "Curug Orok", location: "Kabupaten Garut", category: "Air Terjun",
    description: "Air terjun yang tercatat sebagai daya tarik wisata Garut di SISPARNAS.",
    image: sisparnasPhoto("734960.jpg"), label: "Air terjun", tone: "blue",
    source: sisparnas("73496"), photoSource: sisparnas("73496"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "sanghyang-taraje", title: "Curug Sanghyang Taraje", location: "Pakenjeng", category: "Air Terjun",
    description: "Air terjun di kawasan Pakenjeng yang tercatat pada direktori wisata nasional.",
    image: sisparnasPhoto("734970.jpg"), label: "Air terjun", tone: "blue",
    source: sisparnas("73497"), photoSource: sisparnas("73497"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "cihanyawar", title: "Curug Cihanyawar", location: "Cilawu", category: "Air Terjun",
    description: "Wisata petualangan alam dan tirta; profilnya tercatat dalam SISPARNAS.",
    image: sisparnasPhoto("694430.jpg"), label: "Air terjun", tone: "blue",
    source: sisparnas("69443"), photoSource: sisparnas("69443"), photoCredit: "Foto: SISPARNAS Kemenpar",
  },
  {
    id: "curug-nyogong", title: "Curug Nyogong", location: "Kabupaten Garut", category: "Air Terjun",
    description: "Daya tarik wisata alam yang tercatat dan diverifikasi pada direktori SISPARNAS.",
    image: null, label: "Air terjun", tone: "blue",
    source: sisparnas("73500"), photoSource: null, photoCredit: null,
  },
  {
    id: "dodol-garut", title: "Dodol Garut", location: "Garut", category: "Kuliner",
    description: "Oleh-oleh khas Garut berbahan ketan, gula, dan santan; tersedia dalam beragam varian.",
    image: "https://www.indonesia.travel/contentassets/33770aa8117b4d9db0ce0bd9ca086c5f/dodol-garut.jpeg", label: "Oleh-oleh", tone: "rose",
    source: "https://www.indonesia.travel/id/id/travel-ideas/gastronomy/dodol-garut", photoSource: "https://www.indonesia.travel/id/id/travel-ideas/gastronomy/dodol-garut", photoCredit: "Foto: Indonesia.travel",
  },
  {
    id: "burayot", title: "Burayot", location: "Leles", category: "Kuliner",
    description: "Jajanan Garut berbahan tepung beras dan gula merah; bentuknya menjadi asal nama burayot.",
    image: "https://www.indonesia.travel/contentassets/0a2b7e3295254daf949a941c03a74b51/burayot.jpeg", label: "Jajanan tradisional", tone: "rose",
    source: "https://www.indonesia.travel/id/id/travel-ideas/gastronomy/burayot", photoSource: "https://www.indonesia.travel/id/id/travel-ideas/gastronomy/burayot", photoCredit: "Foto: Indonesia.travel",
  },
  {
    id: "endog-lewo", title: "Endog Lewo", location: "Lewo · Malangbong", category: "Kuliner",
    description: "Camilan berbahan singkong dari kawasan Lewo; Pemkab Garut menyebutnya sebagai warisan budaya tak benda Jawa Barat 2025.",
    image: "https://www.indonesia.travel/contentassets/4d3e393a4dbc471b8f2c2f869139d2e4/endog-lewo.jpg", label: "Camilan singkong", tone: "rose",
    source: "https://api.garutkab.go.id/news/endog-lewo-camilan-legendaris-garut-yang-kini-diakui-sebagai-warisan-budaya", photoSource: "https://www.indonesia.travel/id/id/travel-ideas/gastronomy/burayot", photoCredit: "Foto: Indonesia.travel",
  },
  {
    id: "cemprus", title: "Cemprus / Ceprus", location: "Garut Selatan", category: "Kuliner",
    description: "Camilan singkong dan gula merah; penulisan nama berbeda antara sumber Indonesia.travel dan Pemkab Garut.",
    image: "https://www.indonesia.travel/contentassets/bbef322423914e7c88d2a17b7491c255/cemprus.jpeg", label: "Singkong & gula merah", tone: "rose",
    source: "https://www.indonesia.travel/id/id/travel-ideas/gastronomy/cemprus", photoSource: "https://www.indonesia.travel/id/id/travel-ideas/gastronomy/cemprus", photoCredit: "Foto: Indonesia.travel",
  },
  {
    id: "dorokdok", title: "Dorokdok / Kerupuk Kulit", location: "Garut Kota · Tarogong", category: "Kuliner",
    description: "Kerupuk kulit khas Garut; profil Pemkab menyebut produksi tersebar di Garut Kota, Tarogong, dan daerah lain.",
    image: null, label: "Oleh-oleh", tone: "rose", source: garutFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "ladu-malangbong", title: "Ladu Malangbong", location: "Malangbong", category: "Kuliner",
    description: "Penganan berbahan beras ketan yang dikenal sebagai produk khas Malangbong.",
    image: null, label: "Ketan", tone: "rose", source: garutFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "angleng-wajit", title: "Angleng & Wajit Cihurip", location: "Cihurip", category: "Kuliner",
    description: "Penganan ketan dan gula merah; Pemkab Garut mencatat produksi khasnya di Kecamatan Cihurip.",
    image: null, label: "Ketan & gula merah", tone: "rose", source: garutFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "pindang-ikan", title: "Pindang Ikan Garut", location: "Cikajang · Cisurupan · Cihideung", category: "Kuliner",
    description: "Pindang ikan dengan cara pengolahan khas yang menurut Pemkab banyak dijumpai di tiga kawasan tersebut.",
    image: null, label: "Masakan lokal", tone: "blue", source: garutFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "sambal-cibiuk", title: "Sambal Cibiuk", location: "Cibiuk", category: "Kuliner",
    description: "Sambal khas Cibiuk yang menggunakan tomat hijau, serawung, cabai rawit, dan bumbu lainnya.",
    image: null, label: "Sambal khas", tone: "rose", source: garutFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "jeruk-garut", title: "Jeruk Garut", location: "Kabupaten Garut", category: "Kuliner",
    description: "Produk khas daerah yang tercantum dalam daftar makanan dan produk khas Pemkab Garut.",
    image: null, label: "Buah lokal", tone: "sage", source: garutFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "nasi-liwet-sugema", title: "Nasi Liwet · Sugema Raya", location: "Tarogong Kidul", category: "Kuliner",
    description: "Rekomendasi kuliner Garut yang tercantum di artikel resmi Indonesia.travel; cek menu dan harga terbaru ke tempatnya.",
    image: null, label: "Hidangan Sunda", tone: "sage", source: travelFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "soto-achri", title: "Soto H. Achri", location: "Garut Kota", category: "Kuliner",
    description: "Kuliner legendaris Garut yang direkomendasikan Indonesia.travel; detail kunjungan dapat berubah.",
    image: null, label: "Kuliner legendaris", tone: "rose", source: travelFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "kue-balok-maranti", title: "Kue Balok Maranti", location: "Kadungora–Leles", category: "Kuliner",
    description: "Kue balok yang tercantum dalam panduan kuliner Garut resmi Indonesia.travel.",
    image: null, label: "Camilan", tone: "rose", source: travelFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "surabi-papandayan", title: "Surabi Papandayan Legend", location: "Garut Kota", category: "Kuliner",
    description: "Rekomendasi surabi Garut dalam panduan Indonesia.travel; konfirmasi jam buka dan menu sebelum berkunjung.",
    image: null, label: "Camilan hangat", tone: "rose", source: travelFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "nasi-sunda-karacak", title: "Nasi Sunda Karacak", location: "Garut Kota", category: "Kuliner",
    description: "Warung nasi khas Sunda yang tercantum dalam panduan kuliner Garut Indonesia.travel.",
    image: null, label: "Masakan Sunda", tone: "sage", source: travelFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "mie-baso-hampor", title: "Mie Baso Hampor H. Mamad", location: "Hampor · Garut", category: "Kuliner",
    description: "Rekomendasi mie baso dalam panduan kuliner resmi; cek lokasi dan ketersediaan langsung ke pengelola.",
    image: null, label: "Mie baso", tone: "rose", source: travelFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "sari-cobek-cangkuang", title: "Sari Cobek Cangkuang", location: "Leles", category: "Kuliner",
    description: "Rumah makan yang masuk dalam daftar kuliner Garut Indonesia.travel, dekat kawasan Candi Cangkuang.",
    image: null, label: "Masakan Sunda", tone: "sage", source: travelFoodSource, photoSource: null, photoCredit: null,
  },
  {
    id: "es-goyobod", title: "Es Goyobod Ude", location: "Garut Kota", category: "Kuliner",
    description: "Minuman tradisional Garut yang tercantum dalam panduan kuliner Indonesia.travel.",
    image: null, label: "Minuman tradisional", tone: "blue", source: travelFoodSource, photoSource: null, photoCredit: null,
  },
];

function normalize(value) {
  return String(value ?? "").trim().toLocaleLowerCase("id-ID");
}

export function filterPlaces(items, query = "", category = "Semua") {
  const searchTerm = normalize(query);

  return items.filter((place) => {
    const matchesCategory = category === "Semua" || place.category === category;
    const searchableText = [place.title, place.location, place.category, place.description]
      .filter(Boolean)
      .map(normalize)
      .join(" ");
    return matchesCategory && (!searchTerm || searchableText.includes(searchTerm));
  });
}
