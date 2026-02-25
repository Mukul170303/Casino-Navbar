import React, { useState } from 'react';

const BlackjackIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#5eead4" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform -rotate-12">
    <rect x="3" y="3" width="12" height="16" rx="2" />
    <path d="M7 8h.01M7 12h.01M7 16h.01" />
    <rect x="9" y="5" width="12" height="16" rx="2" className="transform rotate-12 bg-[#0b0e14]" fill="#0b0e14" />
    <text x="11" y="14" fontSize="8" fill={active ? "#5eead4" : "currentColor"} stroke="none" fontWeight="bold">21</text>
  </svg>
);

const SlotsIcon = ({ active }) => (
  <svg width="24" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <text x="0" y="18" fontSize="16" fill={active ? "#5eead4" : "currentColor"} stroke="none" fontWeight="bold" fontStyle="italic">777</text>
  </svg>
);

const PokerIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#5eead4" : "currentColor"} strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="7" strokeDasharray="2 2" />
    <path d="M12 7C12 7 9 10 9 12.5C9 14.43 10.34 16 12 16C13.66 16 15 14.43 15 12.5C15 10 12 7 12 7Z" fill={active ? "#5eead4" : "currentColor"} stroke="none" />
  </svg>
);

const BaccaratIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#5eead4" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" className="transform rotate-45" />
    <circle cx="12" cy="12" r="3" fill={active ? "#5eead4" : "currentColor"} stroke="none" />
  </svg>
);

const RouletteIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#5eead4" : "currentColor"} strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="3" fill={active ? "#5eead4" : "currentColor"} stroke="none" />
    <path d="M12 2v7M12 15v7M2 12h7M15 12h7M4.93 4.93l4.95 4.95M14.12 14.12l4.95 4.95M4.93 19.07l4.95-4.95M14.12 9.88l4.95-4.95" />
  </svg>
);

const CasinoNavbar = () => {
  const [activeTab, setActiveTab] = useState('blackjack');
  const [hoveredTab, setHoveredTab] = useState(null);

  const tabs = [
    { id: 'blackjack', label: 'Blackjack', icon: BlackjackIcon },
    { id: 'slots', label: 'Slots', icon: SlotsIcon },
    { id: 'poker', label: 'Poker', icon: PokerIcon },
    { id: 'baccarat', label: 'Baccarat', icon: BaccaratIcon },
    { id: 'roulette', label: 'Roulette', icon: RouletteIcon },
  ];

  const activeIndex = tabs.findIndex(tab => tab.id === activeTab);
  const hoverIndex = tabs.findIndex(tab => tab.id === hoveredTab);
  const dotIndex = hoverIndex !== -1 ? hoverIndex : activeIndex;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#07090D] p-8 font-sans">
      <div 
        className="flex flex-col items-center w-max"
        onMouseLeave={() => setHoveredTab(null)}
      >
        <nav className="flex items-stretch bg-[#0B0E14] border border-[#2A2E39] rounded-lg h-14 shadow-lg w-full relative z-10">
          {tabs.map((tab, index) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <React.Fragment key={tab.id}>
                <button
                  onClick={() => setActiveTab(tab.id)}
                  onMouseEnter={() => setHoveredTab(tab.id)}
                  className={`relative flex items-center justify-center gap-2 w-36 px-4 transition-all duration-300 group
                    ${isActive ? 'text-white' : 'text-[#6B7280] hover:text-[#9CA3AF]'}`}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-linear-to-t from-[#5eead4]/10 to-transparent pointer-events-none rounded-b-lg" />
                  )}

                  {isActive && (
                    <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#5eead4] shadow-[0_-2px_8px_2px_rgba(94,234,212,0.4)]" />
                  )}
                  
                  <span className={`z-10 transition-colors duration-300 ${isActive ? 'text-[#5eead4]' : 'text-[#6B7280] group-hover:text-[#9CA3AF]'}`}>
                    <Icon active={isActive} />
                  </span>

                  <span className={`z-10 font-medium tracking-wide transition-colors duration-300 ${isActive ? 'text-white' : 'text-[#6B7280] group-hover:text-[#9CA3AF]'}`}>
                    {tab.label}
                  </span>
                </button>

                {index < tabs.length - 1 && (
                  <div className="flex items-center">
                    <div className="h-5 w-1px bg-[#2A2E39]" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        <div className="relative w-full h-2px bg-[#2A2E39] mt-8 rounded-full">
          <div 
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-[#5eead4] rounded-full ring-4 ring-[#07090D] shadow-[0_0_16px_5px_rgba(94,234,212,0.3)] transition-all duration-300 ease-out z-20"
            style={{ 
              left: `${(dotIndex * 20) + 10}%`, 
              transform: 'translate(-50%, -50%)' 
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CasinoNavbar;