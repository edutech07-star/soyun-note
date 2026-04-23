'use client';

import { Subject } from '@/types';

const SUBJECTS: {
  name: Subject;
  emoji: string;
  inactiveClass: string;
  activeClass: string;
}[] = [
  {
    name: '국어',
    emoji: '📖',
    inactiveClass: 'border-blue-300 text-blue-600 hover:bg-blue-50',
    activeClass: 'bg-blue-500 text-white border-blue-500',
  },
  {
    name: '영어',
    emoji: '🌎',
    inactiveClass: 'border-green-300 text-green-600 hover:bg-green-50',
    activeClass: 'bg-green-500 text-white border-green-500',
  },
  {
    name: '수학',
    emoji: '📐',
    inactiveClass: 'border-purple-300 text-purple-600 hover:bg-purple-50',
    activeClass: 'bg-purple-500 text-white border-purple-500',
  },
  {
    name: '과학',
    emoji: '🔬',
    inactiveClass: 'border-orange-300 text-orange-600 hover:bg-orange-50',
    activeClass: 'bg-orange-500 text-white border-orange-500',
  },
  {
    name: '역사',
    emoji: '🏛️',
    inactiveClass: 'border-amber-400 text-amber-700 hover:bg-amber-50',
    activeClass: 'bg-amber-600 text-white border-amber-600',
  },
];

interface Props {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

/**
 * @param selected 현재 선택된 과목
 * @param onSelect 과목 선택 콜백
 */
export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div className="flex gap-3 flex-wrap">
      {SUBJECTS.map(({ name, emoji, inactiveClass, activeClass }) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className={`px-6 py-2.5 rounded-full border-2 font-semibold text-base transition-all duration-200 flex items-center gap-2 ${
            selected === name ? activeClass : `bg-white ${inactiveClass}`
          }`}
        >
          <span>{emoji}</span>
          <span>{name}</span>
        </button>
      ))}
    </div>
  );
}
