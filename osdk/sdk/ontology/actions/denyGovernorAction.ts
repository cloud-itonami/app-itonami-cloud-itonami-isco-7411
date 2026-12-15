import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace denyGovernorAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionCategory: {
      displayName: 'ActionCategory';
      multiplicity: false;
      nullable: false;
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposedBy: {
      displayName: 'ProposedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestTimestamp: {
      displayName: 'RequestTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requiresHumanSignoff: {
      displayName: 'RequiresHumanSignoff';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Deny a pending governor action request, setting the decision to denied and blocking execution.
   */
  export interface Params {
    readonly actionCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedBy: ActionParam.PrimitiveType<'string'>;

    readonly requestTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly requiresHumanSignoff?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deny a pending governor action request, setting the decision to denied and blocking execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: denyGovernorAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<denyGovernorAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deny a pending governor action request, setting the decision to denied and blocking execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"string">} proposedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} requestTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanSignoff]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface denyGovernorAction extends ActionDefinition<denyGovernorAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'denyGovernorAction';
    description: 'Deny a pending governor action request, setting the decision to denied and blocking execution.';
    displayName: 'Deny Governor Action';
    modifiedEntities: {
      GovernorActionRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: denyGovernorAction.ParamsDefinition;
    rid: 'ri.action.deny-governor-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deny-governor-action';

    signatures: denyGovernorAction.Signatures;
  };
  apiName: 'denyGovernorAction';
  type: 'action';
  unsanitizedApiName: 'deny-governor-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const denyGovernorAction: denyGovernorAction = {
  apiName: 'denyGovernorAction',
  type: 'action',
  unsanitizedApiName: 'deny-governor-action',
  osdkMetadata: $osdkMetadata,
};
