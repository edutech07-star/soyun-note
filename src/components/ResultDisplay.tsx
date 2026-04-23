'use client';

import { useState } from 'react';
import { AnalysisResult } from '@/types';

interface Props {
  result: AnalysisResult;
  subject: string;
}

/**
 * @param result AI 분석 결과
 * @param subject 선택된 과목
 */
export default function ResultDisplay({ result }: Props) {
  const [revealedAnswers, setRevealedAnswers] = useState<Set<string>>(new Set());

  const toggleReveal = (key: string) => {
    setRevealedAnswers((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 주제 분석 */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span className="text-2xl">📚</span> 주제 분석
        </h2>
        <div className="bg-blue-50 rounded-xl p-4">
          <p className="text-gray-700 leading-relaxed">{result.topicAnalysis}</p>
        </div>
      </div>

      {/* 핵심 개념 */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">💡</span> 핵심 개념
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {result.keyConcepts.map((concept, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-1.5 flex items-center gap-1.5">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full text-xs flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                {concept.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{concept.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 유사 문제 */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">📝</span> 유사 문제
          <span className="text-sm font-normal text-gray-400">
            ({result.similarProblems.length}문제)
          </span>
        </h2>
        <div className="space-y-4">
          {result.similarProblems.map((problem) => {
            const key = `problem-${problem.number}`;
            const revealed = revealedAnswers.has(key);
            return (
              <div key={problem.number} className="border border-gray-200 rounded-xl p-5">
                <p className="font-medium text-gray-800 mb-3 leading-relaxed">
                  <span className="text-blue-500 font-bold mr-1">{problem.number}.</span>
                  {problem.question}
                </p>
                {problem.choices && problem.choices.length > 0 && (
                  <ul className="space-y-1.5 mb-3 pl-2">
                    {problem.choices.map((choice, i) => (
                      <li key={i} className="text-gray-600 text-sm">
                        {choice}
                      </li>
                    ))}
                  </ul>
                )}
                <button
                  onClick={() => toggleReveal(key)}
                  className={`text-sm font-medium px-4 py-1.5 rounded-lg transition-colors ${
                    revealed
                      ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {revealed ? '정답 숨기기 ▲' : '정답 보기 ▼'}
                </button>
                {revealed && (
                  <div className="mt-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <p className="text-blue-800 font-semibold text-sm">
                      정답: <span className="text-blue-600">{problem.answer}</span>
                    </p>
                    <p className="text-gray-600 text-sm mt-1.5 leading-relaxed">
                      {problem.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 빈칸 채우기 */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">✏️</span> 빈칸 채우기
          <span className="text-sm font-normal text-gray-400">(핵심 개념 10문제)</span>
        </h2>
        <div className="space-y-3">
          {result.fillInTheBlank.map((item) => {
            const key = `fill-${item.number}`;
            const revealed = revealedAnswers.has(key);
            return (
              <div key={item.number} className="border border-gray-200 rounded-xl p-4">
                <p className="text-gray-800 mb-2 leading-relaxed">
                  <span className="text-green-600 font-bold mr-1">{item.number}.</span>
                  {item.sentence}
                </p>
                {item.hint && (
                  <p className="text-gray-400 text-xs mb-2 italic">힌트: {item.hint}</p>
                )}
                <button
                  onClick={() => toggleReveal(key)}
                  className={`text-sm font-medium px-4 py-1.5 rounded-lg transition-colors ${
                    revealed
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {revealed ? '정답 숨기기 ▲' : '정답 보기 ▼'}
                </button>
                {revealed && (
                  <div className="mt-2 p-3 bg-green-50 rounded-lg border border-green-100">
                    <p className="text-green-800 text-sm font-semibold">
                      정답: <span className="text-green-600">{item.answer}</span>
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
