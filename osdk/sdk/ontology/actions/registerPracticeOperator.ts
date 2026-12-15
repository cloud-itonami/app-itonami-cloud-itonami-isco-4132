import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPracticeOperator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastActive: {
      displayName: 'LastActive';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operatorName: {
      displayName: 'OperatorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signOffCount: {
      displayName: 'SignOffCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new human operator with certification level and availability status for the practice.
   */
  export interface Params {
    readonly certificationLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastActive: ActionParam.PrimitiveType<'timestamp'>;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly signOffCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new human operator with certification level and availability status for the practice.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPracticeOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPracticeOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new human operator with certification level and availability status for the practice.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [certificationLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastActive
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"integer">} signOffCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPracticeOperator extends ActionDefinition<registerPracticeOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPracticeOperator';
    description: 'Register a new human operator with certification level and availability status for the practice.';
    displayName: 'Register Practice Operator';
    modifiedEntities: {
      PracticeOperator: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPracticeOperator.ParamsDefinition;
    rid: 'ri.action.register-practice-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-practice-operator';

    signatures: registerPracticeOperator.Signatures;
  };
  apiName: 'registerPracticeOperator';
  type: 'action';
  unsanitizedApiName: 'register-practice-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPracticeOperator: registerPracticeOperator = {
  apiName: 'registerPracticeOperator',
  type: 'action',
  unsanitizedApiName: 'register-practice-operator',
  osdkMetadata: $osdkMetadata,
};
