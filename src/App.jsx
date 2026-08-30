import React, { useState } from 'react';
import { BackgroundEffects } from './components/BackgroundEffects';
import { AudioPlayer } from './components/AudioPlayer';
import { BookContainer } from './components/BookContainer';

export function App() {
  const [triggerAudio, setTriggerAudio] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#FAF6F0] selection:bg-[#FCE7F0] selection:text-[#E56B6F]">
      {/* Ambient background particles & texture */}
      <BackgroundEffects />

      {/* Floating Audio Control Player */}
      <AudioPlayer autoPlayTrigger={triggerAudio} />

      {/* Main Interactive Book Experience */}
      <BookContainer onTriggerAudio={() => setTriggerAudio(true)} />
    </div>
  );
}

export default App;
