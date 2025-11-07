import React from 'react';


const NavButton = ({ page, currentPage, onNavigate, children }) => {
  const isActive = currentPage === page;
  const baseClasses =
    "px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500";
  const activeClasses = "bg-indigo-600 text-white shadow-lg";
  const inactiveClasses = "text-gray-300 hover:bg-gray-700 hover:text-white";

  return (
    <button
      onClick={() => onNavigate(page)}
      className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
    >
      {children}
    </button>
  );
};


const Header = ({ currentPage, onNavigate }) => {
  return (
    <header className="bg-gray-800/80 backdrop-blur-sm shadow-md sticky top-0 z-10">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-indigo-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
              <span className="text-white text-xl font-bold">PokeFeedback</span>
            </div>
          </div>

          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavButton
                page="search"
                currentPage={currentPage}
                onNavigate={onNavigate}
              >
                Pesquisar Pokémon
              </NavButton>
              <NavButton
                page="feedback"
                currentPage={currentPage}
                onNavigate={onNavigate}
              >
                Enviar Feedback
              </NavButton>
            </div>
          </div>

        
          <div className="md:hidden flex items-center space-x-2">
            <NavButton
              page="search"
              currentPage={currentPage}
              onNavigate={onNavigate}
            >
              Pesquisar
            </NavButton>
            <NavButton
              page="feedback"
              currentPage={currentPage}
              onNavigate={onNavigate}
            >
              Feedback
            </NavButton>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;