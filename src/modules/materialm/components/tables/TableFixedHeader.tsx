/**
 * TableFixedHeader — Materialm's 300px fixed-header dessert table.
 * ----------------------------------------------------------------------------
 * Port of the fixed-header table in vendor/materialm-nuxtjs-free/pages/ui/Tables.vue.
 */
import VTable from '../shared/VTable';
import { desserts } from './TableGeneral';

export default function TableFixedHeader() {
  return (
    <VTable fixedHeader height={300}>
      <thead><tr><th>Name</th><th>Calories</th></tr></thead>
      <tbody>{desserts.map((item) => <tr key={item.name}><td>{item.name}</td><td>{item.calories}</td></tr>)}</tbody>
    </VTable>
  );
}
