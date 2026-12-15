import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FabricProcessingBatch } from './FabricProcessingBatch.js';
import type { SafetyEnvelopeBand } from './SafetyEnvelopeBand.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProcessTemperatureReading {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'envelopeBandId'
    | 'executionMode'
    | 'governanceStatus'
    | 'measuredAt'
    | 'readingId'
    | 'sensorId'
    | 'temperatureValue'
    | 'updatedAt'
    | 'validationDigest'
    | 'withinEnvelope';

  export interface Links {
    readonly checkedBands: SafetyEnvelopeBand.ObjectSet;
    readonly parentBatch: $SingleLinkAccessor<FabricProcessingBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnvelopeBandId'
     */
    readonly envelopeBandId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredAt'
     */
    readonly measuredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReadingId'
     */
    readonly readingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SensorId'
     */
    readonly sensorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemperatureValue'
     */
    readonly temperatureValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WithinEnvelope'
     */
    readonly withinEnvelope: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcessTemperatureReading, ProcessTemperatureReading.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcessTemperatureReading.Props = keyof ProcessTemperatureReading.Props,
  > = $Osdk.Instance<ProcessTemperatureReading, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcessTemperatureReading.Props = keyof ProcessTemperatureReading.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcessTemperatureReading extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcessTemperatureReading';
  primaryKeyApiName: 'readingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcessTemperatureReading.ObjectSet;
    props: ProcessTemperatureReading.Props;
    linksType: ProcessTemperatureReading.Links;
    strictProps: ProcessTemperatureReading.StrictProps;
    requiredProps: 'readingId';
    apiName: 'ProcessTemperatureReading';
    description: 'A single telemetry measurement of process temperature within the safety envelope.';
    displayName: 'Process Temperature Reading';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      checkedBands: $ObjectMetadata.Link<SafetyEnvelopeBand, true>;
      parentBatch: $ObjectMetadata.Link<FabricProcessingBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'readingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnvelopeBandId'
       */
      envelopeBandId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredAt'
       */
      measuredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReadingId'
       */
      readingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SensorId'
       */
      sensorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemperatureValue'
       */
      temperatureValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WithinEnvelope'
       */
      withinEnvelope: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.ProcessTemperatureReading';
    status: 'ACTIVE';
    titleProperty: 'readingId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcessTemperatureReading = {
  type: 'object',
  apiName: 'ProcessTemperatureReading',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'readingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcessTemperatureReading',
  },
} satisfies ProcessTemperatureReading & { internalDoNotUseMetadata: { rid: string } } as ProcessTemperatureReading;
