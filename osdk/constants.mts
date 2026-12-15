export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ner" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nigermarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Ner" as const;
export const ONTOLOGY_DISPLAY_NAME = "Niger Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Republic of Niger public-procurement compliance, company registration, tax identification, and statutory sanction tracking under ARCOP, OHADA RCCM, and the Code des marchés publics." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/niger-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegulation": "regulationId",
  "MarketEntryEntity": "entityId",
  "ProcurementContract": "contractId",
  "SanctionRecord": "sanctionId",
  "InvestmentGuichet": "guichetId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "impose-arcop-sanction": {
    "objectType": "SanctionRecord",
    "primaryKey": "sanctionId"
  },
  "award-procurement-contract": {
    "objectType": "ProcurementContract",
    "primaryKey": "contractId"
  },
  "submit-investment-guichet": {
    "objectType": "InvestmentGuichet",
    "primaryKey": "guichetId"
  },
  "update-entity-compliance-status": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
