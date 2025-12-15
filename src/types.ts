export type PrivacyDeclaration = {
  name: string;
  data_categories: string[];
  data_use: string;
  data_subjects: string[];
};

export type System = {
  fides_key: string;
  name: string;
  description: string;
  system_type: string;
  system_dependencies: string[];
  privacy_declarations: PrivacyDeclaration[];
};

export type SystemsGroup = { label: string; systems: System[] };

export const GroupBy = {
  Type: "Type",
  DataUse: "DataUse",
} as const;

export type GroupBy = (typeof GroupBy)[keyof typeof GroupBy];
