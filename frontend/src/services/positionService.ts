import axios from 'axios';

const API_BASE_URL = 'http://localhost:3010';

export interface InterviewStep {
  id: number;
  name: string;
  orderIndex: number;
}

export interface InterviewFlow {
  id: number;
  description: string;
  interviewSteps: InterviewStep[];
}

export interface InterviewFlowResponse {
  positionName: string;
  interviewFlow: InterviewFlow;
}

export interface Candidate {
  id: number;
  fullName: string;
  currentInterviewStep: string;
  averageScore: number;
  applicationId: number;
}

export const getInterviewFlowByPosition = async (positionId: number): Promise<InterviewFlowResponse> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/positions/${positionId}/interviewflow`);
    return response.data;
  } catch (error: any) {
    throw new Error(`Error al obtener el flujo de entrevistas: ${error.response?.data?.message || error.message}`);
  }
};

export const getCandidatesByPosition = async (positionId: number): Promise<Candidate[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/positions/${positionId}/candidates`);
    return response.data;
  } catch (error: any) {
    throw new Error(`Error al obtener los candidatos: ${error.response?.data?.message || error.message}`);
  }
};

export const updateCandidateStage = async (
  candidateId: number,
  applicationId: number,
  currentInterviewStep: number
): Promise<void> => {
  try {
    await axios.put(`${API_BASE_URL}/candidates/${candidateId}`, {
      applicationId: applicationId.toString(),
      currentInterviewStep: currentInterviewStep.toString()
    });
  } catch (error: any) {
    throw new Error(`Error al actualizar la fase del candidato: ${error.response?.data?.message || error.message}`);
  }
};
