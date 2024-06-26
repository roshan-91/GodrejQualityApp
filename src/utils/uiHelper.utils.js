export function convertToDropdownValue(value) {
  return {
    id: +value?.Id,
    title: value?.Name?.trim(),
  };
}

export const validateDataForDropdown = (val) => {
  console.log("val", val);
  if (val.length === 0) {
    return [{ id: 0, title: "Not Found" }];
  }
  return val;
};

export const getMonthName = (monthNumber) => {
  console.log(monthNumber)
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (monthNumber >= 1 && monthNumber <= 12) {
    return months[monthNumber - 1];
  } else {
    return "Invalid Month";
  }
};
