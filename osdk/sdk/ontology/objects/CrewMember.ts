import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AssemblyLine } from './AssemblyLine.js';
import type { TaskAssignment } from './TaskAssignment.js';
import type { SafetyIncident } from './SafetyIncident.js';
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

export namespace CrewMember {
  export type PropertyKeys =
    | 'certificationLevel'
    | 'createdAt'
    | 'crewId'
    | 'crewName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSafetyCertified'
    | 'joinedAt'
    | 'lineId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedLines: $SingleLinkAccessor<AssemblyLine>;
    readonly reportedIncidents: SafetyIncident.ObjectSet;
    readonly taskAssignments: TaskAssignment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertificationLevel'
     */
    readonly certificationLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrewId'
     */
    readonly crewId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CrewName'
     */
    readonly crewName: $PropType['string'] | undefined;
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
     *   display name: 'IsSafetyCertified'
     */
    readonly isSafetyCertified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JoinedAt'
     */
    readonly joinedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LineId'
     */
    readonly lineId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CrewMember, CrewMember.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrewMember.Props = keyof CrewMember.Props,
  > = $Osdk.Instance<CrewMember, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrewMember.Props = keyof CrewMember.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CrewMember extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CrewMember';
  primaryKeyApiName: 'crewId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CrewMember.ObjectSet;
    props: CrewMember.Props;
    linksType: CrewMember.Links;
    strictProps: CrewMember.StrictProps;
    requiredProps: 'crewId';
    apiName: 'CrewMember';
    description: 'An individual worker assigned to an electrical/electronic equipment assembly line under the coordination practice.';
    displayName: 'Crew Member';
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
      assignedLines: $ObjectMetadata.Link<AssemblyLine, false>;
      reportedIncidents: $ObjectMetadata.Link<SafetyIncident, true>;
      taskAssignments: $ObjectMetadata.Link<TaskAssignment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'crewId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertificationLevel'
       */
      certificationLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrewId'
       */
      crewId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrewName'
       */
      crewName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsSafetyCertified'
       */
      isSafetyCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JoinedAt'
       */
      joinedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LineId'
       */
      lineId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CrewMember';
    status: 'ACTIVE';
    titleProperty: 'crewId';
    type: 'object';
    visibility: undefined;
  };
}

export const CrewMember = {
  type: 'object',
  apiName: 'CrewMember',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'crewId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CrewMember',
  },
} satisfies CrewMember & { internalDoNotUseMetadata: { rid: string } } as CrewMember;
