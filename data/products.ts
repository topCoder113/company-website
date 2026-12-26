export const productCategories = [
  { value: "all", label: "All" },
  { value: "diagnostic", label: "Diagnostic" },
  { value: "laboratory", label: "Laboratory" },
  { value: "hospital_furniture", label: "Hospital Furniture" },
  { value: "surgical_sterilization", label: "Surgical & Sterilization Equipment" },
  { value: "biomedical_accessories", label: "Biomedical Accessories" },
  { value: "imaging", label: "Imaging Equipment" },
  { value: "dental", label: "Dental" },
  { value: "orthopaedic_rehabilitation", label: "Orthopaedic & Rehabilitation" },
  { value: "consumables", label: "Consumables" },
  { value: "miscellaneous", label: "Miscellaneous" },
];

export type Product = {
  name: string;
  description: string;
  category: string;
};

export const equipmentProducts: Product[] = [
  {
    category: "diagnostic",
    name: "Stethoscope — Precision Series",
    description: "Dual-head acoustic stethoscope for clear cardiac and respiratory auscultation.",
  },
  {
    category: "diagnostic",
    name: "Digital BP Monitor",
    description: "Automatic blood pressure monitor with irregular heartbeat detection.",
  },
  {
    category: "diagnostic",
    name: "Pulse Oximeter",
    description: "Fingertip oximeter for fast SpO2 and pulse-rate readings at the bedside.",
  },
  {
    category: "laboratory",
    name: "Hematology Analyzer",
    description: "Automated blood-count analyzer with rapid, repeatable results.",
  },
  {
    category: "laboratory",
    name: "Centrifuge — Bench Model",
    description: "Compact centrifuge for sample separation in routine lab workflows.",
  },
  {
    category: "laboratory",
    name: "Biochemistry Analyzer",
    description: "Multi-parameter analyzer built for high-throughput diagnostic labs.",
  },
  {
    category: "surgical",
    name: "Patient Monitor — ICU Grade",
    description: "Multi-parameter monitor tracking vitals for critical-care patients.",
  },
  {
    category: "surgical",
    name: "Ventilator — ICU Series",
    description: "Life-support ventilator with adjustable modes for critical care units.",
  },
  {
    category: "surgical",
    name: "Surgical Instrument Set",
    description: "Sterilizable instrument kit for general surgical procedures.",
  },
];

export const productCategoryLabels: Record<string, string> = Object.fromEntries(
  productCategories
    .filter(({ value }) => value !== "all")
    .map(({ value, label }) => [value, label]),
);

productCategoryLabels.surgical = "Surgical & ICU";
