import React from "react";

/**
 * A mapping of month labels (e.g. "Jul 2025") to reward point totals.
 * @typedef {Record<string, number>} MonthPoints
 */

/**
 * Summary of a single customer's reward activity.
 * @typedef {Object} CustomerSummary
 * @property {number} total - Total points accumulated by the customer.
 * @property {MonthPoints} months - Points earned per month (keyed by month label).
 */

/**
 * Component props for RewardsTable.
 * @typedef {Object} RewardsTableProps
 * @property {Record<string, CustomerSummary>} summary - Mapping of customer names to their reward summaries.
 * @property {string[]} months - Ordered list of month labels (e.g. ["Jul 2025", "Aug 2025", "Sep 2025"]).
 */

/**
 * Display a table of customer reward points by month and total.
 * @param {RewardsTableProps} props
 */
const RewardsTable = ({ summary, months }) => (
  <div className="table-container">
    <table className="rewards-table">
      <thead>
        <tr>
          <th scope="col">Customer</th>
          { months.map((month) => <th key={ month } scope="col">{ month }</th>) }
          <th scope="col">Total</th>
        </tr>
      </thead>
      <tbody>
        { Object.entries(summary).map(([customer, { months: monthPoints, total }]) => (
          <tr key={ customer }>
            <th className="customer-name" scope="row">{ customer }</th>
            { months.map((month) => <td key={ month }>{ monthPoints[month] || 0 }</td>) }
            <td className="total-points">{ total }</td>
          </tr>
          ))
        }
      </tbody>
    </table>
  </div>
);

export default RewardsTable;
