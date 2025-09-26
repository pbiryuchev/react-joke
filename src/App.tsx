import { ForExample } from './examples/for-example';
import { IfExample } from './examples/if-example';
import { SwitchExample } from './examples/switch-example';

function App() {
  return (
    <main className="flex gap-20">
      <IfExample />
      <ForExample />
      <SwitchExample />
    </main>
  );
}

export default App;
