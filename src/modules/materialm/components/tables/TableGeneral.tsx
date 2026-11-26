/**
 * TableGeneral — Materialm's plain dessert table.
 * ----------------------------------------------------------------------------
 * Port of the general table in vendor/materialm-nuxtjs-free/pages/ui/Tables.vue.
 * The exported rows are shared by the dark and fixed-header variants.
 */
import VTable from '../shared/VTable';

export const desserts = [
  { name: 'Frozen Yogurt', calories: 159 },
  { name: 'Ice cream sandwich', calories: 237 },
  { name: 'Eclair', calories: 262 },
  { name: 'Cupcake', calories: 305 },
  { name: 'Gingerbread', calories: 356 },
  { name: 'Jelly bean', calories: 375 },
  { name: 'Lollipop', calories: 392 },
  { name: 'Honeycomb', calories: 408 },
  { name: 'Donut', calories: 452 },
  { name: 'KitKat', calories: 518 },
] as const;

export default function TableGeneral() {
  return (
    <VTable>
      <thead><tr><th>Name</th><th>Calories</th></tr></thead>
      <tbody>{desserts.map((item) => <tr key={item.name}><td>{item.name}</td><td>{item.calories}</td></tr>)}</tbody>
    </VTable>
  );
}
