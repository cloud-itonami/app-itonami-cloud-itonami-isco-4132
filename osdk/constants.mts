export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4132" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-413-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dataentrypracticeisco4132" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4132" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Data Entry Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 4132 data entry practice where a document-scanning robot feeds and OCR-scans physical documents under a governor-gated actor, maintaining independent entry and verific" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/data-entry-practice-isco-4132-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScannedDocument": "entityId",
  "DataEntryRecord": "entityId",
  "GovernorDecision": "entityId",
  "ScanningRobot": "entityId",
  "AuditLedgerEntry": "entityId",
  "PracticeOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-document-scan": {
    "objectType": "ScannedDocument",
    "primaryKey": "entityId"
  },
  "submit-data-entry": {
    "objectType": "DataEntryRecord",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "calibrate-scanning-robot": {
    "objectType": "ScanningRobot",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-practice-operator": {
    "objectType": "PracticeOperator",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
