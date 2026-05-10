'use client';

interface Props {
  active: string;
  onChange: (category: string) => void;
}

const categories = [
  { id: 'all', label: 'All' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'admin', label: 'Admin' },
  { id: 'student', label: 'Students' },
  { id: 'parent', label: 'Parents' },
  { id: 'assessment', label: 'Assessment' },
];

export default function CategoryFilter({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center mb-6 sm:mb-8 px-2">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
            active === cat.id
              ? 'bg-blue-500 text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
