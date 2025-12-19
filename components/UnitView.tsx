
import React from 'react';
import { CURRICULUM_UNITS } from '../constants';

const UnitView: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Curriculum Breakdown</h2>
        <p className="text-slate-500 mt-2">Explore the 7 core units defined in the textbook.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CURRICULUM_UNITS.map((unit) => (
          <div key={unit.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">UNIT {unit.id}</span>
              <span className="text-slate-400 text-sm italic">Page {unit.page}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{unit.title}</h3>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed">{unit.description}</p>
            <div className="flex flex-wrap gap-2">
              {unit.topics.map((topic, i) => (
                <span key={i} className="bg-slate-100 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-medium">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UnitView;
