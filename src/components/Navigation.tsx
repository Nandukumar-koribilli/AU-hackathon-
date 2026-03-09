'use client';

interface NavigationProps {
  hasAssessment: boolean;
  onReset: () => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function Navigation({ hasAssessment, onReset, activeSection, onSectionChange }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={onReset}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-sm">RM</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none group-hover:text-brand-400 transition-colors">
              Raitu Mitra
            </h1>
            <p className="text-[10px] text-gray-500 font-medium">Crop Insurance Risk Engine</p>
          </div>
        </button>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {hasAssessment ? (
            <>
              <NavButton active={activeSection === 'dashboard'} onClick={() => onSectionChange('dashboard')}>
                Dashboard
              </NavButton>
              <button
                onClick={() => { onReset(); }}
                className="ml-3 px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold rounded-lg transition-all"
              >
                + New Assessment
              </button>
            </>
          ) : (
            <>
              <NavButton active={activeSection === 'hero'} onClick={() => onSectionChange('hero')}>
                Home
              </NavButton>
              <NavButton active={activeSection === 'input'} onClick={() => onSectionChange('input')}>
                Assess Risk
              </NavButton>
            </>
          )}
        </div>

        {/* Mobile menu */}
        <div className="md:hidden">
          {hasAssessment ? (
            <button
              onClick={onReset}
              className="px-3 py-1.5 bg-brand-600 text-white text-xs font-semibold rounded-lg"
            >
              New
            </button>
          ) : (
            <button
              onClick={() => onSectionChange(activeSection === 'hero' ? 'input' : 'hero')}
              className="px-3 py-1.5 glass text-gray-300 text-xs font-semibold rounded-lg"
            >
              {activeSection === 'hero' ? 'Assess Risk' : 'Home'}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavButton({ children, active, onClick }: { children: React.ReactNode; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
        active
          ? 'text-brand-400 bg-brand-500/10'
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
    >
      {children}
    </button>
  );
}
