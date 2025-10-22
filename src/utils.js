export const calculatePoints = (amount) => {
    const over100 = Math.max(amount - 100, 0);
    const between50And100 = Math.max(Math.min(amount, 100) - 50, 0);
    return over100 * 2 + between50And100;
};

export const getMonthKey = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString("default", { month: "short", year: "numeric" });
};

export const fetchTransactions = async () => {
    await new Promise((res) => setTimeout(res, 800));
    const response = await fetch("/transactions.json");
    if (!response.ok) throw new Error("Failed to fetch data");
    return await response.json();
};

export const sortByLastName = (transactions) =>
    [...transactions].sort((a, b) => {
        const lastA = a.customer.split(" ").pop().toLowerCase();
        const lastB = b.customer.split(" ").pop().toLowerCase();
        return lastA.localeCompare(lastB);
    });

export const calculateMonthlySummary = (transactions) =>
    transactions.reduce(
        (acc, { customer, amount, date }) => {
            const month = getMonthKey(date);
            const points = calculatePoints(amount);
            acc.monthSet.add(month);
            acc.summary[customer] ??= { total: 0, months: {} };
            acc.summary[customer].months[month] =
                (acc.summary[customer].months[month] || 0) + points;
            acc.summary[customer].total += points;
            return acc;
        },
        { summary: {}, monthSet: new Set() }
    );

export const extractSortedMonths = (monthSet) =>
    Array.from(monthSet).sort((a, b) => new Date(a) - new Date(b));
