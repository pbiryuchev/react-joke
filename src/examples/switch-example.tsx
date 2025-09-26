import { useState } from 'react';
import { Switch } from '../components/switch';

type Status = 'loading' | 'success' | 'error';

export const SwitchExample = () => {
  const [status, setStatus] = useState<Status>('loading');

  return (
    <section>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as Status)}
      >
        <option value="loading">Loading</option>
        <option value="success">Success</option>
        <option value="error">Error</option>
      </select>
      <Switch value={status}>
        <Switch.Case value="loading">
          <div>Loading data...</div>
        </Switch.Case>

        <Switch.Case value="success">
          <div>Operation completed successfully!</div>
        </Switch.Case>

        <Switch.Default>
          <div>An error occurred</div>
        </Switch.Default>
      </Switch>
      // TODO
      {/* <Switch value={score}>
        <Switch.Case condition={(s) => s >= 90}>
          <div>Grade: A</div>
        </Switch.Case>

        <Switch.Case condition={(s) => s >= 80 && s < 90}>
          <div>Grade: B</div>
        </Switch.Case>

        <Switch.Case condition={(s) => s >= 70 && s < 80}>
          <div>Grade: C</div>
        </Switch.Case>

        <Switch.Case condition={(s) => s >= 60 && s < 70}>
          <div>Grade: D</div>
        </Switch.Case>

        <Switch.Case condition={(s) => s < 60}>
          <div>Grade: F</div>
        </Switch.Case>
      </Switch> */}
    </section>
  );
};
