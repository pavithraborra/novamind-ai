import React from 'react';
import { WorkspaceProvider } from '../context/WorkspaceContext';
import { WorkspaceEditor } from '../components/workspace/WorkspaceEditor';

export default function WorkspacePage() {
  return (
    <WorkspaceProvider>
      <WorkspaceEditor />
    </WorkspaceProvider>
  );
}
