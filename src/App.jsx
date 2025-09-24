import React from 'react';
import Timer from './components/Timer/Timer';
import Calculator from './components/Calculator/Calculator';
import { useCurrentTime } from './customHooks/useCurrentTime';

function App() {

const time = useCurrentTime();

  return (
     <div>
      <Timer time={time} />
      <Calculator />
    </div>
  )
}

export default App;
