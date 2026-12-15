import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approvePressurizedEquipmentOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalRationale: {
      displayName: 'ApprovalRationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalStatus: {
      displayName: 'ApprovalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    approverId: {
      displayName: 'ApproverId';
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
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    escalationTrigger: {
      displayName: 'EscalationTrigger';
      multiplicity: false;
      nullable: true;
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
   * Creates a human-approval escalation record for pressurized equipment operation. Always escalates to human sign-off regardless of confidence.
   */
  export interface Params {
    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly approvalRationale: ActionParam.PrimitiveType<'string'>;

    readonly approvalStatus: ActionParam.PrimitiveType<'string'>;

    readonly approvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly approverId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escalationTrigger?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a human-approval escalation record for pressurized equipment operation. Always escalates to human sign-off regardless of confidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approvePressurizedEquipmentOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approvePressurizedEquipmentOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a human-approval escalation record for pressurized equipment operation. Always escalates to human sign-off regardless of confidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"string">} approvalRationale
 * @param {ActionParam.PrimitiveType<"string">} approvalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvedAt]
 * @param {ActionParam.PrimitiveType<"string">} approverId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [escalationTrigger]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approvePressurizedEquipmentOperation extends ActionDefinition<approvePressurizedEquipmentOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approvePressurizedEquipmentOperation';
    description: 'Creates a human-approval escalation record for pressurized equipment operation. Always escalates to human sign-off regardless of confidence.';
    displayName: 'Approve Pressurized Equipment Operation';
    modifiedEntities: {
      HumanApprovalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approvePressurizedEquipmentOperation.ParamsDefinition;
    rid: 'ri.action.approve-pressurized-equipment-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-pressurized-equipment-operation';

    signatures: approvePressurizedEquipmentOperation.Signatures;
  };
  apiName: 'approvePressurizedEquipmentOperation';
  type: 'action';
  unsanitizedApiName: 'approve-pressurized-equipment-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approvePressurizedEquipmentOperation: approvePressurizedEquipmentOperation = {
  apiName: 'approvePressurizedEquipmentOperation',
  type: 'action',
  unsanitizedApiName: 'approve-pressurized-equipment-operation',
  osdkMetadata: $osdkMetadata,
};
