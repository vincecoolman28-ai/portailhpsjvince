import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import DirectoryView from './components/views/DirectoryView';
import MapView from './components/views/MapView';
import DrhView from './components/views/DrhView';
import SecretariatsView from './components/views/SecretariatsView';
import GlobalSearch from './components/GlobalSearch';
import { 
  GuardsView, 
  ConsultationView, 
  UsefulNumbersView, 
  EncadrementView, 
  ServicesView, 
  ChefsView, 
  CadresView,
  LosserandView
} from './components/views/StaticDataViews';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.ANNUAIRE);

  const renderView = () => {
    switch (currentView) {
      case ViewState.ANNUAIRE: return <DirectoryView />;
      case ViewState.PLAN: return <MapView />;
      case ViewState.DRH: return <DrhView />;
      case ViewState.GARDES: return <GuardsView />;
      case ViewState.CONSULTATIONS: return <ConsultationView />;
      case ViewState.UTILES: return <UsefulNumbersView />;
      case ViewState.SECRETARIATS: return <SecretariatsView />;
      case ViewState.ENCADREMENT: return <EncadrementView />;
      case ViewState.SERVICES: return <ServicesView />;
      case ViewState.CHEFS: return <ChefsView />;
      case ViewState.CADRES: return <CadresView />;
      case ViewState.LOSSERAND: return <LosserandView />;
      default: return <DirectoryView />;
    }
  };

  return (
    <div className="min-h-screen text-gray-100 flex flex-col font-sans relative">
      <Header />
      <Navigation currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
        {renderView()}
      </main>

      <GlobalSearch setView={setCurrentView} />

      <footer className="bg-slate-900/90 border-t border-slate-700 p-4 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Hôpital Paris Saint-Joseph - Portal V2
      </footer>
    </div>
  );
};

export default App;