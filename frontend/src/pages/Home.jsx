import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const TaskCard = ({ task, onToggle, onDelete }) => (
  <div className="bg-white/60 backdrop-blur-lg rounded-xl p-5 shadow-soft border border-white/20 transition-all duration-300 hover:shadow-lg animate-in slide-in-from-bottom-4 fade-in">
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-3 flex-1">
        <button
          onClick={() => onToggle(task.id)}
          className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${task.completed ? 'bg-accent border-accent' : 'border-gray-300 hover:border-accent'}`}
        >
          {task.completed && <Icon name="Check" className="w-3 h-3 text-white" />}
        </button>
        <div className="flex-1">
          <h3 className={`text-lg font-semibold text-gray-900 transition-all duration-300 ${task.completed ? 'line-through opacity-50' : ''}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`text-sm text-gray-600 mt-1 transition-all duration-300 ${task.completed ? 'line-through opacity-50' : ''}`}>
              {task.description}
            </p>
          )}
        </div>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="text-gray-400 hover:text-red-500 transition-colors duration-200 p-1 rounded-full hover:bg-red-50"
      >
        <Icon name="Trash2" className="w-4 h-4" />
      </button>
    </div>
  </div>
);

const FilterTabs = ({ activeFilter, onFilterChange, counts }) => {
  const filters = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'active', label: 'Active', count: counts.active },
    { key: 'completed', label: 'Completed', count: counts.completed }
  ];

  return (
    <div className="flex gap-2 bg-white/40 backdrop-blur-sm rounded-full p-1 border border-white/30">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            activeFilter === key
              ? 'bg-primary text-white shadow-md'
              : 'text-gray-700 hover:bg-white/50'
          }`}
        >
          {label} ({count})
        </button>
      ))}
    </div>
  );
};

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('hlo-tasks');
    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      setTasks([
        { id: 1, title: 'Complete project proposal', description: 'Draft and finalize the Q4 proposal document', completed: false },
        { id: 2, title: 'Review design mockups', description: 'Provide feedback on the new dashboard designs', completed: true },
        { id: 3, title: 'Schedule team meeting', description: 'Set up weekly sync for next month', completed: false }
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('hlo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      completed: false
    };
    
    setTasks(prev => [newTask, ...prev]);
    setTitle('');
    setDescription('');
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(task => !task.completed));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === 'all' || 
      (filter === 'active' && !task.completed) || 
      (filter === 'completed' && task.completed);
    
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const counts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-white/20 shadow-sm">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="CheckCircle2" className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">hlo</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-primary font-medium transition-colors">
                Dashboard
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-white to-purple-100 opacity-60" />
        <div className="relative container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-in slide-in-from-bottom-6 fade-in">
              Welcome to <span className="text-primary">hlo</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto animate-in slide-in-from-bottom-6 fade-in animation-delay-200">
              Your minimalist task management companion. Stay organized, stay focused.
            </p>
          </div>
        </div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-30 animate-pulse animation-delay-1000" />
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 md:px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          {/* Task Input Form */}
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-soft border border-white/20 mb-8 animate-in slide-in-from-bottom-4 fade-in">
            <form onSubmit={addTask} className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="What needs to be done?"
                  className="w-full text-xl md:text-2xl font-medium bg-transparent border-0 border-b-2 border-gray-200 focus:border-primary outline-none pb-3 transition-colors duration-300 placeholder-gray-400"
                  autoFocus
                />
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 transition-transform duration-300 origin-center" 
                     style={{ transform: title ? 'scaleX(1)' : 'scaleX(0)' }} />
              </div>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add a description (optional)"
                className="w-full bg-transparent border-0 border-b border-gray-200 focus:border-primary outline-none pb-2 transition-colors duration-300 placeholder-gray-400"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!title.trim()}
                  className="bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Icon name="Plus" className="w-5 h-5" />
                  Add Task
                </button>
              </div>
            </form>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1">
              <div className="relative">
                <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tasks..."
                  className="w-full pl-10 pr-4 py-3 bg-white/60 backdrop-blur-lg rounded-xl border border-white/30 focus:border-primary outline-none transition-colors duration-300"
                />
              </div>
            </div>
            <div className="md:w-96">
              <FilterTabs activeFilter={filter} onFilterChange={setFilter} counts={counts} />
            </div>
          </div>

          {/* Task List */}
          <div className="space-y-3 mb-8">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-16 bg-white/30 backdrop-blur-lg rounded-2xl border border-white/20">
                <Icon name="Inbox" className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">
                  {tasks.length === 0 ? 'No tasks yet. Add one above!' : 'No tasks match your filters.'}
                </p>
              </div>
            ) : (
              filteredTasks.map((task, index) => (
                <div key={task.id} style={{ animationDelay: `${index * 100}ms` }}>
                  <TaskCard task={task} onToggle={toggleTask} onDelete={deleteTask} />
                </div>
              ))
            )}
          </div>

          {/* Clear Completed */}
          {counts.completed > 0 && (
            <div className="text-center animate-in fade-in">
              <button
                onClick={clearCompleted}
                className="text-gray-500 hover:text-red-500 font-medium transition-colors duration-300 flex items-center gap-2 mx-auto"
              >
                <Icon name="Trash2" className="w-4 h-4" />
                Clear {counts.completed} completed {counts.completed === 1 ? 'task' : 'tasks'}
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur-lg border-t border-white/20 py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <span className="flex items-center gap-2">
                  <Icon name="ListTodo" className="w-4 h-4" />
                  {counts.all} total
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="Circle" className="w-4 h-4 text-accent" />
                  {counts.active} active
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="CheckCircle2" className="w-4 h-4 text-gray-400" />
                  {counts.completed} completed
                </span>
              </div>
              <p className="text-sm text-gray-500">
                Built with React & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes animate-in {
          from {
            opacity: 0;
            transform: translateY(1rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-in {
          animation: animate-in 0.6s ease-out forwards;
        }
        
        .slide-in-from-bottom-4 {
          animation: animate-in 0.8s ease-out forwards;
        }
        
        .slide-in-from-bottom-6 {
          animation: animate-in 1s ease-out forwards;
        }
        
        .fade-in {
          animation: animate-in 0.6s ease-out forwards;
        }
        
        .animation-delay-200 {
          animation-delay: 200ms;
        }
        
        .animation-delay-1000 {
          animation-delay: 1000ms;
        }
      `}</style>
    </div>
  );
}