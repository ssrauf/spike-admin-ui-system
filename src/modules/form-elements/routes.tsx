/**
 * Routes — module: form-elements.
 * -----------------------------------------------------------------------------
 * Form elements: autocomplete, button, checkbox, radio, date-time, slider,
 * switch. Reference screenshots: 056, 057, 058, 059, 060, 061, 062, 063.
 * Every route uses the existing full admin shell; paths mirror the address bar.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  {
    path: '/forms/form-elements/autocomplete',
    title: 'AutoComplete',
    layout: 'full',
    screenshots: ['056'],
    element: lazyPage(() => import('./pages/AutocompletePage')),
  },
  {
    path: '/forms/form-elements/button',
    title: 'Button',
    layout: 'full',
    screenshots: ['057', '058'],
    element: lazyPage(() => import('./pages/ButtonPage')),
  },
  {
    path: '/forms/form-elements/checkbox',
    title: 'Checkbox',
    layout: 'full',
    screenshots: ['059'],
    element: lazyPage(() => import('./pages/CheckboxPage')),
  },
  {
    path: '/forms/form-elements/radio',
    title: 'Radio',
    layout: 'full',
    screenshots: ['060'],
    element: lazyPage(() => import('./pages/RadioPage')),
  },
  {
    path: '/forms/form-elements/date-time',
    title: 'Date Time',
    layout: 'full',
    screenshots: ['061'],
    element: lazyPage(() => import('./pages/DateTimePage')),
  },
  {
    path: '/forms/form-elements/slider',
    title: 'Slider',
    layout: 'full',
    screenshots: ['062'],
    element: lazyPage(() => import('./pages/SliderPage')),
  },
  {
    path: '/forms/form-elements/switch',
    title: 'Switch',
    layout: 'full',
    screenshots: ['063'],
    element: lazyPage(() => import('./pages/SwitchPage')),
  },
];

export default routes;
