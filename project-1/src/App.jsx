import React from 'react';
import { CenteredHero, CenteredScreenshot, LeftAlignedHero, FormHero, DarkHero, BorderHero } from './Heroes';

function App() {
  return (
    <main>
      <h1 className="visually-hidden">Heroes examples</h1>
      
      <CenteredHero />
      <div className="b-example-divider"></div>
      
      <CenteredScreenshot />
      <div className="b-example-divider"></div>
      
      <LeftAlignedHero />
      <div className="b-example-divider"></div>
      
      <FormHero />
      <div className="b-example-divider"></div>

      <BorderHero />
      <div className="b-example-divider"></div>
      
      <DarkHero />
    </main>
  );
}

export default App;
