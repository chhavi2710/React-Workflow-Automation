import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Zap, GitBranch, Send, UserPlus, Clock, X, Settings } from 'lucide-react';
import { NodeData } from '@/types/workflow';
import { useWorkflowStore } from '@/store/workflowStore';
import { cn } from '@/lib/utils';

const iconMap = {
  trigger: Zap,
  condition: GitBranch,
  sendMessage: Send,
  followUser: UserPlus,
  waitTimer: Clock,
};

const colorMap = {
  trigger: 'bg-node-trigger',
  condition: 'bg-node-condition',
  sendMessage: 'bg-node-action',
  followUser: 'bg-node-action',
  waitTimer: 'bg-node-timer',
};

const CustomNode = ({ data, id, selected }: NodeProps<NodeData>) => {
  const { selectNode, deleteNode, nodes } = useWorkflowStore();
  const Icon = iconMap[data.type];
  const colorClass = colorMap[data.type];
  const node = nodes.find((n) => n.id === id);

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (node) {
      selectNode(node);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteNode(id);
  };

  return (
    <div
      className={cn(
        'workflow-node min-w-[200px] relative',
        selected && 'selected'
      )}
    >
      {data.type !== 'trigger' && (
        <Handle
          type="target"
          position={Position.Top}
          className="!bg-primary"
        />
      )}
      
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className={cn('p-2 rounded-lg', colorClass)}>
            <Icon className="w-5 h-5 text-background" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-foreground truncate">
              {data.label}
            </h3>
            <p className="text-xs text-muted-foreground capitalize mt-0.5">
              {data.type.replace(/([A-Z])/g, ' $1').trim()}
            </p>
          </div>

          <div className="flex gap-1">
            <button
              onClick={handleEdit}
              className="p-1.5 rounded-md hover:bg-secondary transition-colors"
              title="Configure"
            >
              <Settings className="w-4 h-4 text-muted-foreground hover:text-foreground" />
            </button>
            {data.type !== 'trigger' && (
              <button
                onClick={handleDelete}
                className="p-1.5 rounded-md hover:bg-destructive/20 transition-colors"
                title="Delete"
              >
                <X className="w-4 h-4 text-muted-foreground hover:text-destructive" />
              </button>
            )}
          </div>
        </div>

        {/* Show config preview */}
        {Object.keys(data.config).length > 0 && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="space-y-1">
              {data.type === 'sendMessage' && data.config.username && (
                <p className="text-xs text-muted-foreground">
                  To: <span className="text-foreground">@{String(data.config.username)}</span>
                </p>
              )}
              {data.type === 'followUser' && data.config.username && (
                <p className="text-xs text-muted-foreground">
                  User: <span className="text-foreground">@{String(data.config.username)}</span>
                </p>
              )}
              {data.type === 'waitTimer' && (data.config.hours || data.config.minutes) && (
                <p className="text-xs text-muted-foreground">
                  Wait: <span className="text-foreground">
                    {data.config.hours ? `${data.config.hours}h ` : ''}
                    {data.config.minutes ? `${data.config.minutes}m` : ''}
                  </span>
                </p>
              )}
              {data.type === 'condition' && data.config.conditionType && (
                <p className="text-xs text-muted-foreground">
                  If: <span className="text-foreground">{String(data.config.conditionType)}</span>
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-primary"
      />
    </div>
  );
};

export default memo(CustomNode);
