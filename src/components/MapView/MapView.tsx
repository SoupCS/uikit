import { useEffect, useRef, useState } from 'react';
import { load } from '@2gis/mapgl';
import styles from './MapView.module.scss';

export interface MapViewProps {
  apiKey?: string;
  initialCenter: readonly [longitude: number, latitude: number];
  initialZoom?: number;
  label?: string;
}

let mapApi: ReturnType<typeof load> | undefined;

function loadMapApi() {
  return (mapApi ??= load('https://mapgl.2gis.com/api/js/v1').catch((error: unknown) => {
    mapApi = undefined;
    throw error;
  }));
}

export function MapView({
  apiKey,
  initialCenter: [longitude, latitude],
  initialZoom = 12,
  label = 'Карта 2ГИС',
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const container = containerRef.current;
    if (!apiKey || !container) return;

    let cancelled = false;
    let destroyMap: (() => void) | undefined;
    setLoading(true);
    setError('');

    function showError(message: string) {
      if (cancelled) return;
      setLoading(false);
      setError(message);
    }

    loadMapApi().then((mapgl) => {
      if (cancelled) return;

      if (!mapgl.isSupported()) {
        showError('Для карты нужен браузер с поддержкой WebGL.');
        return;
      }

      const map = new mapgl.Map(container, {
        key: apiKey,
        center: [longitude, latitude],
        zoom: initialZoom,
      });
      destroyMap = () => map.destroy();
      map.once('styleload', () => {
        if (!cancelled) setLoading(false);
      });
      map.on('styleloaderror', () => showError('Не удалось загрузить карту. Проверьте ключ 2ГИС и подключение к сети.'));
    }).catch(() => showError('Не удалось запустить карту 2ГИС.'));

    return () => {
      cancelled = true;
      destroyMap?.();
    };
  }, [apiKey, longitude, latitude, initialZoom]);

  return (
    <section aria-label={label} className={styles.root}>
      <div ref={containerRef} className={styles.canvas} />
      {!apiKey && <div className={styles.message}>Для отображения карты нужен ключ 2ГИС.</div>}
      {apiKey && error && <div className={styles.message} role="alert">{error}</div>}
      {apiKey && loading && <div className={styles.message} role="status">Загрузка карты…</div>}
    </section>
  );
}
