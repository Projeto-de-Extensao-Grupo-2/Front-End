import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ExperienceSection } from '../components/ExperienceSection';
import { Footer } from '../components/Footer';
import { useSpeechNarrator, HOME_SPEECH_TEXT } from '../hooks/useSpeechNarrator';
import '../styles/siteInstitucional.css';

export function HomePage({ onNavigate }) {
  const { isSpeaking, toggleSpeech } = useSpeechNarrator(HOME_SPEECH_TEXT);

  return (
    <div className="bg-[#0b0c0e] font-sans text-on-surface antialiased selection:bg-primary-container selection:text-white min-h-screen">
      <Header
        activePage="home"
        isSpeaking={isSpeaking}
        onNavigate={onNavigate}
        onToggleSpeech={toggleSpeech}
      />
      <main className="w-full">
        <Hero onNavigate={onNavigate} />
        <ExperienceSection onNavigate={onNavigate} />
      </main>
      <Footer onToggleSpeech={toggleSpeech} />
    </div>
  );
}
