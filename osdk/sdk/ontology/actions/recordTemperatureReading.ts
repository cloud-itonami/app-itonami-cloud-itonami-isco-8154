import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTemperatureReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    envelopeBandId: {
      displayName: 'EnvelopeBandId';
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
    temperatureValue: {
      displayName: 'TemperatureValue';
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
    withinEnvelope: {
      displayName: 'WithinEnvelope';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Ingests a new telemetry measurement of process temperature and evaluates it against the safety-envelope band.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeBandId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly readingId: ActionParam.PrimitiveType<'string'>;

    readonly sensorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly temperatureValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly withinEnvelope: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new telemetry measurement of process temperature and evaluates it against the safety-envelope band.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTemperatureReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTemperatureReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new telemetry measurement of process temperature and evaluates it against the safety-envelope band.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [envelopeBandId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredAt
 * @param {ActionParam.PrimitiveType<"string">} readingId
 * @param {ActionParam.PrimitiveType<"string">} [sensorId]
 * @param {ActionParam.PrimitiveType<"double">} temperatureValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} withinEnvelope
 */
export interface recordTemperatureReading extends ActionDefinition<recordTemperatureReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTemperatureReading';
    description: 'Ingests a new telemetry measurement of process temperature and evaluates it against the safety-envelope band.';
    displayName: 'Record Temperature Reading';
    modifiedEntities: {
      ProcessTemperatureReading: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTemperatureReading.ParamsDefinition;
    rid: 'ri.action.record-temperature-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-temperature-reading';

    signatures: recordTemperatureReading.Signatures;
  };
  apiName: 'recordTemperatureReading';
  type: 'action';
  unsanitizedApiName: 'record-temperature-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTemperatureReading: recordTemperatureReading = {
  apiName: 'recordTemperatureReading',
  type: 'action',
  unsanitizedApiName: 'record-temperature-reading',
  osdkMetadata: $osdkMetadata,
};
