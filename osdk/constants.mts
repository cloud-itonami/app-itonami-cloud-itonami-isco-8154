export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8154" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-815-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fabricprocessingisco8154" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8154" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fabric Processing Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 8154 (Bleaching, Dyeing and Fabric Cleaning Machine Operators) covering chemical concentration ceilings, process-temperature envelopes, batch governance, and human-approv" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fabric-processing-isco-8154-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FabricProcessingBatch": "batchId",
  "ChemicalConcentrationReading": "readingId",
  "ProcessTemperatureReading": "readingId",
  "GovernanceDecision": "decisionId",
  "HumanApprovalRecord": "approvalId",
  "SafetyEnvelopeBand": "bandId"
} as const;
export const ACTION_BINDINGS = {
  "register-concentration-ceiling": {
    "objectType": "FabricProcessingBatch",
    "primaryKey": "batchId"
  },
  "record-concentration-reading": {
    "objectType": "ChemicalConcentrationReading",
    "primaryKey": "readingId"
  },
  "record-temperature-reading": {
    "objectType": "ProcessTemperatureReading",
    "primaryKey": "readingId"
  },
  "render-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "approve-concentrated-chemical-handling": {
    "objectType": "HumanApprovalRecord",
    "primaryKey": "approvalId"
  },
  "approve-pressurized-equipment-operation": {
    "objectType": "HumanApprovalRecord",
    "primaryKey": "approvalId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
