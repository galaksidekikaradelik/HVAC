
const PCB_TYPES = [
  "Main PCB",
  "Inverter PCB",
  "Power PCB",
  "Display PCB",
  "Communication PCB",
  "Noise Filter PCB",
  "Fan Control PCB",
  "Compressor Control PCB",
  "Expansion PCB",
  "Interface PCB",
  "Receiver Board",
  "Ignition Board",
  "SMPS Board",
  "PFC Board",
];

const POWER_MODULE_TYPES = [
  "IPM modulu",
  "IGBT modulu",
  "Diod körpüsü",
  "Tiristor",
  "Şok bobini",
  "EMI/RFI filter",
];

const RELAY_TYPES = [
  "Kontaktor",
  "Rele",
  "Termik rele",
  "Overload qoruyucu",
  "Faza nəzarət relesi",
  "Zaman relesi",
  "SSR rele",
];

const PROTECTION_TYPES = [
  "Sığorta",
  "Termik sığorta",
  "MCB avtomat",
];

const POWER_SUPPLY_TYPES = [
  "Transformator",
  "Qida bloku",
];

const HEATER_TYPES = [
  "Karter qızdırıcısı",
  "Defrost qızdırıcısı",
  "Drenaj qızdırıcısı",
];

const CABLE_TYPES = [
  "Kabel dəsti",
  "Konnektor",
  "Terminal bloku",
];

const CAPACITOR_TYPES = ["Kondensator"];

const DYNAMIC_FILTER_CONFIG = {
  pcb: [
    {
      key: "pcbType",
      label: "Kartın funksiyası",
      options: [
        "Main Control",
        "Inverter Control",
        "Power Supply",
        "Display",
        "Communication",
        "Fan Control",
        "Compressor Control",
      ],
    },
    {
      key: "speedType",
      label: "İdarəetmə tipi",
      options: ["Inverter", "Fixed Speed", "Universal"],
    },
    {
      key: "boardRevision",
      label: "Kart reviziyası",
      options: ["Rev. A", "Rev. B", "Rev. C", "Rev. D"],
    },
    {
      key: "programmedState",
      label: "Proqram vəziyyəti",
      options: ["Proqramlaşdırılmış", "Proqramlaşdırılmamış"],
    },
    {
      key: "communicationProtocol",
      label: "Kommunikasiya protokolu",
      options: ["RS485", "Modbus", "CAN", "UART", "Xüsusi protokol"],
    },
  ],

  powerModule: [
    {
      key: "ratedCurrent",
      label: "Nominal cərəyan",
      options: ["10A", "20A", "30A", "40A", "50A", "75A", "100A"],
    },
    {
      key: "blockingVoltage",
      label: "Bloklama gərginliyi",
      options: ["300V", "600V", "650V", "1200V", "1700V"],
    },
    {
      key: "moduleConfiguration",
      label: "Modul konfiqurasiyası",
      options: ["Single", "Half Bridge", "Full Bridge", "Six Pack"],
    },
    {
      key: "packageType",
      label: "Korpus tipi",
      options: ["DIP", "SIP", "TO-220", "TO-247", "Module"],
    },
    {
      key: "pinCount",
      label: "Pin sayı",
      options: ["3", "5", "7", "9", "12", "15", "20", "25"],
    },
  ],

  capacitor: [
    {
      key: "capacitorType",
      label: "Kondensator tipi",
      options: ["Start", "Run", "Dual Run", "DC-Link"],
    },
    {
      key: "capacitance",
      label: "Tutum",
      options: [
        "1–5 µF",
        "6–10 µF",
        "11–20 µF",
        "21–30 µF",
        "31–50 µF",
        "51–80 µF",
        "81–100 µF",
        "100+ µF",
      ],
    },
    {
      key: "capacitorVoltage",
      label: "Nominal gərginlik",
      options: ["250V", "370V", "400V", "440V", "450V", "500V", "600V"],
    },
    {
      key: "tolerance",
      label: "Tolerantlıq",
      options: ["±3%", "±5%", "±10%"],
    },
    {
      key: "terminalType",
      label: "Terminal tipi",
      options: ["Faston", "Bolt", "Wire", "PCB"],
    },
  ],

  relay: [
    {
      key: "ratedCurrent",
      label: "Nominal cərəyan",
      options: ["5A", "10A", "16A", "20A", "25A", "32A", "40A", "50A"],
    },
    {
      key: "coilVoltage",
      label: "Bobin gərginliyi",
      options: ["12V", "24V", "48V", "110V", "220V", "230V", "380V"],
    },
    {
      key: "coilType",
      label: "Bobin cərəyanı",
      options: ["AC", "DC"],
    },
    {
      key: "poleCount",
      label: "Qütblərin sayı",
      options: ["1P", "2P", "3P", "4P"],
    },
    {
      key: "contactConfiguration",
      label: "Kontakt konfiqurasiyası",
      options: ["NO", "NC", "NO + NC"],
    },
    {
      key: "mountingType",
      label: "Montaj tipi",
      options: ["DIN Rail", "Panel", "PCB"],
    },
  ],

  protection: [
    {
      key: "ratedCurrent",
      label: "Nominal cərəyan",
      options: ["1A", "2A", "5A", "10A", "16A", "20A", "25A", "32A", "40A"],
    },
    {
      key: "tripCurve",
      label: "Açma xarakteristikası",
      options: ["B", "C", "D", "K", "Z"],
    },
    {
      key: "poleCount",
      label: "Qütblərin sayı",
      options: ["1P", "2P", "3P", "4P"],
    },
    {
      key: "resetType",
      label: "Reset tipi",
      options: ["Manual", "Automatic", "Non-resettable"],
    },
    {
      key: "fuseType",
      label: "Sığorta tipi",
      options: ["Fast Acting", "Slow Blow", "Thermal"],
    },
  ],

  powerSupply: [
    {
      key: "inputVoltage",
      label: "Giriş gərginliyi",
      options: ["12V", "24V", "110V", "220V", "230V", "380V"],
    },
    {
      key: "outputVoltage",
      label: "Çıxış gərginliyi",
      options: ["5V", "12V", "15V", "24V", "48V"],
    },
    {
      key: "outputCurrent",
      label: "Çıxış cərəyanı",
      options: ["1A", "2A", "3A", "5A", "10A", "20A"],
    },
    {
      key: "outputType",
      label: "Çıxış tipi",
      options: ["AC", "DC"],
    },
    {
      key: "powerRating",
      label: "Güc",
      options: ["10W", "25W", "50W", "75W", "100W", "150W", "250W"],
    },
    {
      key: "mountingType",
      label: "Montaj tipi",
      options: ["DIN Rail", "PCB", "Panel"],
    },
  ],

  heater: [
    {
      key: "heaterPower",
      label: "Güc",
      options: ["25W", "50W", "75W", "100W", "150W", "200W", "300W", "500W"],
    },
    {
      key: "heaterVoltage",
      label: "İşçi gərginlik",
      options: ["12V", "24V", "110V", "220V", "230V", "380V"],
    },
    {
      key: "heaterLength",
      label: "Uzunluq",
      options: ["100 mm", "200 mm", "300 mm", "500 mm", "1000 mm"],
    },
    {
      key: "heaterDiameter",
      label: "Diametr",
      options: ["6 mm", "8 mm", "10 mm", "12 mm", "16 mm"],
    },
    {
      key: "mountingType",
      label: "Montaj tipi",
      options: ["Surface", "Immersion", "Wrap-around", "Internal"],
    },
  ],

  cable: [
    {
      key: "pinCount",
      label: "Pin sayı",
      options: ["2", "3", "4", "5", "6", "8", "10", "12", "16", "20"],
    },
    {
      key: "wireCount",
      label: "Naqil sayı",
      options: ["2", "3", "4", "5", "6", "8", "10", "12"],
    },
    {
      key: "wireCrossSection",
      label: "Naqil kəsiyi",
      options: ["0.5 mm²", "0.75 mm²", "1.0 mm²", "1.5 mm²", "2.5 mm²", "4 mm²"],
    },
    {
      key: "cableLength",
      label: "Kabel uzunluğu",
      options: ["10 cm", "20 cm", "50 cm", "1 m", "2 m", "5 m"],
    },
    {
      key: "connectorGender",
      label: "Konnektor tipi",
      options: ["Male", "Female", "Male-Female"],
    },
    {
      key: "connectorPitch",
      label: "Konnektor addımı",
      options: ["2.0 mm", "2.5 mm", "3.5 mm", "5.0 mm"],
    },
  ],
};

function getProductFamilies(selectedTypes) {
  const families = [];

  if (selectedTypes.some((type) => PCB_TYPES.includes(type))) {
    families.push("pcb");
  }

  if (selectedTypes.some((type) => POWER_MODULE_TYPES.includes(type))) {
    families.push("powerModule");
  }

  if (selectedTypes.some((type) => RELAY_TYPES.includes(type))) {
    families.push("relay");
  }

  if (selectedTypes.some((type) => PROTECTION_TYPES.includes(type))) {
    families.push("protection");
  }

  if (selectedTypes.some((type) => POWER_SUPPLY_TYPES.includes(type))) {
    families.push("powerSupply");
  }

  if (selectedTypes.some((type) => HEATER_TYPES.includes(type))) {
    families.push("heater");
  }

  if (selectedTypes.some((type) => CABLE_TYPES.includes(type))) {
    families.push("cable");
  }

  if (selectedTypes.some((type) => CAPACITOR_TYPES.includes(type))) {
    families.push("capacitor");
  }

  return families;
}

export function getDynamicFilterGroups(selectedTypes = []) {
  const families = getProductFamilies(selectedTypes);
  const groups = families.flatMap(
    (family) => DYNAMIC_FILTER_CONFIG[family] || []
  );

  // Eyni filter birdən çox məhsul tipində varsa,
  // onu yalnız bir dəfə göstər.
  const uniqueGroups = new Map();

  groups.forEach((group) => {
    uniqueGroups.set(group.key, group);
  });

  return Array.from(uniqueGroups.values()).map((group) => ({
    ...group,
    type: "checkbox",
  }));
}
