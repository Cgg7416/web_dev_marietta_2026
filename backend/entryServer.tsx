import { renderToString } from 'react-dom/server';

import { App } from '../src/main';

export const render = () => {
  return renderToString(<App />);
};