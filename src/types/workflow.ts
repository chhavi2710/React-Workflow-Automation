export type NodeType = 'trigger' | 'condition' | 'sendMessage' | 'followUser' | 'waitTimer';

export interface NodeData {
  label: string;
  type: NodeType;
  config: Record<string, unknown>;
}

export interface WorkflowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: NodeData;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
  updatedAt: string;
}

export interface DraggableNodeType {
  type: NodeType;
  label: string;
  icon: string;
  color: string;
  description: string;
}

export const NODE_TYPES: DraggableNodeType[] = [
  {
    type: 'condition',
    label: 'Condition',
    icon: 'GitBranch',
    color: 'node-condition',
    description: 'Add conditional logic',
  },
  {
    type: 'sendMessage',
    label: 'Send Message',
    icon: 'Send',
    color: 'node-action',
    description: 'Send a message to user',
  },
  {
    type: 'followUser',
    label: 'Follow User',
    icon: 'UserPlus',
    color: 'node-action',
    description: 'Follow a user account',
  },
  {
    type: 'waitTimer',
    label: 'Wait Timer',
    icon: 'Clock',
    color: 'node-timer',
    description: 'Wait for specified time',
  },
];
