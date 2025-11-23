import React, { useState } from 'react';
import ReactFlow, { MiniMap, Controls } from 'reactflow';
import 'reactflow/dist/style.css';

export default function FlowEditor() {
  const [nodes, setNodes] = useState([{ id: '1', type: 'input', data: { label: 'Inicio' }, position: { x: 250, y: 0 } }]);
  const [edges, setEdges] = useState([]);
  return (
    <div style={{ height: '80vh' }}>
      <ReactFlow nodes={nodes} edges={edges} onNodesChange={setNodes} onEdgesChange={setEdges} fitView>
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}