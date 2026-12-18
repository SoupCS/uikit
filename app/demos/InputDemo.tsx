import { useState, type FormEvent } from 'react';
import { Button, Input, Modal } from '../../src';

function FormExample() {
  const [preview, setPreview] = useState<{ name: string; email: string } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPreview({ name: String(data.get('name')).trim(), email: String(data.get('email')).trim() });
  }

  return (
    <section className="panel" aria-labelledby="form-title">
      <h2 id="form-title">Форма</h2>
      <form className="example-form" onSubmit={handleSubmit}>
        <Input label="Имя" name="name" autoComplete="name" pattern={'.*\\S.*'} required />
        <Input label="Почта" name="email" type="email" autoComplete="email" required />
        <Button type="submit">Предпросмотр</Button>
      </form>
      <Modal title="Предпросмотр формы" open={preview !== null} onClose={() => setPreview(null)}>
        {preview && (
          <dl className="preview-data">
            <dt>Имя</dt><dd>{preview.name}</dd>
            <dt>Почта</dt><dd>{preview.email}</dd>
          </dl>
        )}
      </Modal>
    </section>
  );
}

export function InputDemo() {
  const [name, setName] = useState('');

  return (
    <div className="input-demo">
      <FormExample />
      <section className="panel demo-content" aria-labelledby="input-examples-title">
        <h2 id="input-examples-title">Состояния поля</h2>
        <Input
          label="Имя в примере"
          placeholder="Введите имя"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <p>Имя: {name || '—'}</p>
        <Input label="Почта с ошибкой" type="email" defaultValue="name@" error="Введите полный адрес почты" />
        <Input label="Недоступное поле" disabled />
      </section>
    </div>
  );
}
