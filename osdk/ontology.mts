import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-ner under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcurementRegulation = defineObject({
  apiName: "ProcurementRegulation",
  displayName: "Procurement Regulation",
  pluralDisplayName: "Procurement Regulations",
  description: "A statutory instrument governing public procurement in Niger, including the Code des marchés publics, UEMOA directives, and ARCOP regulatory acts.",
  primaryKeyPropertyApiName: "regulationId",
  titlePropertyApiName: "regulationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regulationId: str(),
    officialTitle: str(),
    issuingAuthority: str(),
    effectiveDate: ts(),
    amendmentCount: int(),
    isCurrentlyInForce: bool(),
    contractId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryEntity = defineObject({
  apiName: "MarketEntryEntity",
  displayName: "Market-Entry Entity",
  pluralDisplayName: "Market-Entry Entitys",
  description: "A business or organization registered in Niger seeking to participate in public procurement, tracked via RCCM and NIF identifiers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    rccmNumber: str(),
    nifNumber: str(),
    registrationDate: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementContract = defineObject({
  apiName: "ProcurementContract",
  displayName: "Procurement Contract",
  pluralDisplayName: "Procurement Contracts",
  description: "A public-sector procurement contract awarded under the Code des marchés publics, linking an entity to a regulatory framework.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractTitle: str(),
    awardedAmountFcfa: dbl(),
    awardDate: ts(),
    isArchived: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSanctionRecord = defineObject({
  apiName: "SanctionRecord",
  displayName: "Sanction Record",
  pluralDisplayName: "Sanction Records",
  description: "An ARCOP sanction imposed on an entity for non-payment or procurement irregularities, with pecuniary and exclusion dimensions.",
  primaryKeyPropertyApiName: "sanctionId",
  titlePropertyApiName: "sanctionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sanctionId: str(),
    pecuniaryAmountFcfa: dbl(),
    exclusionYears: int(),
    imposedDate: ts(),
    isAppealable: bool(),
    entityId: str(),
    regulationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvestmentGuichet = defineObject({
  apiName: "InvestmentGuichet",
  displayName: "Investment Guichet",
  pluralDisplayName: "Investment Guichets",
  description: "An investment registration or support record filed through ANPIPS (Agence Nigérienne pour la Promotion des Investissements Privés).",
  primaryKeyPropertyApiName: "guichetId",
  titlePropertyApiName: "guichetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    guichetId: str(),
    projectName: str(),
    investmentAmountFcfa: dbl(),
    submissionDate: ts(),
    isApproved: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHoldsContract = defineLink({
  apiName: "entityHoldsContract",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "contracts",
      displayName: "contracts",
      pluralDisplayName: "contracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementContract,
    metadata: {
      apiName: "awardingEntity",
      displayName: "awardingEntity",
      pluralDisplayName: "awardingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntitySubjectToSanction = defineLink({
  apiName: "entitySubjectToSanction",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "sanctions",
      displayName: "sanctions",
      pluralDisplayName: "sanctions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionRecord,
    metadata: {
      apiName: "sanctionedEntity",
      displayName: "sanctionedEntity",
      pluralDisplayName: "sanctionedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractGovernedByRegulation = defineLink({
  apiName: "contractGovernedByRegulation",
  one: {
    object: objProcurementContract,
    metadata: {
      apiName: "governingRegulations",
      displayName: "governingRegulations",
      pluralDisplayName: "governingRegulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "governedContracts",
      displayName: "governedContracts",
      pluralDisplayName: "governedContracts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const linkEntityFiledGuichet = defineLink({
  apiName: "entityFiledGuichet",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "guichets",
      displayName: "guichets",
      pluralDisplayName: "guichets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvestmentGuichet,
    metadata: {
      apiName: "filingEntity",
      displayName: "filingEntity",
      pluralDisplayName: "filingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulationEnforcesSanction = defineLink({
  apiName: "regulationEnforcesSanction",
  one: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "enforcedSanctions",
      displayName: "enforcedSanctions",
      pluralDisplayName: "enforcedSanctions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionRecord,
    metadata: {
      apiName: "enforcingRegulation",
      displayName: "enforcingRegulation",
      pluralDisplayName: "enforcingRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regulationId",
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Create a new market-entry entity record with RCCM and NIF identifiers for participation in Niger public procurement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    rccmNumber: reqStr(),
    nifNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionImposeArcopSanction = defineCreateObjectAction({
  objectType: objSanctionRecord,
  apiName: "impose-arcop-sanction",
  displayName: "Impose ARCOP Sanction",
  description: "Record a new ARCOP sanction with pecuniary amount and exclusion period against a sanctioned entity.",
  status: "active",
  parameterConfiguration: {
    sanctionId: reqStr(),
    pecuniaryAmountFcfa: reqDbl(),
    exclusionYears: reqInt(),
    imposedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAwardProcurementContract = defineCreateObjectAction({
  objectType: objProcurementContract,
  apiName: "award-procurement-contract",
  displayName: "Award Procurement Contract",
  description: "Create a new procurement contract record linking an awarded entity to the governing regulatory framework.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    contractTitle: reqStr(),
    awardedAmountFcfa: reqDbl(),
    awardDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitInvestmentGuichet = defineCreateObjectAction({
  objectType: objInvestmentGuichet,
  apiName: "submit-investment-guichet",
  displayName: "Submit Investment Guichet",
  description: "File a new investment application through the ANPIPS guichet unique for a market-entry entity.",
  status: "active",
  parameterConfiguration: {
    guichetId: reqStr(),
    projectName: reqStr(),
    investmentAmountFcfa: reqDbl(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateEntityComplianceStatus = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "update-entity-compliance-status",
  displayName: "Update Entity Compliance Status",
  description: "Toggle the compliance flag on a market-entry entity based on current sanction and regulatory standing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    rccmNumber: reqStr(),
    nifNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
