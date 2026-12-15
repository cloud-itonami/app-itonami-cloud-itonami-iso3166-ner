import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace awardProcurementContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    awardDate: {
      displayName: 'AwardDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    awardedAmountFcfa: {
      displayName: 'AwardedAmountFcfa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractTitle: {
      displayName: 'ContractTitle';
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
    isArchived: {
      displayName: 'IsArchived';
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
   * Create a new procurement contract record linking an awarded entity to the governing regulatory framework.
   */
  export interface Params {
    readonly awardDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly awardedAmountFcfa: ActionParam.PrimitiveType<'double'>;

    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArchived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new procurement contract record linking an awarded entity to the governing regulatory framework.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: awardProcurementContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<awardProcurementContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new procurement contract record linking an awarded entity to the governing regulatory framework.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} awardDate
 * @param {ActionParam.PrimitiveType<"double">} awardedAmountFcfa
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} contractTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isArchived]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface awardProcurementContract extends ActionDefinition<awardProcurementContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'awardProcurementContract';
    description: 'Create a new procurement contract record linking an awarded entity to the governing regulatory framework.';
    displayName: 'Award Procurement Contract';
    modifiedEntities: {
      ProcurementContract: {
        created: true;
        modified: false;
      };
    };
    parameters: awardProcurementContract.ParamsDefinition;
    rid: 'ri.action.award-procurement-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'award-procurement-contract';

    signatures: awardProcurementContract.Signatures;
  };
  apiName: 'awardProcurementContract';
  type: 'action';
  unsanitizedApiName: 'award-procurement-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const awardProcurementContract: awardProcurementContract = {
  apiName: 'awardProcurementContract',
  type: 'action',
  unsanitizedApiName: 'award-procurement-contract',
  osdkMetadata: $osdkMetadata,
};
