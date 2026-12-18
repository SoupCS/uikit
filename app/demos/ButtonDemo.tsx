import { useState } from 'react';
import { Button } from '../../src';

export function ButtonDemo() {
  const [clicks, setClicks] = useState(0);

  function addClick() {
    setClicks(clicks + 1);
  }

  return (
    <div className="panel demo-content">
      <p aria-live="polite">Нажатий: {clicks}</p>
      <div className="button-examples">
        <Button onClick={addClick}>Нажать</Button>
        <Button variant="secondary" onClick={() => setClicks(0)}>Сбросить</Button>
        <Button size="sm" onClick={addClick}>Маленькая</Button>
        <Button disabled>Недоступна</Button>
      </div>
    </div>
  );
}
