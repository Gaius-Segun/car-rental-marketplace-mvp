export const durationOptions = [
  { label: "1 day", days: 1 },
  { label: "3–7 days", days: 5 },
  { label: "1–2 weeks", days: 10 },
];

export const getSelectedDays = (label) => {
  return durationOptions.find((item) => item.label === label)?.days || 1;
};

export const calculateTotalPrice = (pricePerDay, days) => {
  return pricePerDay * days;
};