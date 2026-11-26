/**
 * Materialm dashboard page — the responsive port of pages/dashboard/index.vue.
 * ----------------------------------------------------------------------------
 * Grid specs: MUI v7 spacing 3 (24px); Sales Profit 8 / KPI stack 4;
 * Popular Products 4 / Earning Reports 8; blog cards and footer full width.
 * Usage: export as the /materialm/dashboard route page.
 */
import { Grid, Stack } from '@mui/material';
import BlogCards from '../components/dashboards/BlogCards';
import DashboardFooter from '../components/dashboards/DashboardFooter';
import EarningReport from '../components/dashboards/EarningReport';
import PopularProducts from '../components/dashboards/PopularProducts';
import SalesProfit from '../components/dashboards/SalesProfit';
import TotalFollowers from '../components/dashboards/TotalFollowers';
import TotalIncome from '../components/dashboards/TotalIncome';

export default function Dashboard() {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 8 }}><SalesProfit /></Grid>
      <Grid size={{ xs: 12, lg: 4 }}>
        <Stack spacing={3}><TotalFollowers /><TotalIncome /></Stack>
      </Grid>
      <Grid size={{ xs: 12, lg: 4 }}><PopularProducts /></Grid>
      <Grid size={{ xs: 12, lg: 8 }}><EarningReport /></Grid>
      <Grid size={12}><BlogCards /></Grid>
      <Grid size={12}><DashboardFooter /></Grid>
    </Grid>
  );
}
