export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7411" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-741-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.electricalpracticeisco7411" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7411" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Electrical Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 7411 building-and-related-electrician practice where a wiring-inspection robot performs panel scanning, continuity testing and thermal imaging under an Electrical Gove" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/electrical-practice-isco-7411-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InspectionPanel": "entityId",
  "ContinuityTestResult": "entityId",
  "ThermalImagingRecord": "entityId",
  "GovernorActionRequest": "entityId",
  "PracticeRecord": "entityId",
  "ElectricalGovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-governor-action": {
    "objectType": "GovernorActionRequest",
    "primaryKey": "entityId"
  },
  "deny-governor-action": {
    "objectType": "GovernorActionRequest",
    "primaryKey": "entityId"
  },
  "archive-practice-record": {
    "objectType": "PracticeRecord",
    "primaryKey": "entityId"
  },
  "enforce-governor-policy": {
    "objectType": "ElectricalGovernorPolicy",
    "primaryKey": "entityId"
  },
  "flag-panel-locked-out": {
    "objectType": "InspectionPanel",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
