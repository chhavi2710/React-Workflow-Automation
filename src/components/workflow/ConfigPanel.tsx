import { X, Zap, GitBranch, Send, UserPlus, Clock } from 'lucide-react';
import { useWorkflowStore } from '@/store/workflowStore';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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

const ConfigPanel = () => {
  const { selectedNode, selectNode, updateNodeData } = useWorkflowStore();

  if (!selectedNode) return null;

  const { data } = selectedNode;
  const Icon = iconMap[data.type];
  const colorClass = colorMap[data.type];

  const handleConfigChange = (key: string, value: unknown) => {
    updateNodeData(selectedNode.id, {
      config: { ...data.config, [key]: value },
    });
  };

  const handleLabelChange = (label: string) => {
    updateNodeData(selectedNode.id, { label });
  };

  return (
    <div className="w-80 h-full config-panel animate-slide-in-right">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn('p-2 rounded-lg', colorClass)}>
            <Icon className="w-5 h-5 text-background" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Configure Node</h3>
            <p className="text-xs text-muted-foreground capitalize">
              {data.type.replace(/([A-Z])/g, ' $1').trim()}
            </p>
          </div>
        </div>
        <button
          onClick={() => selectNode(null)}
          className="p-1.5 rounded-md hover:bg-secondary transition-colors"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      <div className="p-4 space-y-6">
        {/* Common: Label */}
        <div className="space-y-2">
          <Label htmlFor="label">Node Label</Label>
          <Input
            id="label"
            value={data.label}
            onChange={(e) => handleLabelChange(e.target.value)}
            placeholder="Enter node label"
          />
        </div>

        {/* Trigger Config */}
        {data.type === 'trigger' && (
          <div className="p-4 bg-secondary/50 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground">
              This is the starting point of your workflow. It triggers automatically when conditions are met.
            </p>
          </div>
        )}

        {/* Condition Config */}
        {data.type === 'condition' && (
          <>
            <div className="space-y-2">
              <Label htmlFor="conditionType">Condition Type</Label>
              <Select
                value={String(data.config.conditionType || '')}
                onValueChange={(value) => handleConfigChange('conditionType', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select condition type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hasFollowers">Has Followers</SelectItem>
                  <SelectItem value="isVerified">Is Verified</SelectItem>
                  <SelectItem value="hasEngagement">Has Engagement</SelectItem>
                  <SelectItem value="custom">Custom Condition</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="conditionValue">Condition Value</Label>
              <Input
                id="conditionValue"
                value={String(data.config.conditionValue || '')}
                onChange={(e) => handleConfigChange('conditionValue', e.target.value)}
                placeholder="e.g., > 1000"
              />
            </div>
          </>
        )}

        {/* Send Message Config */}
        {data.type === 'sendMessage' && (
          <>
            <div className="space-y-2">
              <Label htmlFor="username">Username *</Label>
              <Input
                id="username"
                value={String(data.config.username || '')}
                onChange={(e) => handleConfigChange('username', e.target.value)}
                placeholder="@username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea
                id="message"
                value={String(data.config.message || '')}
                onChange={(e) => handleConfigChange('message', e.target.value)}
                placeholder="Enter your message..."
                rows={4}
              />
            </div>
          </>
        )}

        {/* Follow User Config */}
        {data.type === 'followUser' && (
          <div className="space-y-2">
            <Label htmlFor="followUsername">Username *</Label>
            <Input
              id="followUsername"
              value={String(data.config.username || '')}
              onChange={(e) => handleConfigChange('username', e.target.value)}
              placeholder="@username"
            />
          </div>
        )}

        {/* Wait Timer Config */}
        {data.type === 'waitTimer' && (
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hours">Hours</Label>
              <Input
                id="hours"
                type="number"
                min="0"
                value={String(data.config.hours || '')}
                onChange={(e) => handleConfigChange('hours', parseInt(e.target.value) || 0)}
                placeholder="0"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minutes">Minutes</Label>
              <Input
                id="minutes"
                type="number"
                min="0"
                max="59"
                value={String(data.config.minutes || '')}
                onChange={(e) => handleConfigChange('minutes', parseInt(e.target.value) || 0)}
                placeholder="0"
              />
            </div>
          </div>
        )}

        {/* Required fields notice */}
        {(data.type === 'sendMessage' || data.type === 'followUser') && (
          <p className="text-xs text-muted-foreground">* Required fields</p>
        )}
      </div>
    </div>
  );
};

export default ConfigPanel;
