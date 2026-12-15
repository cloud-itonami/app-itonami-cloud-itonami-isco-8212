export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8212" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-821-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.elecassemblycoordisco8212" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8212" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electrical Assembly Line Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8212: an electrical/electronic equipment assembly-line scheduling and supply-coordination practice governed by a governor-gated actor with audit-ledger traceability." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/elec-assembly-coord-isco-8212-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssemblyLine": "lineId",
  "CrewMember": "crewId",
  "TaskAssignment": "assignmentId",
  "SupplyOrder": "orderId",
  "GovernorDecision": "decisionId",
  "SafetyIncident": "incidentId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-assembly-task": {
    "objectType": "TaskAssignment",
    "primaryKey": "assignmentId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "report-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "incidentId"
  },
  "certify-crew-member": {
    "objectType": "CrewMember",
    "primaryKey": "crewId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
