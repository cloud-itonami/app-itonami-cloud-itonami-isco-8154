import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFabricProcessingBatch = defineObject({
  apiName: "FabricProcessingBatch",
  displayName: "Fabric Processing Batch",
  pluralDisplayName: "Fabric Processing Batchs",
  description: "A single batch of fabric undergoing bleaching, dyeing, or cleaning operations tracked through the full lifecycle.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    fabricType: str(),
    targetConcentrationCeiling: dbl(),
    measuredConcentration: dbl(),
    processTemperatureMin: dbl(),
    processTemperatureMax: dbl(),
    measuredTemperature: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChemicalConcentrationReading = defineObject({
  apiName: "ChemicalConcentrationReading",
  displayName: "Chemical Concentration Reading",
  pluralDisplayName: "Chemical Concentration Readings",
  description: "A single telemetry measurement of chemical concentration in the processing bath.",
  primaryKeyPropertyApiName: "readingId",
  titlePropertyApiName: "readingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    readingId: str(),
    chemicalSubstance: str(),
    concentrationValue: dbl(),
    measuredAt: ts(),
    exceedsCeiling: bool(),
    sensorId: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessTemperatureReading = defineObject({
  apiName: "ProcessTemperatureReading",
  displayName: "Process Temperature Reading",
  pluralDisplayName: "Process Temperature Readings",
  description: "A single telemetry measurement of process temperature within the safety envelope.",
  primaryKeyPropertyApiName: "readingId",
  titlePropertyApiName: "readingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    readingId: str(),
    temperatureValue: dbl(),
    measuredAt: ts(),
    withinEnvelope: bool(),
    sensorId: str(),
    envelopeBandId: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The output of the FabricProcessingGovernor for a given batch, encoding approve, hold, or escalate outcomes.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    confidenceScore: dbl(),
    invariantViolations: int(),
    requiresHumanSignoff: bool(),
    decidedAt: ts(),
    governorNodeId: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHumanApprovalRecord = defineObject({
  apiName: "HumanApprovalRecord",
  displayName: "Human Approval Record",
  pluralDisplayName: "Human Approval Records",
  description: "An audit-ledger entry recording a human sign-off on a governance decision requiring escalation.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    approverId: str(),
    approvalStatus: str(),
    approvalRationale: str(),
    approvedAt: ts(),
    escalationTrigger: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyEnvelopeBand = defineObject({
  apiName: "SafetyEnvelopeBand",
  displayName: "Safety Envelope Band",
  pluralDisplayName: "Safety Envelope Bands",
  description: "A registered process-temperature safety band defining acceptable min/max ranges for a fabric processing operation.",
  primaryKeyPropertyApiName: "bandId",
  titlePropertyApiName: "bandId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bandId: str(),
    bandName: str(),
    minTemperature: dbl(),
    maxTemperature: dbl(),
    applicableFabricType: str(),
    isActive: bool(),
    readingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchHasConcentrationReading = defineLink({
  apiName: "batchHasConcentrationReading",
  one: {
    object: objFabricProcessingBatch,
    metadata: {
      apiName: "concentrationReadings",
      displayName: "concentrationReadings",
      pluralDisplayName: "concentrationReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChemicalConcentrationReading,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasTemperatureReading = defineLink({
  apiName: "batchHasTemperatureReading",
  one: {
    object: objFabricProcessingBatch,
    metadata: {
      apiName: "temperatureReadings",
      displayName: "temperatureReadings",
      pluralDisplayName: "temperatureReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessTemperatureReading,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasGovernanceDecision = defineLink({
  apiName: "batchHasGovernanceDecision",
  one: {
    object: objFabricProcessingBatch,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkGovernanceDecisionRequiresApproval = defineLink({
  apiName: "governanceDecisionRequiresApproval",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "approvalRecords",
      displayName: "approvalRecords",
      pluralDisplayName: "approvalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHumanApprovalRecord,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkTemperatureReadingCheckedAgainstBand = defineLink({
  apiName: "temperatureReadingCheckedAgainstBand",
  one: {
    object: objProcessTemperatureReading,
    metadata: {
      apiName: "checkedBands",
      displayName: "checkedBands",
      pluralDisplayName: "checkedBands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyEnvelopeBand,
    metadata: {
      apiName: "sourceReading",
      displayName: "sourceReading",
      pluralDisplayName: "sourceReading",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "readingId",
});

export const actionRegisterConcentrationCeiling = defineCreateObjectAction({
  objectType: objFabricProcessingBatch,
  apiName: "register-concentration-ceiling",
  displayName: "Register Concentration Ceiling",
  description: "Registers or updates the chemical-concentration ceiling for a fabric processing batch. This is a hard invariant — measured, not judged.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    fabricType: reqStr(),
    targetConcentrationCeiling: reqDbl(),
    measuredConcentration: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordConcentrationReading = defineCreateObjectAction({
  objectType: objChemicalConcentrationReading,
  apiName: "record-concentration-reading",
  displayName: "Record Concentration Reading",
  description: "Ingests a new telemetry measurement of chemical concentration and evaluates it against the batch ceiling.",
  status: "active",
  parameterConfiguration: {
    readingId: reqStr(),
    chemicalSubstance: reqStr(),
    concentrationValue: reqDbl(),
    measuredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTemperatureReading = defineCreateObjectAction({
  objectType: objProcessTemperatureReading,
  apiName: "record-temperature-reading",
  displayName: "Record Temperature Reading",
  description: "Ingests a new telemetry measurement of process temperature and evaluates it against the safety-envelope band.",
  status: "active",
  parameterConfiguration: {
    readingId: reqStr(),
    temperatureValue: reqDbl(),
    measuredAt: reqTs(),
    withinEnvelope: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "render-governance-decision",
  displayName: "Render Governance Decision",
  description: "Executes the FabricProcessingGovernor logic to produce an approve, hold, or escalate-human decision for a batch based on invariant checks.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    confidenceScore: reqDbl(),
    invariantViolations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveConcentratedChemicalHandling = defineCreateObjectAction({
  objectType: objHumanApprovalRecord,
  apiName: "approve-concentrated-chemical-handling",
  displayName: "Approve Concentrated Chemical Handling",
  description: "Creates a human-approval escalation record for concentrated chemical handling. Always escalates to human sign-off regardless of confidence.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    approverId: reqStr(),
    approvalStatus: reqStr(),
    approvalRationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePressurizedEquipmentOperation = defineCreateObjectAction({
  objectType: objHumanApprovalRecord,
  apiName: "approve-pressurized-equipment-operation",
  displayName: "Approve Pressurized Equipment Operation",
  description: "Creates a human-approval escalation record for pressurized equipment operation. Always escalates to human sign-off regardless of confidence.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    approverId: reqStr(),
    approvalStatus: reqStr(),
    approvalRationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
