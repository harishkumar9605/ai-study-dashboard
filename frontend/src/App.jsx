import { useMemo, useState } from 'react';

const initialTasks = [
  { id: 1, title: 'Finish math revision', deadline: 'Today', priority: 'High', completed: false },
  { id: 2, title: 'Read biology notes', deadline: 'Tomorrow', priority: 'Medium', completed: true },
  { id: 3, title: 'Plan weekly schedule', deadline: 'Friday', priority: 'Low', completed: false }
];

const courses = [
  { id: 1, name: 'React Fundamentals', progress: 76 },
  { id: 2, name: 'Data Structures', progress: 42 },
  { id: 3, name: 'AI Study Planner', progress: 58 }
];

const notes = [
  { id: 1, title: 'React Hooks', summary: 'useState + useEffect basics' },
  { id: 2, title: 'Pomodoro Strategy', summary: 'Focus sessions with short breaks' }
];

function statCard(title, value, subtitle) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-card">
      <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{title}</p>
      <h3 className="mt-4 text-3xl font-semibold text-slate-900">{value}</h3>
      <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}

function progressBar(value) {
  return (
    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
      <div className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const completedCount = useMemo(() => tasks.filter((task) => task.completed).length, [tasks]);
  const streak = 9;
  const studyHours = 22;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col gap-4 rounded-[2rem] bg-gradient-to-r from-slate-900 to-indigo-700 p-8 text-white shadow-xl shadow-slate-900/10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-slate-200/90">AI Study Dashboard</p>
            <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Welcome back, learner.</h1>
            <p className="mt-3 max-w-xl text-slate-100/90">Track tasks, notes, progress and get AI-powered study help in one place.</p>
          </div>
          <div className="grid gap-4 sm:w-72">
            <div className="rounded-[1.75rem] bg-slate-950/80 p-5 text-center shadow-card">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Daily streak</p>
              <p className="mt-3 text-4xl font-semibold">{streak}</p>
            </div>
            <div className="rounded-[1.75rem] bg-white/10 p-5 text-center shadow-card">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Study hrs this week</p>
              <p className="mt-3 text-4xl font-semibold">{studyHours}</p>
            </div>
          </div>
        </header>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.95fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-6 shadow-card">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">AI Assistant</p>
                  <h2 className="mt-3 text-2xl font-semibold text-slate-900">Ask coding doubts, summarize notes, or create plans.</h2>
                </div>
                <button className="rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500">
                  Start chat
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {['Summarize notes', 'Generate plan', 'Explain code'].map((item) => (
                  <div key={item} className="rounded-3xl border border-slate-200 p-4">
                    <p className="text-sm font-semibold text-slate-900">{item}</p>
                    <p className="mt-2 text-sm text-slate-500">Smart assistant support for study workflows.</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[2rem] bg-white p-6 shadow-card">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Task Manager</p>
                    <h3 className="text-xl font-semibold text-slate-900">Your tasks</h3>
                  </div>
                  <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Add task</button>
                </div>
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div key={task.id} className="rounded-3xl border border-slate-200 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-900">{task.title}</p>
                          <p className="text-sm text-slate-500">{task.deadline}</p>
                        </div>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{task.priority}</span>
                      </div>
                      <p className="mt-3 text-sm text-slate-500">{task.completed ? 'Completed' : 'Pending'}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] bg-white p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Learning section</p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">Courses in progress</h3>
                <div className="mt-5 space-y-4">
                  {courses.map((course) => (
                    <div key={course.id} className="rounded-3xl border border-slate-200 p-4">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-slate-900">{course.name}</p>
                        <span className="text-sm font-medium text-slate-500">{course.progress}%</span>
                      </div>
                      {progressBar(course.progress)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] bg-white p-6 shadow-card">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Analytics</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {statCard('Study hours', '22h', 'This week')}
                {statCard('Completed tasks', completedCount, 'Across all categories')}
                {statCard('Weekly score', '87%', 'Performance indicator')}
                {statCard('Focus streak', `${streak} days`, 'Consistent learning')}
              </div>
            </div>
            <div className="rounded-[2rem] bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Notes</p>
                  <h3 className="text-xl font-semibold text-slate-900">Quick notes</h3>
                </div>
                <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">New note</button>
              </div>
              <div className="mt-5 space-y-4">
                {notes.map((note) => (
                  <div key={note.id} className="rounded-3xl border border-slate-200 p-4">
                    <p className="font-semibold text-slate-900">{note.title}</p>
                    <p className="mt-2 text-sm text-slate-500">{note.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
