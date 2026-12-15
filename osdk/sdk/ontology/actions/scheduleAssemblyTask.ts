import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleAssemblyTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignmentId: {
      displayName: 'AssignmentId';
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
    crewId: {
      displayName: 'CrewId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taskDescription: {
      displayName: 'TaskDescription';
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
   * Creates a new task assignment linking a crew member to an assembly line work order, subject to governor approval.
   */
  export interface Params {
    readonly assignmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly scheduledStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new task assignment linking a crew member to an assembly line work order, subject to governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleAssemblyTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleAssemblyTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new task assignment linking a crew member to an assembly line work order, subject to governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [crewId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompleted
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStart]
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleAssemblyTask extends ActionDefinition<scheduleAssemblyTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleAssemblyTask';
    description: 'Creates a new task assignment linking a crew member to an assembly line work order, subject to governor approval.';
    displayName: 'Schedule Assembly Task';
    modifiedEntities: {
      TaskAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleAssemblyTask.ParamsDefinition;
    rid: 'ri.action.schedule-assembly-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-assembly-task';

    signatures: scheduleAssemblyTask.Signatures;
  };
  apiName: 'scheduleAssemblyTask';
  type: 'action';
  unsanitizedApiName: 'schedule-assembly-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleAssemblyTask: scheduleAssemblyTask = {
  apiName: 'scheduleAssemblyTask',
  type: 'action',
  unsanitizedApiName: 'schedule-assembly-task',
  osdkMetadata: $osdkMetadata,
};
