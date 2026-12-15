import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ChemicalConcentrationReading } from './ChemicalConcentrationReading.js';
import type { ProcessTemperatureReading } from './ProcessTemperatureReading.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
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

export namespace FabricProcessingBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fabricType'
    | 'governanceStatus'
    | 'measuredConcentration'
    | 'measuredTemperature'
    | 'processTemperatureMax'
    | 'processTemperatureMin'
    | 'targetConcentrationCeiling'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly concentrationReadings: ChemicalConcentrationReading.ObjectSet;
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
    readonly temperatureReadings: ProcessTemperatureReading.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FabricType'
     */
    readonly fabricType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredConcentration'
     */
    readonly measuredConcentration: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredTemperature'
     */
    readonly measuredTemperature: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessTemperatureMax'
     */
    readonly processTemperatureMax: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessTemperatureMin'
     */
    readonly processTemperatureMin: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetConcentrationCeiling'
     */
    readonly targetConcentrationCeiling: $PropType['double'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FabricProcessingBatch, FabricProcessingBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FabricProcessingBatch.Props = keyof FabricProcessingBatch.Props,
  > = $Osdk.Instance<FabricProcessingBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FabricProcessingBatch.Props = keyof FabricProcessingBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FabricProcessingBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FabricProcessingBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FabricProcessingBatch.ObjectSet;
    props: FabricProcessingBatch.Props;
    linksType: FabricProcessingBatch.Links;
    strictProps: FabricProcessingBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'FabricProcessingBatch';
    description: 'A single batch of fabric undergoing bleaching, dyeing, or cleaning operations tracked through the full lifecycle.';
    displayName: 'Fabric Processing Batch';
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
      concentrationReadings: $ObjectMetadata.Link<ChemicalConcentrationReading, true>;
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      temperatureReadings: $ObjectMetadata.Link<ProcessTemperatureReading, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FabricType'
       */
      fabricType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredConcentration'
       */
      measuredConcentration: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredTemperature'
       */
      measuredTemperature: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessTemperatureMax'
       */
      processTemperatureMax: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessTemperatureMin'
       */
      processTemperatureMin: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetConcentrationCeiling'
       */
      targetConcentrationCeiling: $PropertyDef<'double', 'nullable', 'single'>;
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
    };
    rid: 'ri.FabricProcessingBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const FabricProcessingBatch = {
  type: 'object',
  apiName: 'FabricProcessingBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FabricProcessingBatch',
  },
} satisfies FabricProcessingBatch & { internalDoNotUseMetadata: { rid: string } } as FabricProcessingBatch;
