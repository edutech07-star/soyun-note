'use client';

import { useState } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import ResultDisplay from '@/components/ResultDisplay';
import { Subject, AnalysisResult } from '@/types';

/**
 * 소윤이의 오답노트 메인 페이지
 * 과목 선택 → 문제 사진 업로드 → 문제 수 선택 → AI 분석 결과 표시
 */
export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [problemCount, setProblemCount] = useState<number>(5);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!selectedSubject || !uploadedImage) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('image', uploadedImage);
    formData.append('subject', selectedSubject);
    formData.append('problemCount', problemCount.toString());

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || '오류가 발생했습니다.');
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setSelectedSubject(null);
    setUploadedImage(null);
    setProblemCount(5);
  };

  const canGenerate = selectedSubject !== null && uploadedImage !== null && !isLoading;

  return (
    <main className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-3xl mx-auto px-4">
        {/* 헤더 */}
        <div className="text-center mb-10">
          <div className="flex items-end justify-center gap-2 mb-2">
            <img src="/mascot.png" alt="마스코트" className="w-36 h-36 object-contain" />
            <img src="/mascot2.png" alt="마스코트2" className="w-36 h-36 object-contain" />
          </div>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-sm mb-4 text-3xl">
            📓
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">소윤이의 오답노트</h1>
          <p className="text-gray-500">
            문제 사진을 올리면 AI가 유사 문제와 핵심 개념을 만들어드려요
          </p>
        </div>

        {/* STEP 1: 과목 선택 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
            STEP 1 · 과목 선택
          </h2>
          <SubjectSelector selected={selectedSubject} onSelect={setSelectedSubject} />
        </div>

        {/* STEP 2: 문제 사진 업로드 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
            STEP 2 · 문제 사진 업로드
          </h2>
          <ImageUploader onImageUpload={setUploadedImage} />
        </div>

        {/* STEP 3: 문제 수 + 생성 버튼 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
            STEP 3 · 문제 생성
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <label className="text-gray-700 font-medium whitespace-nowrap">생성할 문제 수</label>
              <select
                value={problemCount}
                onChange={(e) => setProblemCount(Number(e.target.value))}
                className="border border-gray-200 rounded-xl px-4 py-2 text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent"
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}개
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleAnalyze}
              disabled={!canGenerate}
              className={`flex-1 sm:flex-none py-3 px-8 rounded-xl font-semibold text-base transition-all duration-200 ${
                canGenerate
                  ? 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white shadow-sm hover:shadow-md'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  AI가 분석 중...
                </span>
              ) : (
                '문제 생성하기'
              )}
            </button>
          </div>
          {!selectedSubject && (
            <p className="text-amber-500 text-sm mt-3">⚠️ 과목을 선택해주세요.</p>
          )}
          {selectedSubject && !uploadedImage && (
            <p className="text-amber-500 text-sm mt-3">⚠️ 문제 사진을 업로드해주세요.</p>
          )}
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mb-6">
            <p className="font-medium">오류가 발생했습니다</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        )}

        {/* 분석 결과 */}
        {result && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">분석 결과</h2>
              <button
                onClick={handleReset}
                className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
              >
                처음으로 돌아가기
              </button>
            </div>
            <ResultDisplay result={result} subject={selectedSubject!} />
          </div>
        )}
      </div>
    </main>
  );
}
