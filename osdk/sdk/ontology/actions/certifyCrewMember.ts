import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyCrewMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewId: {
      displayName: 'CrewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    crewName: {
      displayName: 'CrewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSafetyCertified: {
      displayName: 'IsSafetyCertified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    joinedAt: {
      displayName: 'JoinedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineId: {
      displayName: 'LineId';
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
   * Updates a crew member's electrical safety certification status and level.
   */
  export interface Params {
    readonly certificationLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewId: ActionParam.PrimitiveType<'string'>;

    readonly crewName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyCertified: ActionParam.PrimitiveType<'boolean'>;

    readonly joinedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a crew member's electrical safety certification status and level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyCrewMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyCrewMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a crew member's electrical safety certification status and level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewId
 * @param {ActionParam.PrimitiveType<"string">} crewName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSafetyCertified
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinedAt]
 * @param {ActionParam.PrimitiveType<"string">} [lineId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyCrewMember extends ActionDefinition<certifyCrewMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyCrewMember';
    description: "Updates a crew member's electrical safety certification status and level.";
    displayName: 'Certify Crew Member';
    modifiedEntities: {
      CrewMember: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyCrewMember.ParamsDefinition;
    rid: 'ri.action.certify-crew-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-crew-member';

    signatures: certifyCrewMember.Signatures;
  };
  apiName: 'certifyCrewMember';
  type: 'action';
  unsanitizedApiName: 'certify-crew-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyCrewMember: certifyCrewMember = {
  apiName: 'certifyCrewMember',
  type: 'action',
  unsanitizedApiName: 'certify-crew-member',
  osdkMetadata: $osdkMetadata,
};
