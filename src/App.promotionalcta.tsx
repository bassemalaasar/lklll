import React from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import PromotionalCTA from './components/PromotionalCTA';

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const App: React.FC = () => {
  return (
    <CacheProvider value={emotionCache}>
      <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <PromotionalCTA />
      </div>
    </CacheProvider>
  );
};

export default App;