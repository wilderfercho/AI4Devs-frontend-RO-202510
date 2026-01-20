import React, { useState } from 'react';
import { Container, Alert, Spinner } from 'react-bootstrap';
import KanbanColumn from './KanbanColumn';
import { InterviewStep, Candidate } from '../services/positionService';
import { updateCandidateStage } from '../services/positionService';

interface KanbanBoardProps {
  steps: InterviewStep[];
  candidates: Candidate[];
  onCandidatesUpdate: (updatedCandidates: Candidate[]) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({
  steps,
  candidates,
  onCandidatesUpdate
}) => {
  const [draggedCandidate, setDraggedCandidate] = useState<Candidate | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Ordenar los pasos por orderIndex
  const sortedSteps = [...steps].sort((a, b) => a.orderIndex - b.orderIndex);

  // Agrupar candidatos por fase
  const getCandidatesByStep = (stepName: string): Candidate[] => {
    return candidates.filter((candidate) => candidate.currentInterviewStep === stepName);
  };

  const handleDragStart = (e: React.DragEvent, candidate: Candidate) => {
    setDraggedCandidate(candidate);
    setError(null);
    e.dataTransfer.effectAllowed = 'move';
    // Agregar un efecto visual al elemento que se está arrastrando
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = '0.5';
    }
  };

  const handleDragEnd = (e: React.DragEvent) => {
    // Restaurar la opacidad
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = '1';
    }
    setDraggedCandidate(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e: React.DragEvent, targetStepId: number) => {
    e.preventDefault();

    if (!draggedCandidate) return;

    const targetStep = sortedSteps.find((step) => step.id === targetStepId);
    if (!targetStep) return;

    // Si el candidato ya está en esta fase, no hacer nada
    if (draggedCandidate.currentInterviewStep === targetStep.name) {
      setDraggedCandidate(null);
      return;
    }

    setIsUpdating(true);
    setError(null);

    try {
      // Optimistic update: actualizar la UI inmediatamente
      const updatedCandidates = candidates.map((candidate) =>
        candidate.id === draggedCandidate.id
          ? { ...candidate, currentInterviewStep: targetStep.name }
          : candidate
      );
      onCandidatesUpdate(updatedCandidates);

      // Actualizar en el backend
      await updateCandidateStage(
        draggedCandidate.id,
        draggedCandidate.applicationId,
        targetStepId
      );

      setDraggedCandidate(null);
    } catch (err: any) {
      setError(err.message || 'Error al actualizar la fase del candidato');
      // Revertir el cambio optimista
      onCandidatesUpdate(candidates);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Container fluid className="py-4">
      {error && (
        <Alert variant="danger" dismissible onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
      
      {isUpdating && (
        <div className="text-center mb-3">
          <Spinner animation="border" size="sm" className="me-2" />
          <small className="text-muted">Actualizando...</small>
        </div>
      )}

      <div
        className="d-flex kanban-board"
        style={{
          overflowX: 'auto',
          paddingBottom: '10px'
        }}
      >
        {sortedSteps.map((step) => (
          <KanbanColumn
            key={step.id}
            step={step}
            candidates={getCandidatesByStep(step.name)}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onDragEnd={handleDragEnd}
          />
        ))}
      </div>

      <style>{`
        .kanban-board {
          scrollbar-width: thin;
          scrollbar-color: #6c757d #f8f9fa;
        }
        
        .kanban-board::-webkit-scrollbar {
          height: 8px;
        }
        
        .kanban-board::-webkit-scrollbar-track {
          background: #f8f9fa;
          border-radius: 4px;
        }
        
        .kanban-board::-webkit-scrollbar-thumb {
          background: #6c757d;
          border-radius: 4px;
        }
        
        .kanban-board::-webkit-scrollbar-thumb:hover {
          background: #5a6268;
        }

        .candidate-card:active {
          cursor: grabbing;
        }

        @media (max-width: 768px) {
          .kanban-board {
            flex-direction: column;
          }
          
          .kanban-column {
            width: 100% !important;
            max-width: 100% !important;
            margin: 10px 0 !important;
          }
        }
      `}</style>
    </Container>
  );
};

export default KanbanBoard;
