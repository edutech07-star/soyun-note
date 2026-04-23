'use client';

import { useState, useRef } from 'react';

interface Props {
  onImageUpload: (file: File) => void;
}

/**
 * @param onImageUpload 이미지 파일 선택 콜백
 */
export default function ImageUploader({ onImageUpload }: Props) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('이미지 파일만 업로드 가능합니다.');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    onImageUpload(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <div
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
          isDragging
            ? 'border-blue-400 bg-blue-50'
            : preview
            ? 'border-green-300 bg-green-50'
            : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
        }`}
      >
        {preview ? (
          <div>
            <img
              src={preview}
              alt="업로드된 문제"
              className="max-h-72 mx-auto rounded-lg shadow-sm mb-3"
            />
            <p className="text-green-600 text-sm font-medium">
              ✅ 사진이 업로드되었습니다. 다른 사진을 클릭하여 변경하세요.
            </p>
          </div>
        ) : (
          <div className="text-gray-400 py-4">
            <div className="text-6xl mb-4">📷</div>
            <p className="text-lg font-medium text-gray-600">클릭하거나 사진을 드래그하세요</p>
            <p className="text-sm mt-2 text-gray-400">JPG, PNG, WEBP 지원</p>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = '';
        }}
      />
    </div>
  );
}
