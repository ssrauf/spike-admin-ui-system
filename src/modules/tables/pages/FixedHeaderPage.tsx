/**
 * FixedHeaderPage — sticky-header product review table, reference 080.
 * ----------------------------------------------------------------------------
 * [measured] scroll viewport is 356px high inside the card, with 72×56px
 * product thumbnails. Customise visible products in TableParts FixedHeaderTable.
 */
import { TableCard, TablePageFrame, FixedHeaderTable } from '../components/TableParts';

const FixedHeaderPage = () => <TablePageFrame title="Fixed Header Table"><TableCard title="Fixed Header Table"><FixedHeaderTable /></TableCard></TablePageFrame>;

export default FixedHeaderPage;
