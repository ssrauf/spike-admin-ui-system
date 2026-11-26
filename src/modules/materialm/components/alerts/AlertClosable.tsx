/**
 * AlertClosable — the bordered, titled, dismissible Materialm alert example.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/ui-components/alert/Closable.vue.
 * Reset remounts MAlert, matching the source's v-model reset button.
 */
import { useState } from 'react';
import MButton from '../shared/MButton';
import MAlert from '../shared/MAlert';

const body = 'Aenean imperdiet. Quisque id odio. Cras dapibus. Pellentesque ut neque. Cras dapibus. Vivamus consectetuer hendrerit lacus. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non';

export default function AlertClosable() {
  const [visible, setVisible] = useState(true);
  const [version, setVersion] = useState(0);
  return visible ? (
    <MAlert
      key={version}
      color="primary"
      variant="tonal"
      border="start"
      title="Closable Alert"
      closable
      onClose={() => setVisible(false)}
    >
      {body}
    </MAlert>
  ) : (
    <MButton variant="flat" color="primary" onClick={() => { setVersion((current) => current + 1); setVisible(true); }}>
      Reset
    </MButton>
  );
}
