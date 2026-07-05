// config/catalogData.ts

export interface WmiRecord {
  make: string;
  country: string;
  region: string;
  continent: string; 
  wmiCode: string;   
}

export interface PopularModelRecord {
  model: string;
  type: string;
}

export interface PseoDatabaseSchema {
  wmi: Record<string, WmiRecord>;
  popularModels: PopularModelRecord[];
}

export const pseoDatabase: PseoDatabaseSchema = {
  wmi: {
    // ==========================================
    // --- NORTH AMERICA (US, Canada, Mexico) ---
    // ==========================================
    "5td": { make: "Toyota USA", country: "United States", region: "North America", continent: "North America", wmiCode: "5td" },
    "1ft": { make: "Ford Truck", country: "United States", region: "North America", continent: "North America", wmiCode: "1ft" },
    "1fm": { make: "Ford Motor Company", country: "United States", region: "North America", continent: "North America", wmiCode: "1fm" },
    "1g1": { make: "Chevrolet", country: "United States", region: "North America", continent: "North America", wmiCode: "1g1" },
    "1gc": { make: "Chevrolet Truck", country: "United States", region: "North America", continent: "North America", wmiCode: "1gc" },
    "1g6": { make: "Cadillac", country: "United States", region: "North America", continent: "North America", wmiCode: "1g6" },
    "1hg": { make: "Honda USA", country: "United States", region: "North America", continent: "North America", wmiCode: "1hg" },
    "4jg": { make: "Mercedes-Benz USA", country: "United States", region: "North America", continent: "North America", wmiCode: "4jg" },
    "5yf": { make: "Tesla Inc.", country: "United States", region: "North America", continent: "North America", wmiCode: "5yf" },
    "1c3": { make: "Chrysler", country: "United States", region: "North America", continent: "North America", wmiCode: "1c3" },
    "1n4": { make: "Nissan USA", country: "United States", region: "North America", continent: "North America", wmiCode: "1n4" },
    
    "2ft": { make: "Ford Canada", country: "Canada", region: "North America", continent: "North America", wmiCode: "2ft" },
    "2g1": { make: "Chevrolet Canada", country: "Canada", region: "North America", continent: "North America", wmiCode: "2g1" },
    "2hg": { make: "Honda Canada", country: "Canada", region: "North America", continent: "North America", wmiCode: "2hg" },
    "2hk": { make: "Hyundai Canada", country: "Canada", region: "North America", continent: "North America", wmiCode: "2hk" },

    "3ft": { make: "Ford Mexico", country: "Mexico", region: "North America", continent: "North America", wmiCode: "3ft" },
    "3g1": { make: "Chevrolet Mexico", country: "Mexico", region: "North America", continent: "North America", wmiCode: "3g1" },
    "3vw": { make: "Volkswagen Mexico", country: "Mexico", region: "North America", continent: "North America", wmiCode: "3vw" },
    "3n1": { make: "Nissan Mexico", country: "Mexico", region: "North America", continent: "North America", wmiCode: "3n1" },

    // ==========================================
    // --- EUROPE (Germany, UK, Italy, etc.) ---
    // ==========================================
    // Germany
    "wba": { make: "BMW", country: "Germany", region: "Europe", continent: "Europe", wmiCode: "wba" },
    "wbs": { make: "BMW M GmbH", country: "Germany", region: "Europe", continent: "Europe", wmiCode: "wbs" },
    "wdd": { make: "Mercedes-Benz", country: "Germany", region: "Europe", continent: "Europe", wmiCode: "wdd" },
    "wdb": { make: "Mercedes-Benz (Classic)", country: "Germany", region: "Europe", continent: "Europe", wmiCode: "wdb" },
    "wvw": { make: "Volkswagen", country: "Germany", region: "Europe", continent: "Europe", wmiCode: "wvw" },
    "wau": { make: "Audi", country: "Germany", region: "Europe", continent: "Europe", wmiCode: "wau" },
    "wp0": { make: "Porsche", country: "Germany", region: "Europe", continent: "Europe", wmiCode: "wp0" },
    "w0l": { make: "Opel", country: "Germany", region: "Europe", continent: "Europe", wmiCode: "w0l" },
    
    // United Kingdom
    "sal": { make: "Land Rover", country: "United Kingdom", region: "Europe", continent: "Europe", wmiCode: "sal" },
    "sad": { make: "Jaguar", country: "United Kingdom", region: "Europe", continent: "Europe", wmiCode: "sad" },
    "sbm": { make: "McLaren", country: "United Kingdom", region: "Europe", continent: "Europe", wmiCode: "sbm" },
    
    // Italy
    "zfa": { make: "Fiat", country: "Italy", region: "Europe", continent: "Europe", wmiCode: "zfa" },
    "zff": { make: "Ferrari", country: "Italy", region: "Europe", continent: "Europe", wmiCode: "zff" },
    "zar": { make: "Alfa Romeo", country: "Italy", region: "Europe", continent: "Europe", wmiCode: "zar" },
    "zhw": { make: "Lamborghini", country: "Italy", region: "Europe", continent: "Europe", wmiCode: "zhw" },
    
    // France
    "vf1": { make: "Renault", country: "France", region: "Europe", continent: "Europe", wmiCode: "vf1" },
    "vf3": { make: "Peugeot", country: "France", region: "Europe", continent: "Europe", wmiCode: "vf3" },
    "vf7": { make: "Citroën", country: "France", region: "Europe", continent: "Europe", wmiCode: "vf7" },
    
    // Sweden & Others
    "yv1": { make: "Volvo", country: "Sweden", region: "Europe", continent: "Europe", wmiCode: "yv1" },
    "tmb": { make: "Škoda", country: "Czech Republic", region: "Europe", continent: "Europe", wmiCode: "tmb" },
    "vss": { make: "SEAT", country: "Spain", region: "Europe", continent: "Europe", wmiCode: "vss" },

    // ==========================================
    // --- ASIA (Japan, South Korea, China, India) --
    // ==========================================
    // Japan
    "jtd": { make: "Toyota", country: "Japan", region: "Asia", continent: "Asia", wmiCode: "jtd" },
    "jhm": { make: "Honda", country: "Japan", region: "Asia", continent: "Asia", wmiCode: "jhm" },
    "jn1": { make: "Nissan", country: "Japan", region: "Asia", continent: "Asia", wmiCode: "jn1" },
    "jm1": { make: "Mazda", country: "Japan", region: "Asia", continent: "Asia", wmiCode: "jm1" },
    "jf1": { make: "Subaru", country: "Japan", region: "Asia", continent: "Asia", wmiCode: "jf1" },
    "jmb": { make: "Mitsubishi", country: "Japan", region: "Asia", continent: "Asia", wmiCode: "jmb" },
    "js1": { make: "Suzuki", country: "Japan", region: "Asia", continent: "Asia", wmiCode: "js1" },
    
    // South Korea
    "kmh": { make: "Hyundai", country: "South Korea", region: "Asia", continent: "Asia", wmiCode: "kmh" },
    "kna": { make: "Kia", country: "South Korea", region: "Asia", continent: "Asia", wmiCode: "kna" },
    
    // China
    "lby": { make: "BYD Auto", country: "China", region: "Asia", continent: "Asia", wmiCode: "lby" },
    "lgh": { make: "Geely Auto", country: "China", region: "Asia", continent: "Asia", wmiCode: "lgh" },
    "lft": { make: "Chery", country: "China", region: "Asia", continent: "Asia", wmiCode: "lft" },
    "lsv": { make: "SAIC Volkswagen", country: "China", region: "Asia", continent: "Asia", wmiCode: "lsv" },
    
    // India
    "ma3": { make: "Maruti Suzuki", country: "India", region: "Asia", continent: "Asia", wmiCode: "ma3" },
    "mat": { make: "Tata Motors", country: "India", region: "Asia", continent: "Asia", wmiCode: "mat" },
    "mah": { make: "Mahindra", country: "India", region: "Asia", continent: "Asia", wmiCode: "mah" }
  },

  popularModels: [
    { model: "Highlander", type: "SUV" },
    { model: "Sienna", type: "Minivan" },
    { model: "F-150", type: "Truck" },
    { model: "Silverado", type: "Truck" },
    { model: "Model 3", type: "Sedan" },
    { model: "Civic", type: "Sedan" },
    { model: "Camry", type: "Sedan" },
    { model: "328i", type: "Sedan" },
    { model: "Golf", type: "Hatchback" },
    { model: "E-Class", type: "Sedan" },
    { model: "911-Carrera", type: "Coupe" },
    { model: "Sportage", type: "SUV" },
    { model: "Atto-3", type: "EV Crossover" }
  ]
};

// Standard ISO 3779 Year code mapper for 10th VIN position
export const vinYearMap: Record<string, number> = {
  A: 2010, B: 2011, C: 2012, D: 2013, E: 2014, F: 2015, G: 2016, H: 2017,
  J: 2018, K: 2019, L: 2020, M: 2021, N: 2022, P: 2023, R: 2024, S: 2025, T: 2026
};
