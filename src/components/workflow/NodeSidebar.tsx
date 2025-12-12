import { GitBranch, Send, UserPlus, Clock } from 'lucide-react';
import { NODE_TYPES, DraggableNodeType } from '@/types/workflow';

const iconComponents = {
  GitBranch,
  Send,
  UserPlus,
  Clock,
};

const colorClasses = {
  'node-condition': 'bg-node-condition',
  'node-action': 'bg-node-action',
  'node-timer': 'bg-node-timer',
};

const DraggableNode = ({ nodeType }: { nodeType: DraggableNodeType }) => {
  const Icon = iconComponents[nodeType.icon as keyof typeof iconComponents];
  const colorClass = colorClasses[nodeType.color as keyof typeof colorClasses];

  const onDragStart = (event: React.DragEvent) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify(nodeType));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="drag-item flex items-center gap-3"
    >
      <div className={`p-2 rounded-lg ${colorClass}`}>
        <Icon className="w-4 h-4 text-background" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">{nodeType.label}</p>
        <p className="text-xs text-muted-foreground truncate">{nodeType.description}</p>
      </div>
    </div>
  );
};

const NodeSidebar = () => {
  return (
    <div className="w-64 h-full bg-card border-r border-border flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold text-foreground">Node Library</h2>
        <p className="text-xs text-muted-foreground mt-1">Drag nodes to the canvas</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          {NODE_TYPES.map((nodeType) => (
            <DraggableNode key={nodeType.type} nodeType={nodeType} />
          ))}
        </div>
        
        <div className="mt-6 p-3 bg-secondary/50 rounded-lg border border-border">
          <p className="text-xs text-muted-foreground">
            <strong className="text-foreground">Tips:</strong> Connect nodes in a linear sequence. 
            Branching and loops are not allowed.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NodeSidebar;
