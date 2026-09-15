import React from 'react';
import { useLanguage } from '../context/LanguageContext';

type JobEntry = {
  id: string;
  taskCount: number;
};

type EduEntry = {
  id: string;
};

const jobs: JobEntry[] = [
  { id: '1', taskCount: 7 },
  { id: '2', taskCount: 5 }
];

const education: EduEntry[] = [
  { id: '1' },
  { id: '2' }
];

export function Experience() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-8">{t('experience.workTitle')}</h2>
        <div className="space-y-8">
          {jobs.map((job) => {
            const prefix = `experience.job${job.id}`;
            const tasks = Array.from({ length: job.taskCount }, (_, i) =>
              t(`${prefix}.task${i + 1}`)
            );

            return (
              <div key={job.id} className="bg-secondary rounded-lg p-6">
                <h3 className="text-xl font-semibold">{t(`${prefix}.company`)}</h3>
                <p className="text-primary mt-1">{t(`${prefix}.position`)}</p>
                <p className="text-sm text-foreground/70 mt-1">{t(`${prefix}.duration`)}</p>

                <div className="mt-4">
                  <p className="font-medium mb-2">{t(`${prefix}.tasksLabel`)}</p>
                  <ul className="space-y-2">
                    {tasks.map((text, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-8">{t('experience.educationTitle')}</h2>
        <div className="space-y-8">
          {education.map((edu) => {
            const prefix = `education.edu${edu.id}`;
            return (
              <div key={edu.id} className="bg-secondary rounded-lg p-6">
                <h3 className="text-xl font-semibold">{t(`${prefix}.institution`)}</h3>
                <p className="text-primary mt-1">{t(`${prefix}.degree`)}</p>
                <p className="text-sm text-foreground/70 mt-1">{t(`${prefix}.duration`)}</p>
                <p className="mt-4">{t(`${prefix}.description`)}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}