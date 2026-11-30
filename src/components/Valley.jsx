import { useEffect, useRef } from 'react';

export default function Valley({ valleyRef, onReady, onIntroDone, onError }) {
  const hostRef = useRef(null);
  const callbacks = useRef({});
  callbacks.current = { onReady, onIntroDone, onError };

  useEffect(() => {
    let cancelled = false;
    let valley = null;

    // loaded on demand so three.js ships as its own chunk
    import('../scene/createValley.js')
      .then(({ createValley }) => {
        if (cancelled) return;
        valley = createValley(hostRef.current, {
          onReady: () => callbacks.current.onReady(),
          onIntroDone: () => callbacks.current.onIntroDone(),
        });
        valleyRef.current = valley;
      })
      .catch((err) => {
        console.error('Valley scene failed to start:', err);
        if (!cancelled) callbacks.current.onError();
      });

    return () => {
      cancelled = true;
      valley?.destroy();
      valleyRef.current = null;
    };
  }, [valleyRef]);

  return (
    <div className="valley" aria-hidden="true">
      <div className="valley-canvas" ref={hostRef} />
    </div>
  );
}
