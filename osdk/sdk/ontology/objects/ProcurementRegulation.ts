import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementContract } from './ProcurementContract.js';
import type { SanctionRecord } from './SanctionRecord.js';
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

export namespace ProcurementRegulation {
  export type PropertyKeys =
    | 'amendmentCount'
    | 'contractId'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCurrentlyInForce'
    | 'issuingAuthority'
    | 'officialTitle'
    | 'regulationId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly enforcedSanctions: SanctionRecord.ObjectSet;
    readonly governedContracts: $SingleLinkAccessor<ProcurementContract>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AmendmentCount'
     */
    readonly amendmentCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractId'
     */
    readonly contractId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsCurrentlyInForce'
     */
    readonly isCurrentlyInForce: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingAuthority'
     */
    readonly issuingAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficialTitle'
     */
    readonly officialTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulationId'
     */
    readonly regulationId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ProcurementRegulation, ProcurementRegulation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementRegulation.Props = keyof ProcurementRegulation.Props,
  > = $Osdk.Instance<ProcurementRegulation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementRegulation.Props = keyof ProcurementRegulation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementRegulation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementRegulation';
  primaryKeyApiName: 'regulationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementRegulation.ObjectSet;
    props: ProcurementRegulation.Props;
    linksType: ProcurementRegulation.Links;
    strictProps: ProcurementRegulation.StrictProps;
    requiredProps: 'regulationId';
    apiName: 'ProcurementRegulation';
    description: 'A statutory instrument governing public procurement in Niger, including the Code des marchés publics, UEMOA directives, and ARCOP regulatory acts.';
    displayName: 'Procurement Regulation';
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
      enforcedSanctions: $ObjectMetadata.Link<SanctionRecord, true>;
      governedContracts: $ObjectMetadata.Link<ProcurementContract, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'regulationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AmendmentCount'
       */
      amendmentCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractId'
       */
      contractId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsCurrentlyInForce'
       */
      isCurrentlyInForce: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingAuthority'
       */
      issuingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficialTitle'
       */
      officialTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulationId'
       */
      regulationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ProcurementRegulation';
    status: 'ACTIVE';
    titleProperty: 'regulationId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementRegulation = {
  type: 'object',
  apiName: 'ProcurementRegulation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'regulationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementRegulation',
  },
} satisfies ProcurementRegulation & { internalDoNotUseMetadata: { rid: string } } as ProcurementRegulation;
