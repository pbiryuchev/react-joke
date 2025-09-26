import { useState } from 'react';
import { If } from '../components/if';

export const IfExample = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <section>
      <If condition={isVisible} else={<div>Default</div>}>
        <div>React</div>
      </If>
      <If condition={isVisible}>
        {(condition) => (
          <div className={condition ? 'text-rose-500' : ''}>Angular</div>
        )}
      </If>

      <button
        type="button"
        className="px-4 py-2 border-amber-500 border-2 bg-amber-400/40 hover:bg-amber-400/70 transition-colors cursor-pointer rounded-md"
        onClick={() => setIsVisible(!isVisible)}
      >
        Переключить видимость
      </button>
    </section>
  );
};
