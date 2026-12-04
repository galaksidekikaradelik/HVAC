export const CATEGORY_FILTER_CONFIG = {
  kompressorlar: [
    {
      key: "brand",
      label: "Marka",
      type: "checkbox",
      options: ["Danfoss", "Copeland", "Bitzer", "Mitsubishi"],
    },
    {
      key: "compressorType",
      label: "Kompressor tipi",
      type: "checkbox",
      options: ["Scroll", "Rotary", "Pistonlu", "Vintli"],
    },
    {
      key: "refrigerant",
      label: "Soyuducu qaz",
      type: "checkbox",
      options: ["R32", "R410A", "R404A", "R134a"],
    },
  ],

  "soyuducu-kontur-komponentleri": [
    {
      key: "brand",
      label: "Marka",
      type: "checkbox",
      options: [],
    },
    {
      key: "componentType",
      label: "Komponent tipi",
      type: "checkbox",
      options: [],
    },
  ],

  "elektron-kartlar-elektrik-hisseleri": [
    {
      key: "brand",
      label: "Marka",
      type: "checkbox",
      options: [],
    },
    {
      key: "voltage",
      label: "Gərginlik",
      type: "checkbox",
      options: [],
    },
  ],

  "fanlar-ve-muherrikler": [
    {
      key: "brand",
      label: "Marka",
      type: "checkbox",
      options: [],
    },
    {
      key: "motorType",
      label: "Motor tipi",
      type: "checkbox",
      options: [],
    },
  ],

  "sensorlar-ve-avtomatika": [
    {
      key: "brand",
      label: "Marka",
      type: "checkbox",
      options: [],
    },
    {
      key: "sensorType",
      label: "Sensor tipi",
      type: "checkbox",
      options: [],
    },
  ],

  "istilik-mubadile-aparatlari": [
    {
      key: "type",
      label: "Tip",
      type: "checkbox",
      options: [],
    },
    {
      key: "material",
      label: "Material",
      type: "checkbox",
      options: [],
    },
  ],
};