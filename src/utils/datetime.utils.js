let moment = require('moment');

export const ConvertToUserFormat = (
  date,
  seprator = '-',
  defaultValue = '',
) => {
  let result = moment(date);

  if (result.isValid()) {
    let format = `DD${seprator}MM${seprator}YYYY`;
    result = result.format(format);
  } else {
    result = defaultValue;
  }
  return result;
};

export const ConvertToSqlFormat = (date, seprator = '-', defaultValue = '') => {
  let format = `YYYY${seprator}MM${seprator}DD`;
  let result = moment(date, 'DD-MM-YYYY');
  if (result.isValid()) {
    result = result.format(format);
  } else {
    result = defaultValue;
  }
  return result;
};

export const ConvertToUserFormatWithTime = (
  date,
  seprator = '-',
  defaultValue = '',
) => {
  let result = moment(date);

  if (result.isValid()) {
    let format = `DD${seprator}MM${seprator}YYYY hh:mm A`;
    result = result.format(format);
  } else {
    result = defaultValue;
  }
  return result;
};

export const RemoveYearFromDate = (date, seprator = '-', defaultValue = '') => {
  let result = '';
  result = date;

  return result.substring(0, 5);
};

export const GetCurrentDate = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  let mm = today.getMonth() + 1; // Months start at 0!
  let dd = today.getDate();

  if (dd < 10) dd = '0' + dd;
  if (mm < 10) mm = '0' + mm;

  return `${dd}-${mm}-${yyyy}`;
};

// export const ConvertToSqlFormat = (date, seprator = '-') => {
//     return moment(date).format(`YYYY${seprator}MM${seprator}DD`);
// };

export const ConvertToDate = (dateString, format) => {
  const dateMomentObject = moment(dateString, format);
  const finalDate = dateMomentObject.toDate();
  //return finalDate;

  var timestamp = Date.parse(finalDate);
  if (isNaN(timestamp) == false) {
    return new Date(timestamp);
  }

  return new Date();
};

const convertToTargetFormat = dateString => {
  const originalDate = new Date(dateString);
  const year = originalDate.getUTCFullYear();
  const month = String(originalDate.getUTCMonth() + 1).padStart(2, '0');
  const day = String(originalDate.getUTCDate() + 1).padStart(2, '0');
  const hours = '00';
  const minutes = '00';
  const seconds = '00';

  const convertedDate = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;

  return convertedDate;
};

export const convertToISODate = dateString => {
  if (dateString == undefined || dateString == null || dateString == '') {
    return '2024-01-01T06:00:00.000Z';
  }
  const parts = dateString.split('-');
  if (parts.length === 3) {
    const day = parts[0];
    const month = parts[1] - 1;
    const year = parts[2];

    const isoDate = new Date(year, month, day).toISOString();
    const targetFormat = convertToTargetFormat(isoDate);
    return targetFormat;
  } else {
    console.log('Invalid date format');
    return null;
  }
};
export const formatTime = dateString => {
  const date = new Date(dateString);
  const options = {hour: 'numeric', minute: 'numeric', hour12: true};

  return date.toLocaleTimeString('en-US', options);
};
export function convert24To12Hour(time24) {
  if (!time24 || typeof time24 !== 'string') return '--:-- --';

  const [hour, minute] = time24.split(':').map(Number);

  if (isNaN(hour) || isNaN(minute)) return '--:-- --';

  const suffix = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;

  return `${hour12.toString().padStart(2, '0')}:${minute
    ?.toString()
    .padStart(2, '0')} ${suffix}`;
}

export function convertISOTo24HourTime(isoString) {
  const date = new Date(isoString);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

export const validateEndTime = (startTime, endTime) => {
  const parseTime = timeString => {
    const [hoursMinutes, meridiem] = timeString.split(' ');
    const [hours, minutes] = hoursMinutes.split(':');
    const isPM = meridiem?.toUpperCase() === 'PM';
    const date = new Date();
    date.setHours(parseInt(hours) + (isPM && parseInt(hours) !== 12 ? 12 : 0));
    date.setMinutes(parseInt(minutes));
    date.setSeconds(0);

    return date;
  };

  const startTimes = parseTime(startTime);
  const endTimes = parseTime(endTime);

  if (startTimes >= endTimes) {
    return false;
  } else {
    return true;
  }
};

export const getWeekNumber = async () => {
  const currentDate = new Date();
  const day = currentDate.getDate();

  if (day >= 1 && day <= 7) {
    return 1;
  } else if (day >= 8 && day <= 14) {
    return 2;
  } else if (day >= 15 && day <= 21) {
    return 3;
  } else {
    return 4;
  }
};

function getWeeksInMonth(year, month) {
  const lastDayOfMonth = new Date(year, month, 0);
  const lastDayOfMonthDate = lastDayOfMonth.getDate();
  const lastDayOfMonthDay = lastDayOfMonth.getDay();
  const totalDaysInMonth =
    lastDayOfMonthDate - (lastDayOfMonthDay === 0 ? 6 : lastDayOfMonthDay - 1);
  return Math.ceil(totalDaysInMonth / 7);
}
export const getMonthNumber = async () => {
  const currentDate = new Date();
  return currentDate.getMonth() + 1;
};

// find correct date in pd according to week

function getWeekStart(day, month, year) {
  const firstDay = new Date(year, month - 1, 1);
  const daysUntilFirstMonday = (8 - firstDay.getDay()) % 7;
  const weekStart = new Date(year, month - 1, 1 + daysUntilFirstMonday);
  return weekStart;
}

export const isDateIncludeInWeek = (dateString, reviewNo) => {
  const [dayStr, monthStr, yearStr] = dateString.split('-');
  const day = parseInt(dayStr, 10);
  const month = parseInt(monthStr, 10) - 1; // Month is 0-indexed
  const year = parseInt(yearStr, 10);

  const inputDate = new Date(year, month, day);
  const currentDate = new Date();

  // Don't allow future dates
  if (inputDate > currentDate) {
    return false;
  }

  // Determine the review week number
  let weekNo = 0;
  if (day >= 1 && day <= 7) {
    weekNo = 1;
  } else if (day >= 8 && day <= 14) {
    weekNo = 2;
  } else if (day >= 15 && day <= 21) {
    weekNo = 3;
  } else {
    weekNo = 4;
  }

  return weekNo === reviewNo;
};

export const getMonthName = async monthNumber => {
  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  if (monthNumber >= 1 && monthNumber <= 12) {
    return monthNames[monthNumber - 1];
  } else {
    throw new Error(
      'Invalid month number. Month number should be between 1 and 12.',
    );
  }
};

// get current month no
export const getCurrentMonthNumber = () => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  return currentMonth;
};

// servert time 30 min
export const isTimeDifferenceGreaterThan30Minutes = async serverTimeStr => {
  const serverTime = new Date(serverTimeStr);
  const currentTime = new Date();
  const timeDifference = currentTime - serverTime;
  const timeDifferenceInMinutes = timeDifference / (1000 * 60);
  return timeDifferenceInMinutes > 30;
};

export const getCurrentTime12Hr = () => {
  var currentTime = new Date();
  var hours = currentTime.getHours();
  var minutes = currentTime.getMinutes();
  var ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  var timeString = hours + ':' + minutes + ' ' + ampm;
  return timeString;
};

export const convertTimeToISO = timeString => {
  if (!timeString) {
    return '2024-01-01T06:00:00.000Z';
  }

  const matches = timeString.match(/^(\d+):(\d+)\s*([AP]M)?$/i);

  if (!matches) {
    console.log('Invalid time format.');
    return '';
  }

  const [, hours, minutes, period] = matches;

  let adjustedHours = parseInt(hours, 10);
  if (period && period.toUpperCase() === 'PM' && adjustedHours !== 12) {
    adjustedHours += 12;
  } else if (period && period.toUpperCase() === 'AM' && adjustedHours === 12) {
    adjustedHours = 0;
  }

  if (isNaN(adjustedHours) || isNaN(parseInt(minutes, 10))) {
    console.log('Invalid time format.');
    return '';
  }

  const isoString = `2024-05-11T${adjustedHours
    .toString()
    .padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00.000Z`;

  return isoString;
};

export const getCurrentDateTimeISO = () => {
  const currentDate = new Date();
  const isoString = currentDate.toISOString();
  return isoString;
};

export const convertTimestamp = input => {
  if (input == null || input == '' || input == undefined) {
    return '--/--/----';
  }
  let [date, time] = input.split(' ');
  let [month, day, year] = date.split('/');

  let [hours, minutes, seconds] = time.split(':');

  let period = 'AM';
  hours = parseInt(hours);
  if (hours >= 12) {
    period = 'PM';
    if (hours > 12) {
      hours -= 12;
    }
  }
  if (hours === 0) {
    hours = 12;
  }

  let formattedHours = hours.toString().padStart(2, '0');
  let formattedMinutes = minutes.padStart(2, '0');

  let formattedTimestamp = `${day}-${month}-${year} ${formattedHours}:${formattedMinutes} ${period}`;

  return formattedTimestamp;
};

export const convertToDateOnly = dateTimeString => {
  const date = new Date(dateTimeString);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const getCurrentDateTime = () => {
  const currentDate = new Date();

  const formattedDate = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(currentDate);

  const formattedTime = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  })
    .format(currentDate)
    .toLowerCase()
    .replace(':', '.');

  const formattedDateTime = `${formattedDate} - ${formattedTime}`;

  return formattedDateTime; // Output: "22 Oct 2024 - 8.22 PM"
};

export const convertToISO = dateStr => {
  // Input format: "10-06-2025"
  // Output format : "2025-06-10T06:36:59.800Z"
  const [day, month, year] = dateStr.split('-');
  const date = new Date(`${year}-${month}-${day}T00:00:00Z`);
  return date.toISOString();
};
