import { useState } from 'react';
import { Button, Modal } from '../../src';

export function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="panel">
      <Button onClick={() => setOpen(true)}>Открыть окно</Button>
      <Modal title="Модальное окно" open={open} onClose={() => setOpen(false)}>
        <p>Окно можно закрыть кнопкой × или клавишей Escape.</p>
      </Modal>
    </div>
  );
}
