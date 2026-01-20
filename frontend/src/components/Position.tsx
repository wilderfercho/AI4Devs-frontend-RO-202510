import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Alert, Spinner, Button } from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';
import KanbanBoard from './KanbanBoard';
import {
  getInterviewFlowByPosition,
  getCandidatesByPosition,
  Candidate,
  InterviewStep
} from '../services/positionService';

const Position: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [positionName, setPositionName] = useState<string>('');
  const [steps, setSteps] = useState<InterviewStep[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      if (!id) {
        setError('ID de posición no válido');
        setLoading(false);
        return;
      }

      const positionId = parseInt(id);
      if (isNaN(positionId)) {
        setError('ID de posición no válido');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Cargar flujo de entrevistas y candidatos en paralelo
        const [flowData, candidatesData] = await Promise.all([
          getInterviewFlowByPosition(positionId),
          getCandidatesByPosition(positionId)
        ]);

        setPositionName(flowData.positionName);
        setSteps(flowData.interviewFlow.interviewSteps);
        setCandidates(candidatesData);
      } catch (err: any) {
        setError(err.message || 'Error al cargar los datos de la posición');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleCandidatesUpdate = (updatedCandidates: Candidate[]) => {
    setCandidates(updatedCandidates);
  };

  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </Spinner>
        <p className="mt-3">Cargando datos de la posición...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Error</Alert.Heading>
          <p>{error}</p>
          <Button variant="outline-danger" onClick={() => navigate('/positions')}>
            Volver a Posiciones
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container fluid className="mt-4">
      {/* Header con botón de volver y título */}
      <div className="d-flex align-items-center mb-4">
        <Button
          variant="outline-secondary"
          onClick={() => navigate('/positions')}
          className="me-3"
          style={{ border: 'none', background: 'transparent' }}
        >
          <ArrowLeft size={24} />
        </Button>
        <h2 className="mb-0">{positionName}</h2>
      </div>

      {/* Tablero Kanban */}
      <KanbanBoard
        steps={steps}
        candidates={candidates}
        onCandidatesUpdate={handleCandidatesUpdate}
      />
    </Container>
  );
};

export default Position;
