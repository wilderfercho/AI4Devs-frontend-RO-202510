import React from 'react';
import { Card } from 'react-bootstrap';
import CandidateCard from './CandidateCard';
import { Candidate, InterviewStep } from '../services/positionService';

interface KanbanColumnProps {
  step: InterviewStep;
  candidates: Candidate[];
  onDragStart: (e: React.DragEvent, candidate: Candidate) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, stepId: number) => void;
  onDragEnd?: (e: React.DragEvent) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  step,
  candidates,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd
}) => {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    onDragOver(e);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onDrop(e, step.id);
  };

  return (
    <div
      className="kanban-column"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      style={{
        minWidth: '280px',
        maxWidth: '320px',
        margin: '0 10px',
        flex: '1 1 auto'
      }}
    >
      <Card className="h-100 shadow-sm">
        <Card.Header className="bg-primary text-white">
          <h5 className="mb-0">{step.name}</h5>
          <small className="text-white-50">
            {candidates.length} candidato{candidates.length !== 1 ? 's' : ''}
          </small>
        </Card.Header>
        <Card.Body
          className="p-3"
          style={{
            minHeight: '400px',
            maxHeight: 'calc(100vh - 250px)',
            overflowY: 'auto',
            backgroundColor: '#f8f9fa'
          }}
        >
          {candidates.length === 0 ? (
            <div className="text-center text-muted py-5">
              <small>No hay candidatos en esta fase</small>
            </div>
          ) : (
            candidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
              />
            ))
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default KanbanColumn;
