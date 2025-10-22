import React, { useEffect, useState } from "react";
import RewardsTable from "./RewardsTable";
import {
  calculateMonthlySummary,
  extractSortedMonths,
  fetchTransactions,
  sortByLastName,
} from "./utils";
import "./App.css";

const App = () => {
  const [summary, setSummary] = useState({});
  const [months, setMonths] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const transactions = await fetchTransactions();
        const sorted = sortByLastName(transactions);
        const { summary, monthSet } = calculateMonthlySummary(sorted);
        const sortedMonths = extractSortedMonths(monthSet);

        setMonths(sortedMonths);
        setSummary(summary);
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="App">
      <h2>Customer Reward Points</h2>
      {
        loading
          ? <div className="loading">Loading data...</div>
          : <RewardsTable summary={ summary } months={ months } />
      }
    </div>
  );
};

export default App;