import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordConcentrationReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chemicalSubstance: {
      displayName: 'ChemicalSubstance';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concentrationValue: {
      displayName: 'ConcentrationValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    exceedsCeiling: {
      displayName: 'ExceedsCeiling';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    readingId: {
      displayName: 'ReadingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorId: {
      displayName: 'SensorId';
      multiplicity: false;
      nullable: true;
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
   * Ingests a new telemetry measurement of chemical concentration and evaluates it against the batch ceiling.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chemicalSubstance: ActionParam.PrimitiveType<'string'>;

    readonly concentrationValue: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly exceedsCeiling?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly readingId: ActionParam.PrimitiveType<'string'>;

    readonly sensorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new telemetry measurement of chemical concentration and evaluates it against the batch ceiling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordConcentrationReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordConcentrationReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new telemetry measurement of chemical concentration and evaluates it against the batch ceiling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} chemicalSubstance
 * @param {ActionParam.PrimitiveType<"double">} concentrationValue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [exceedsCeiling]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredAt
 * @param {ActionParam.PrimitiveType<"string">} readingId
 * @param {ActionParam.PrimitiveType<"string">} [sensorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordConcentrationReading extends ActionDefinition<recordConcentrationReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordConcentrationReading';
    description: 'Ingests a new telemetry measurement of chemical concentration and evaluates it against the batch ceiling.';
    displayName: 'Record Concentration Reading';
    modifiedEntities: {
      ChemicalConcentrationReading: {
        created: true;
        modified: false;
      };
    };
    parameters: recordConcentrationReading.ParamsDefinition;
    rid: 'ri.action.record-concentration-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-concentration-reading';

    signatures: recordConcentrationReading.Signatures;
  };
  apiName: 'recordConcentrationReading';
  type: 'action';
  unsanitizedApiName: 'record-concentration-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordConcentrationReading: recordConcentrationReading = {
  apiName: 'recordConcentrationReading',
  type: 'action',
  unsanitizedApiName: 'record-concentration-reading',
  osdkMetadata: $osdkMetadata,
};
