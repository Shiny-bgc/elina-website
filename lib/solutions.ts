export type Solution = {
  slug: string;
  category: "Manufacturing" | "Equipment" | "Design" | "Tableware" | "Sectors";
  title: string;
  summary: string;
  image: string;
  points: string[];
};

export const solutions: Solution[] = [
  { slug: "factory-infrastructure", category: "Manufacturing", title: "Factory & Infrastructure", summary: "Explore the production processes behind professional kitchen equipment.", image: "canopy", points: ["Production planning", "Stainless steel equipment", "Project-specific requirements"] },
  { slug: "cnc-manufacturing", category: "Manufacturing", title: "CNC Manufacturing", summary: "Precision manufacturing for equipment designed around your kitchen.", image: "fabrication", points: ["Component planning", "Precision cutting", "Custom dimensions"] },
  { slug: "laser-welding", category: "Manufacturing", title: "Laser Welding", summary: "Explore welding and finishing options for stainless steel assemblies.", image: "welding", points: ["Joint requirements", "Surface finishing", "Assembly coordination"] },
  { slug: "fabrication", category: "Manufacturing", title: "Stainless Steel Fabrication", summary: "Custom fabrication for demanding commercial kitchen environments.", image: "fabrication", points: ["Work surfaces", "Storage and shelving", "Bespoke assemblies"] },
  { slug: "custom-equipment", category: "Equipment", title: "Custom-built Equipment", summary: "Equipment tailored to the dimensions and workflow of your project.", image: "canopy", points: ["Made-to-fit equipment", "Workstations", "Project coordination"] },
  { slug: "imported-equipment", category: "Equipment", title: "Imported Equipment", summary: "Specify internationally sourced equipment alongside custom-made kitchen systems.", image: "commercial", points: ["Cooking equipment", "Preparation equipment", "Equipment selection"] },
  { slug: "bought-out-equipment", category: "Equipment", title: "Bought-out Equipment", summary: "Coordinate selected cooking, preparation, refrigeration and dishwashing equipment within a complete kitchen plan.", image: "counter", points: ["Equipment sourcing", "Technical specification review", "Dishwashing and warewashing", "Layout coordination"] },
  { slug: "bar-equipment", category: "Equipment", title: "Commercial Bar Equipment", summary: "Plan bar equipment and service stations around your beverage operation.", image: "counter", points: ["Bar workstations", "Beverage service", "Counter layout"] },
  { slug: "tableware", category: "Tableware", title: "Crockery, Cutlery & Glassware", summary: "Tableware selections for hospitality and food service operations.", image: "counter", points: ["Crockery", "Cutlery", "Glassware"] },
  { slug: "kitchen-design", category: "Design", title: "Kitchen Design & MEP", summary: "From workflow planning to coordinated layouts and service requirements.", image: "commercial", points: ["Kitchen planning", "2D and 3D layouts", "MEP coordination", "Equipment placement"] },
  { slug: "hospitality", category: "Sectors", title: "Hotels & Resorts", summary: "Kitchen solutions for hospitality operations and guest-facing food service.", image: "counter", points: ["Production kitchens", "Service areas", "Multiple food outlets"] },
  { slug: "corporate", category: "Sectors", title: "Corporate Kitchens", summary: "Plan efficient food service spaces for workplace dining.", image: "commercial", points: ["Staff dining", "Food preparation", "Service counters"] },
  { slug: "institutional", category: "Sectors", title: "Institutional Kitchens", summary: "Equipment and planning for institutional food service environments.", image: "canopy", points: ["Bulk preparation", "Workflow planning", "Equipment coordination"] },
  { slug: "residential", category: "Sectors", title: "Residential Kitchens", summary: "Explore premium kitchen equipment for residential spaces.", image: "kitchen", points: ["Space planning", "Equipment selection", "Finishes and dimensions"] },
];
