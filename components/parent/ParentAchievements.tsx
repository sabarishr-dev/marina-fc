'use client';

import { useState } from 'react';
import { Trophy, Copy, Check } from 'lucide-react';
import type { Achievement, Student } from '@/lib/portal/data';

export default function ParentAchievements({
  achievements,
  students,
}: {
  achievements: Achievement[];
  students: Student[];
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyShareText = (achievement: Achievement) => {
    const student = students.find((s) => s.id === achievement.student_id);
    const studentName = student ? student.full_name : 'My child';
    
    const text = `🏆 Proud Parent Moment! 🌟

So thrilled to share that ${studentName} just achieved: "${achievement.title}" at Marina Football Club! ⚽️🔥

${achievement.description ? `"${achievement.description}"\n\n` : ''}Super proud of the hard work and dedication! Keep shining! ⭐️

#MarinaFC #FootballAcademy #YouthSports #ProudParent #FootballLife`;

    navigator.clipboard.writeText(text);
    setCopiedId(achievement.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  if (!achievements.length) {
    return <p className="text-slate-400">No achievements have been published yet.</p>;
  }

  return (
    <div className="space-y-4">
      {achievements.map((achievement) => {
        const student = students.find((s) => s.id === achievement.student_id);
        return (
          <div
            key={achievement.id}
            className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-5 transition hover:border-emerald-500/50"
          >
            {/* Background Accent Gradient */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-bl-full pointer-events-none" />

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <Trophy size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-slate-100 text-base">{achievement.title}</h4>
                  <span className="text-xs text-slate-400 shrink-0">
                    {new Date(achievement.achieved_on).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                {student && (
                  <p className="text-xs font-semibold text-emerald-400 mt-0.5">
                    For: {student.full_name} ({student.program})
                  </p>
                )}
                {achievement.description && (
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {achievement.description}
                  </p>
                )}

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-black tracking-widest text-slate-500">
                    Marina FC Honors
                  </span>
                  <button
                    onClick={() => copyShareText(achievement)}
                    className="flex items-center gap-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500 px-3 py-1.5 text-xs text-slate-300 hover:text-emerald-400 transition cursor-pointer"
                  >
                    {copiedId === achievement.id ? (
                      <>
                        <Check size={14} className="text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy Share Caption</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
