import React from 'react';
import { Card } from 'react-bootstrap';
import { Candidate } from '../services/positionService';

interface CandidateCardProps {
  candidate: Candidate;
  onDragStart: (e: React.DragEvent, candidate: Candidate) => void;
  onDragEnd?: (e: React.DragEvent) => void;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, onDragStart, onDragEnd }) => {
  const handleDragStart = (e: React.DragEvent) => {
    onDragStart(e, candidate);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    if (onDragEnd) {
      onDragEnd(e);
    }
    // Restaurar opacidad por defecto
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = '1';
    }
  };

  return (
    <Card
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className="mb-3 shadow-sm candidate-card"
      style={{ cursor: 'grab' }}
    >
      <Card.Body>
        <Card.Title className="h6 mb-2">{candidate.fullName}</Card.Title>
        <Card.Text className="mb-0">
          <small className="text-muted">
            Puntuación: <strong>{candidate.averageScore.toFixed(1)}</strong>
          </small>
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default CandidateCard;
