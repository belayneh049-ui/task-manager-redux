import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from './app/store';
import { fetchTasks, addTask, toggleTask, deleteTask, setFilter } from './features/taskSlice';
import { Trash2, CheckCircle, Plus } from 'lucide-react';

export default function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error, filter } = useSelector((state: RootState) => state.tasks);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleAdd = () => {
    // Requirement: Validation (Not empty, at least 3 chars)
    if (inputValue.trim().length >= 3) {
      dispatch(addTask(inputValue));
      setInputValue("");
    }
  };

  const filteredItems = items.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  if (loading) return <div className="p-10 text-center animate-pulse text-indigo-600">Loading Skeletons...</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-8 flex justify-center">
      <div className="w-full max-w-lg bg-white shadow-2xl rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Task Manager Pro</h1>
        
        <div className="flex gap-2 mb-6">
          <input 
            className="flex-1 border-2 border-slate-100 p-2 rounded-lg outline-none focus:border-indigo-500"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a task (min 3 chars)..."
          />
          <button onClick={handleAdd} className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700">
            <Plus />
          </button>
        </div>

        {/* Filter UI */}
        <div className="flex gap-4 mb-6 text-sm font-semibold">
          {['all', 'active', 'completed'].map((f) => (
            <button 
              key={f} 
              onClick={() => dispatch(setFilter(f as any))}
              className={`capitalize ${filter === f ? 'text-indigo-600 underline' : 'text-slate-400'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredItems.map(task => (
            <div key={task.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <span className={task.completed ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}>
                {task.title}
              </span>
              <div className="flex gap-2">
                <button onClick={() => dispatch(toggleTask(task.id))} className="text-green-500"><CheckCircle /></button>
                {!task.completed && (
                  <button onClick={() => dispatch(deleteTask(task.id))} className="text-red-400 hover:text-red-600"><Trash2 /></button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}