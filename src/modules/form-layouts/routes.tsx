/**
 * Routes — module: form-layouts
 * ----------------------------------------------------------------------------
 * Reference: 064–072. Exact address-bar paths from the reference captures.
 * Customise: add another form demo by extending this list and creating a page
 * wrapper under pages/. All routes use the existing full admin shell.
 */
import type { AppRoute } from '@/routes/types';
import FormLayoutPage from './pages/FormLayoutPage';
import FormVerticalPage from './pages/FormVerticalPage';
import FormWizardPage from './pages/FormWizardPage';
import FormValidationPage from './pages/FormValidationPage';
import TiptapEditorPage from './pages/TiptapEditorPage';

const routes: AppRoute[] = [
  {
    path: '/forms/form-layout',
    title: 'Form Layout',
    layout: 'full',
    screenshots: ['064', '065', '066', '067', '068'],
    element: <FormLayoutPage />,
  },
  {
    path: '/forms/form-vertical',
    title: 'Vertical Form',
    layout: 'full',
    screenshots: ['069'],
    element: <FormVerticalPage />,
  },
  {
    path: '/forms/form-wizard',
    title: 'Form Wizard',
    layout: 'full',
    screenshots: ['070'],
    element: <FormWizardPage />,
  },
  {
    path: '/forms/form-validation',
    title: 'Form Validation',
    layout: 'full',
    screenshots: ['071'],
    element: <FormValidationPage />,
  },
  {
    path: '/forms/form-tiptap',
    title: 'Tiptap Editor',
    layout: 'full',
    screenshots: ['072'],
    element: <TiptapEditorPage />,
  },
];

export default routes;
