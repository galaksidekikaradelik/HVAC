export const CATEGORY_FILTER_CONFIG = {
  kompressorlar: [
    {
      key: "compressorType",
      label: "Kompressor tipi",
      type: "checkbox",
      options: ["Scroll", "Rotary", "Pistonlu", "Vintli", "Mərkəzdənqaçma"],
    },
    
    {
      key: "brand",
      label: "Marka",
      type: "checkbox",
      options: ["Bitzer", "Copeland", "Daikin", "Danfoss", "GMCC", "Gree", "Hitachi", "LG", "Mitsubishi Electric", "Mitsubishi Heavy Industries", "Panasonic", "Samsung", "Toshiba"],
    },
    
    {
      key: "refrigerant",
      label: "Soyuducu agent",
      type: "checkbox",
      options: ["R22", "R32", "R134a", "R290", "R404A", "R407C", "R410A", "R448A", "R449A", "R507A", "R600a", "R744 (CO2)"],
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