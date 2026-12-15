import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerConcentrationCeiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fabricType: {
      displayName: 'FabricType';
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
    measuredConcentration: {
      displayName: 'MeasuredConcentration';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measuredTemperature: {
      displayName: 'MeasuredTemperature';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    processTemperatureMax: {
      displayName: 'ProcessTemperatureMax';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    processTemperatureMin: {
      displayName: 'ProcessTemperatureMin';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    targetConcentrationCeiling: {
      displayName: 'TargetConcentrationCeiling';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Registers or updates the chemical-concentration ceiling for a fabric processing batch. This is a hard invariant — measured, not judged.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fabricType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredConcentration: ActionParam.PrimitiveType<'double'>;

    readonly measuredTemperature?: ActionParam.PrimitiveType<'double'> | null;

    readonly processTemperatureMax?: ActionParam.PrimitiveType<'double'> | null;

    readonly processTemperatureMin?: ActionParam.PrimitiveType<'double'> | null;

    readonly targetConcentrationCeiling: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers or updates the chemical-concentration ceiling for a fabric processing batch. This is a hard invariant — measured, not judged.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerConcentrationCeiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerConcentrationCeiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers or updates the chemical-concentration ceiling for a fabric processing batch. This is a hard invariant — measured, not judged.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fabricType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} measuredConcentration
 * @param {ActionParam.PrimitiveType<"double">} [measuredTemperature]
 * @param {ActionParam.PrimitiveType<"double">} [processTemperatureMax]
 * @param {ActionParam.PrimitiveType<"double">} [processTemperatureMin]
 * @param {ActionParam.PrimitiveType<"double">} targetConcentrationCeiling
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerConcentrationCeiling extends ActionDefinition<registerConcentrationCeiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerConcentrationCeiling';
    description: 'Registers or updates the chemical-concentration ceiling for a fabric processing batch. This is a hard invariant — measured, not judged.';
    displayName: 'Register Concentration Ceiling';
    modifiedEntities: {
      FabricProcessingBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: registerConcentrationCeiling.ParamsDefinition;
    rid: 'ri.action.register-concentration-ceiling';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-concentration-ceiling';

    signatures: registerConcentrationCeiling.Signatures;
  };
  apiName: 'registerConcentrationCeiling';
  type: 'action';
  unsanitizedApiName: 'register-concentration-ceiling';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerConcentrationCeiling: registerConcentrationCeiling = {
  apiName: 'registerConcentrationCeiling',
  type: 'action',
  unsanitizedApiName: 'register-concentration-ceiling',
  osdkMetadata: $osdkMetadata,
};
