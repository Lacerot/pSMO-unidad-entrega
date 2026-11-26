export type AnalyticsOrderCategory = "Kits UI" | "Plantillas" | "SaaS";

export interface AnalyticsOrder {
  id: number;
  name: string;
  category: AnalyticsOrderCategory;
  country: string;
  cr: string;
  value: string;
}

export interface TableFiveProps {
  data?: AnalyticsOrder[];
  className?: string;
}