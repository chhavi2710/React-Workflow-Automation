import { useCallback, useRef, DragEvent } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  ReactFlowProvider,
  useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore } from '@/store/workflowStore';
import CustomNode from './CustomNode';
import { DraggableNodeType, NodeData } from '@/types/workflow';
import { Node } from 'reactflow';

const nodeTypes = {
  customNode: CustomNode,
};

const generateId = () => `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const WorkflowCanvasInner = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();
  
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    selectNode,
  } = useWorkflowStore();

  const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const data = event.dataTransfer.getData('application/reactflow');
      if (!data) {
        console.log('No data in drop event');
        return;
      }

      const nodeType: DraggableNodeType = JSON.parse(data);
      
      // Use screenToFlowPosition for accurate placement
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node<NodeData> = {
        id: generateId(),
        type: 'customNode',
        position,
        data: {
          label: nodeType.label,
          type: nodeType.type,
          config: {},
        },
      };

      console.log('Adding node:', newNode);
      addNode(newNode);
    },
    [screenToFlowPosition, addNode]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node<NodeData>) => {
      selectNode(node);
    },
    [selectNode]
  );

  const onPaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  return (
    <div ref={reactFlowWrapper} className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        snapToGrid
        snapGrid={[15, 15]}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: true,
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="hsl(222, 47%, 12%)"
        />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const colors = {
              trigger: 'hsl(142, 71%, 45%)',
              condition: 'hsl(45, 93%, 47%)',
              sendMessage: 'hsl(183, 74%, 44%)',
              followUser: 'hsl(183, 74%, 44%)',
              waitTimer: 'hsl(280, 68%, 60%)',
            };
            return colors[node.data?.type as keyof typeof colors] || 'hsl(183, 74%, 44%)';
          }}
          maskColor="hsl(222, 47%, 6%, 0.8)"
          pannable
          zoomable
        />
      </ReactFlow>
    </div>
  );
};

const WorkflowCanvas = () => {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner />
    </ReactFlowProvider>
  );
};

export default WorkflowCanvas;
