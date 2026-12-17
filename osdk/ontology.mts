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

export const objInspectionPanel = defineObject({
  apiName: "InspectionPanel",
  displayName: "Inspection Panel",
  pluralDisplayName: "Inspection Panels",
  description: "An electrical distribution panel under inspection by the wiring-inspection robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    panelLabel: str(),
    voltageRating: int(),
    circuitCount: int(),
    lastScanTimestamp: ts(),
    isLockedOut: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContinuityTestResult = defineObject({
  apiName: "ContinuityTestResult",
  displayName: "Continuity Test Result",
  pluralDisplayName: "Continuity Test Results",
  description: "A single continuity test measurement performed by the wiring-inspection robot on a panel circuit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    circuitId: str(),
    resistanceOhms: dbl(),
    passThresholdOhms: dbl(),
    testTimestamp: ts(),
    isPass: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThermalImagingRecord = defineObject({
  apiName: "ThermalImagingRecord",
  displayName: "Thermal Imaging Record",
  pluralDisplayName: "Thermal Imaging Records",
  description: "A thermal imaging capture taken by the wiring-inspection robot during panel scanning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    peakTemperatureCelsius: dbl(),
    ambientTemperatureCelsius: dbl(),
    captureTimestamp: ts(),
    anomalyDetected: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorActionRequest = defineObject({
  apiName: "GovernorActionRequest",
  displayName: "Governor Action Request",
  pluralDisplayName: "Governor Action Requests",
  description: "An action proposed by the robot actor that requires Electrical Governor gating before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionCategory: str(),
    proposedBy: str(),
    requestTimestamp: ts(),
    requiresHumanSignoff: bool(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeRecord = defineObject({
  apiName: "PracticeRecord",
  displayName: "Practice Record",
  pluralDisplayName: "Practice Records",
  description: "An inspection or repair record owned by the independent electrical practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordType: str(),
    summaryText: str(),
    createdTimestamp: ts(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objElectricalGovernorPolicy = defineObject({
  apiName: "ElectricalGovernorPolicy",
  displayName: "Electrical Governor Policy",
  pluralDisplayName: "Electrical Governor Policys",
  description: "A policy rule within the Electrical Governor that defines gating conditions for action categories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    appliesToCategory: str(),
    isEnforced: bool(),
    effectiveTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPanelHasContinuityTests = defineLink({
  apiName: "panelHasContinuityTests",
  one: {
    object: objInspectionPanel,
    metadata: {
      apiName: "continuityTests",
      displayName: "continuityTests",
      pluralDisplayName: "continuityTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContinuityTestResult,
    metadata: {
      apiName: "parentPanel",
      displayName: "parentPanel",
      pluralDisplayName: "parentPanel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPanelHasThermalRecords = defineLink({
  apiName: "panelHasThermalRecords",
  one: {
    object: objInspectionPanel,
    metadata: {
      apiName: "thermalRecords",
      displayName: "thermalRecords",
      pluralDisplayName: "thermalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThermalImagingRecord,
    metadata: {
      apiName: "parentPanel",
      displayName: "parentPanel",
      pluralDisplayName: "parentPanel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesAction = defineLink({
  apiName: "governorPolicyGatesAction",
  one: {
    object: objElectricalGovernorPolicy,
    metadata: {
      apiName: "gatedActions",
      displayName: "gatedActions",
      pluralDisplayName: "gatedActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorActionRequest,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPracticeRecordReferencesPanel = defineLink({
  apiName: "practiceRecordReferencesPanel",
  one: {
    object: objPracticeRecord,
    metadata: {
      apiName: "referencedPanels",
      displayName: "referencedPanels",
      pluralDisplayName: "referencedPanels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionPanel,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActionRequestProducesRecord = defineLink({
  apiName: "actionRequestProducesRecord",
  one: {
    object: objGovernorActionRequest,
    metadata: {
      apiName: "resultingRecords",
      displayName: "resultingRecords",
      pluralDisplayName: "resultingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPracticeRecord,
    metadata: {
      apiName: "originatingRequest",
      displayName: "originatingRequest",
      pluralDisplayName: "originatingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveGovernorAction = defineCreateObjectAction({
  objectType: objGovernorActionRequest,
  apiName: "approve-governor-action",
  displayName: "Approve Governor Action",
  description: "Approve a pending governor action request, setting the decision to approved. Required for safety-critical actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionCategory: reqStr(),
    proposedBy: reqStr(),
    requestTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDenyGovernorAction = defineCreateObjectAction({
  objectType: objGovernorActionRequest,
  apiName: "deny-governor-action",
  displayName: "Deny Governor Action",
  description: "Deny a pending governor action request, setting the decision to denied and blocking execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionCategory: reqStr(),
    proposedBy: reqStr(),
    requestTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchivePracticeRecord = defineCreateObjectAction({
  objectType: objPracticeRecord,
  apiName: "archive-practice-record",
  displayName: "Archive Practice Record",
  description: "Mark a practice record as archived, removing it from active inspection workflows.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    summaryText: reqStr(),
    createdTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernorPolicy = defineCreateObjectAction({
  objectType: objElectricalGovernorPolicy,
  apiName: "enforce-governor-policy",
  displayName: "Enforce Governor Policy",
  description: "Toggle enforcement of a governor policy rule to active or inactive.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    appliesToCategory: reqStr(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagPanelLockedOut = defineCreateObjectAction({
  objectType: objInspectionPanel,
  apiName: "flag-panel-locked-out",
  displayName: "Flag Panel Locked Out",
  description: "Set the lockout status on an inspection panel to enforce safe work conditions before robot access.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    panelLabel: reqStr(),
    voltageRating: reqInt(),
    circuitCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
