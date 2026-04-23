export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export interface KeyConcept {
  title: string;
  description: string;
}

export interface Problem {
  number: number;
  question: string;
  choices?: string[] | null;
  answer: string;
  explanation: string;
}

export interface FillInBlankProblem {
  number: number;
  sentence: string;
  answer: string;
  hint?: string;
}

export interface AnalysisResult {
  topicAnalysis: string;
  keyConcepts: KeyConcept[];
  similarProblems: Problem[];
  fillInTheBlank: FillInBlankProblem[];
}
