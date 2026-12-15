import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcessTemperatureReading } from './ProcessTemperatureReading.js';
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

export namespace SafetyEnvelopeBand {
  export type PropertyKeys =
    | 'applicableFabricType'
    | 'bandId'
    | 'bandName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'maxTemperature'
    | 'minTemperature'
    | 'readingId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceReading: $SingleLinkAccessor<ProcessTemperatureReading>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicableFabricType'
     */
    readonly applicableFabricType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BandId'
     */
    readonly bandId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BandName'
     */
    readonly bandName: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxTemperature'
     */
    readonly maxTemperature: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinTemperature'
     */
    readonly minTemperature: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReadingId'
     */
    readonly readingId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SafetyEnvelopeBand, SafetyEnvelopeBand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyEnvelopeBand.Props = keyof SafetyEnvelopeBand.Props,
  > = $Osdk.Instance<SafetyEnvelopeBand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyEnvelopeBand.Props = keyof SafetyEnvelopeBand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SafetyEnvelopeBand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SafetyEnvelopeBand';
  primaryKeyApiName: 'bandId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SafetyEnvelopeBand.ObjectSet;
    props: SafetyEnvelopeBand.Props;
    linksType: SafetyEnvelopeBand.Links;
    strictProps: SafetyEnvelopeBand.StrictProps;
    requiredProps: 'bandId';
    apiName: 'SafetyEnvelopeBand';
    description: 'A registered process-temperature safety band defining acceptable min/max ranges for a fabric processing operation.';
    displayName: 'Safety Envelope Band';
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
      sourceReading: $ObjectMetadata.Link<ProcessTemperatureReading, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bandId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicableFabricType'
       */
      applicableFabricType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BandId'
       */
      bandId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BandName'
       */
      bandName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxTemperature'
       */
      maxTemperature: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinTemperature'
       */
      minTemperature: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReadingId'
       */
      readingId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SafetyEnvelopeBand';
    status: 'ACTIVE';
    titleProperty: 'bandId';
    type: 'object';
    visibility: undefined;
  };
}

export const SafetyEnvelopeBand = {
  type: 'object',
  apiName: 'SafetyEnvelopeBand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bandId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SafetyEnvelopeBand',
  },
} satisfies SafetyEnvelopeBand & { internalDoNotUseMetadata: { rid: string } } as SafetyEnvelopeBand;
