export interface Brand {
  name: string;
  /** Файл у /public/brands. */
  file: string;
}

/** Марки авто, які обслуговує сервіс. Логотипи — у /public/brands. */
export const BRANDS: Brand[] = [
  { name: "Audi", file: "audi.png" },
  { name: "BMW", file: "bmw.png" },
  { name: "Mercedes-Benz", file: "mercedes.png" },
  { name: "Volkswagen", file: "volkswagen.png" },
  { name: "Toyota", file: "toyota.png" },
  { name: "Honda", file: "honda.png" },
  { name: "Nissan", file: "nissan.png" },
  { name: "Mazda", file: "mazda.png" },
  { name: "Subaru", file: "subaru.png" },
  { name: "Mitsubishi", file: "mitsubishi.png" },
  { name: "Lexus", file: "lexus.png" },
  { name: "Infiniti", file: "infiniti.png" },
  { name: "Suzuki", file: "suzuki.png" },
  { name: "Hyundai", file: "hyundai.png" },
  { name: "Kia", file: "kia.png" },
  { name: "SsangYong", file: "ssangyong.png" },
  { name: "Daewoo", file: "daewoo.png" },
  { name: "Chevrolet", file: "chevrolet.png" },
  { name: "Ford", file: "ford.png" },
  { name: "Jeep", file: "jeep.png" },
  { name: "Dodge", file: "dodge.png" },
  { name: "Opel", file: "opel.png" },
  { name: "Renault", file: "renault.png" },
  { name: "Peugeot", file: "peugeot.png" },
  { name: "Citroën", file: "citroen.png" },
  { name: "Dacia", file: "dacia.png" },
  { name: "Fiat", file: "fiat.png" },
  { name: "Alfa Romeo", file: "alfaromeo.png" },
  { name: "Seat", file: "seat.png" },
  { name: "Škoda", file: "skoda.png" },
  { name: "Volvo", file: "vovlo.png" },
  { name: "Land Rover", file: "landrover.png" },
  { name: "Jaguar", file: "jaguar.png" },
  { name: "Smart", file: "smart.png" },
  { name: "Chery", file: "chery.png" },
  { name: "Geely", file: "geely.png" },
];
