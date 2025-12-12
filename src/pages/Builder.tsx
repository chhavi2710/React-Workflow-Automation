import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWorkflowStore } from '@/store/workflowStore';
import WorkflowHeader from '@/components/workflow/WorkflowHeader';
import NodeSidebar from '@/components/workflow/NodeSidebar';
import WorkflowCanvas from '@/components/workflow/WorkflowCanvas';
import ConfigPanel from '@/components/workflow/ConfigPanel';

const Builder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentWorkflow, loadWorkflow, selectedNode } = useWorkflowStore();

  useEffect(() => {
    if (id) {
      loadWorkflow(id);
    }
  }, [id, loadWorkflow]);

  useEffect(() => {
    if (id && !currentWorkflow) {
      navigate('/');
    }
  }, [id, currentWorkflow, navigate]);

  if (!currentWorkflow) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <WorkflowHeader />
      <div className="flex-1 flex overflow-hidden" style={{ height: 'calc(100vh - 64px)' }}>
        <NodeSidebar />
        <div className="flex-1 relative">
          <WorkflowCanvas />
        </div>
        {selectedNode && <ConfigPanel />}
      </div>
    </div>
  );
};

export default Builder;
