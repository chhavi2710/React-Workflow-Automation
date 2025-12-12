import { ArrowLeft, Save, Download, Pencil } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useWorkflowStore } from '@/store/workflowStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { toast } from '@/hooks/use-toast';

const WorkflowHeader = () => {
  const navigate = useNavigate();
  const { currentWorkflow, setCurrentWorkflowName, updateWorkflow, exportWorkflow } = useWorkflowStore();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentWorkflow?.name || '');

  const handleSave = () => {
    updateWorkflow();
  };

  const handleExport = () => {
    const json = exportWorkflow();
    if (json) {
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${currentWorkflow?.name || 'workflow'}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: 'Exported',
        description: 'Workflow exported successfully',
      });
    }
  };

  const handleNameSubmit = () => {
    if (name.trim()) {
      setCurrentWorkflowName(name.trim());
      setIsEditing(false);
    }
  };

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/')}
          className="hover:bg-secondary"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
              onBlur={handleNameSubmit}
              className="w-64 h-9"
              autoFocus
            />
          </div>
        ) : (
          <button
            onClick={() => {
              setName(currentWorkflow?.name || '');
              setIsEditing(true);
            }}
            className="flex items-center gap-2 hover:bg-secondary px-3 py-1.5 rounded-md transition-colors"
          >
            <h1 className="text-lg font-semibold text-foreground">
              {currentWorkflow?.name || 'Untitled Workflow'}
            </h1>
            <Pencil className="w-4 h-4 text-muted-foreground" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={handleExport} className="gap-2">
          <Download className="w-4 h-4" />
          Export
        </Button>
        <Button onClick={handleSave} className="gap-2">
          <Save className="w-4 h-4" />
          Save
        </Button>
      </div>
    </header>
  );
};

export default WorkflowHeader;
