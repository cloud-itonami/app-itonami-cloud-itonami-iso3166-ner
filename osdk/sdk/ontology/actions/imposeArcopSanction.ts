import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace imposeArcopSanction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      nullable: true;
      type: 'string';
    };
    exclusionYears: {
      displayName: 'ExclusionYears';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    imposedDate: {
      displayName: 'ImposedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isAppealable: {
      displayName: 'IsAppealable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pecuniaryAmountFcfa: {
      displayName: 'PecuniaryAmountFcfa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    regulationId: {
      displayName: 'RegulationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sanctionId: {
      displayName: 'SanctionId';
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
   * Record a new ARCOP sanction with pecuniary amount and exclusion period against a sanctioned entity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly exclusionYears: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imposedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isAppealable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pecuniaryAmountFcfa: ActionParam.PrimitiveType<'double'>;

    readonly regulationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sanctionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new ARCOP sanction with pecuniary amount and exclusion period against a sanctioned entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: imposeArcopSanction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<imposeArcopSanction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new ARCOP sanction with pecuniary amount and exclusion period against a sanctioned entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"integer">} exclusionYears
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} imposedDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isAppealable]
 * @param {ActionParam.PrimitiveType<"double">} pecuniaryAmountFcfa
 * @param {ActionParam.PrimitiveType<"string">} [regulationId]
 * @param {ActionParam.PrimitiveType<"string">} sanctionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface imposeArcopSanction extends ActionDefinition<imposeArcopSanction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'imposeArcopSanction';
    description: 'Record a new ARCOP sanction with pecuniary amount and exclusion period against a sanctioned entity.';
    displayName: 'Impose ARCOP Sanction';
    modifiedEntities: {
      SanctionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: imposeArcopSanction.ParamsDefinition;
    rid: 'ri.action.impose-arcop-sanction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'impose-arcop-sanction';

    signatures: imposeArcopSanction.Signatures;
  };
  apiName: 'imposeArcopSanction';
  type: 'action';
  unsanitizedApiName: 'impose-arcop-sanction';
  osdkMetadata: typeof $osdkMetadata;
}

export const imposeArcopSanction: imposeArcopSanction = {
  apiName: 'imposeArcopSanction',
  type: 'action',
  unsanitizedApiName: 'impose-arcop-sanction',
  osdkMetadata: $osdkMetadata,
};
