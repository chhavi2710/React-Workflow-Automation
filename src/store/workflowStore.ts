import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Node, Edge, addEdge, Connection, applyNodeChanges, applyEdgeChanges, NodeChange, EdgeChange } from 'reactflow';
import { NodeData, Workflow } from '@/types/workflow';
import { toast } from '@/hooks/use-toast';

interface WorkflowState {
  workflows: Workflow[];
  currentWorkflow: Workflow | null;
  nodes: Node<NodeData>[];
  edges: Edge[];
  selectedNode: Node<NodeData> | null;
  
  // Workflow CRUD
  createWorkflow: (name: string, description?: string) => string;
  loadWorkflow: (id: string) => void;
  updateWorkflow: () => boolean;
  deleteWorkflow: (id: string) => void;
  setCurrentWorkflowName: (name: string) => void;
  
  // Node operations
  setNodes: (nodes: Node<NodeData>[]) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  addNode: (node: Node<NodeData>) => void;
  deleteNode: (id: string) => void;
  updateNodeData: (id: string, data: Partial<NodeData>) => void;
  selectNode: (node: Node<NodeData> | null) => void;
  
  // Edge operations
  setEdges: (edges: Edge[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => boolean;
  
  // Validation
  validateWorkflow: () => { valid: boolean; errors: string[] };
  
  // Export
  exportWorkflow: () => string | null;
}

const STORAGE_KEY = 'automation-workflows';

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const createDefaultTriggerNode = (): Node<NodeData> => ({
  id: 'trigger-1',
  type: 'customNode',
  position: { x: 250, y: 100 },
  data: {
    label: 'Start Trigger',
    type: 'trigger',
    config: {},
  },
});

export const useWorkflowStore = create<WorkflowState>()(
  persist(
    (set, get) => ({
      workflows: [],
      currentWorkflow: null,
      nodes: [],
      edges: [],
      selectedNode: null,

      createWorkflow: (name, description) => {
        const id = generateId();
        const triggerNode = createDefaultTriggerNode();
        const newWorkflow: Workflow = {
          id,
          name,
          description,
          nodes: [triggerNode as any],
          edges: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        
        set((state) => ({
          workflows: [...state.workflows, newWorkflow],
          currentWorkflow: newWorkflow,
          nodes: [triggerNode],
          edges: [],
          selectedNode: null,
        }));
        
        return id;
      },

      loadWorkflow: (id) => {
        const workflow = get().workflows.find((w) => w.id === id);
        if (workflow) {
          const nodes = workflow.nodes.map((n) => ({
            ...n,
            type: 'customNode',
          }));
          set({
            currentWorkflow: workflow,
            nodes,
            edges: workflow.edges,
            selectedNode: null,
          });
        }
      },

      updateWorkflow: () => {
        const { currentWorkflow, nodes, edges, validateWorkflow, workflows } = get();
        
        const validation = validateWorkflow();
        if (!validation.valid) {
          validation.errors.forEach((error) => {
            toast({
              title: 'Validation Error',
              description: error,
              variant: 'destructive',
            });
          });
          return false;
        }
        
        if (currentWorkflow) {
          const updatedWorkflow: Workflow = {
            ...currentWorkflow,
            nodes: nodes as any,
            edges,
            updatedAt: new Date().toISOString(),
          };
          
          set({
            workflows: workflows.map((w) =>
              w.id === currentWorkflow.id ? updatedWorkflow : w
            ),
            currentWorkflow: updatedWorkflow,
          });
          
          toast({
            title: 'Success',
            description: 'Workflow saved successfully',
          });
          return true;
        }
        return false;
      },

      deleteWorkflow: (id) => {
        set((state) => ({
          workflows: state.workflows.filter((w) => w.id !== id),
          currentWorkflow:
            state.currentWorkflow?.id === id ? null : state.currentWorkflow,
          nodes: state.currentWorkflow?.id === id ? [] : state.nodes,
          edges: state.currentWorkflow?.id === id ? [] : state.edges,
        }));
        toast({
          title: 'Deleted',
          description: 'Workflow deleted successfully',
        });
      },

      setCurrentWorkflowName: (name) => {
        set((state) => ({
          currentWorkflow: state.currentWorkflow
            ? { ...state.currentWorkflow, name }
            : null,
        }));
      },

      setNodes: (nodes) => set({ nodes }),
      
      onNodesChange: (changes) => {
        set((state) => ({
          nodes: applyNodeChanges(changes, state.nodes),
        }));
      },

      addNode: (node) => {
        set((state) => ({
          nodes: [...state.nodes, node],
        }));
      },

      deleteNode: (id) => {
        const { nodes } = get();
        const nodeToDelete = nodes.find((n) => n.id === id);
        
        if (nodeToDelete?.data.type === 'trigger') {
          toast({
            title: 'Cannot Delete',
            description: 'The Start Trigger node cannot be deleted',
            variant: 'destructive',
          });
          return;
        }
        
        set((state) => ({
          nodes: state.nodes.filter((n) => n.id !== id),
          edges: state.edges.filter((e) => e.source !== id && e.target !== id),
          selectedNode: state.selectedNode?.id === id ? null : state.selectedNode,
        }));
      },

      updateNodeData: (id, data) => {
        set((state) => ({
          nodes: state.nodes.map((node) =>
            node.id === id
              ? { ...node, data: { ...node.data, ...data } }
              : node
          ),
          selectedNode:
            state.selectedNode?.id === id
              ? { ...state.selectedNode, data: { ...state.selectedNode.data, ...data } }
              : state.selectedNode,
        }));
      },

      selectNode: (node) => set({ selectedNode: node }),

      setEdges: (edges) => set({ edges }),
      
      onEdgesChange: (changes) => {
        set((state) => ({
          edges: applyEdgeChanges(changes, state.edges),
        }));
      },

      onConnect: (connection) => {
        const { nodes, edges } = get();
        
        // Check if source already has an outgoing edge
        const sourceHasOutgoing = edges.some((e) => e.source === connection.source);
        if (sourceHasOutgoing) {
          toast({
            title: 'Invalid Connection',
            description: 'Each node can only have one outgoing connection (no branching allowed)',
            variant: 'destructive',
          });
          return false;
        }
        
        // Check if target already has an incoming edge
        const targetHasIncoming = edges.some((e) => e.target === connection.target);
        if (targetHasIncoming) {
          toast({
            title: 'Invalid Connection',
            description: 'Each node can only have one incoming connection',
            variant: 'destructive',
          });
          return false;
        }
        
        // Check for cycles
        const wouldCreateCycle = (source: string, target: string): boolean => {
          const visited = new Set<string>();
          const queue = [target];
          
          while (queue.length > 0) {
            const current = queue.shift()!;
            if (current === source) return true;
            if (visited.has(current)) continue;
            visited.add(current);
            
            edges
              .filter((e) => e.source === current)
              .forEach((e) => queue.push(e.target));
          }
          return false;
        };
        
        if (wouldCreateCycle(connection.source!, connection.target!)) {
          toast({
            title: 'Invalid Connection',
            description: 'Loops are not allowed in the workflow',
            variant: 'destructive',
          });
          return false;
        }
        
        set((state) => ({
          edges: addEdge(
            {
              ...connection,
              type: 'smoothstep',
              animated: true,
            },
            state.edges
          ),
        }));
        return true;
      },

      validateWorkflow: () => {
        const { nodes, edges } = get();
        const errors: string[] = [];
        
        // Check for trigger node
        const triggerNodes = nodes.filter((n) => n.data.type === 'trigger');
        if (triggerNodes.length === 0) {
          errors.push('Workflow must have a Start Trigger node');
        } else if (triggerNodes.length > 1) {
          errors.push('Workflow can only have one Start Trigger node');
        }
        
        // Check for isolated nodes (except trigger which can have no incoming)
        nodes.forEach((node) => {
          const hasIncoming = edges.some((e) => e.target === node.id);
          const hasOutgoing = edges.some((e) => e.source === node.id);
          
          if (node.data.type !== 'trigger' && !hasIncoming && nodes.length > 1) {
            errors.push(`Node "${node.data.label}" has no incoming connection`);
          }
        });
        
        // Validate node configurations
        nodes.forEach((node) => {
          const { type, config } = node.data;
          
          if (type === 'sendMessage') {
            if (!config.username) {
              errors.push(`"${node.data.label}" requires a username`);
            }
            if (!config.message) {
              errors.push(`"${node.data.label}" requires a message`);
            }
          }
          
          if (type === 'condition') {
            if (!config.conditionType) {
              errors.push(`"${node.data.label}" requires a condition type`);
            }
          }
          
          if (type === 'followUser') {
            if (!config.username) {
              errors.push(`"${node.data.label}" requires a username`);
            }
          }
        });
        
        return { valid: errors.length === 0, errors };
      },

      exportWorkflow: () => {
        const { currentWorkflow, nodes, edges, validateWorkflow } = get();
        
        const validation = validateWorkflow();
        if (!validation.valid) {
          validation.errors.forEach((error) => {
            toast({
              title: 'Export Failed',
              description: error,
              variant: 'destructive',
            });
          });
          return null;
        }
        
        if (!currentWorkflow) return null;
        
        const exportData = {
          name: currentWorkflow.name,
          description: currentWorkflow.description,
          nodes: nodes.map((n) => ({
            id: n.id,
            type: n.data.type,
            position: n.position,
            data: n.data,
          })),
          edges: edges.map((e) => ({
            id: e.id,
            source: e.source,
            target: e.target,
          })),
        };
        
        return JSON.stringify(exportData, null, 2);
      },
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({ workflows: state.workflows }),
    }
  )
);
