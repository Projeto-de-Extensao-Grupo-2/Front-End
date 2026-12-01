import React from 'react';
import { Header } from '../components/Header';
import { LocationHero } from '../components/localizacao/LocationHero';
import { LocationMainGrid } from '../components/localizacao/LocationMainGrid';
import { TransitGuide } from '../components/localizacao/TransitGuide';
import { NeighborhoodBanner } from '../components/localizacao/NeighborhoodBanner';
import { LocationFooter } from '../components/localizacao/LocationFooter';
import { useSpeechNarrator, LOCATION_SPEECH_TEXT } from '../hooks/useSpeechNarrator';
import '../styles/siteInstitucional.css';

export function LocalizacaoPage({ onNavigate }) {
  const { isSpeaking, toggleSpeech } = useSpeechNarrator(LOCATION_SPEECH_TEXT);

  return (
    <div className="bg-[#0b0c0e] font-sans text-white antialiased selection:bg-primary-container selection:text-white min-h-screen">
      <Header
        activePage="localizacao"
        isSpeaking={isSpeaking}
        onNavigate={onNavigate}
        onToggleSpeech={toggleSpeech}
      />
      <main className="w-full pt-20 bg-[#0b0c0e]">
        <div className="flex flex-col w-full">
          <LocationHero isSpeaking={isSpeaking} onToggleSpeech={toggleSpeech} />
          <LocationMainGrid />
          <TransitGuide />
          <NeighborhoodBanner />
        </div>
      </main>
      <LocationFooter onToggleSpeech={toggleSpeech} />
    </div>
  );
}
