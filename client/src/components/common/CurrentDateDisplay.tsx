import React, { useEffect, useState } from "react";

interface CurrentDateDisplayProps {
  container: string;
  daysClassname: string;
  dateClassname: string;
}

export const CurrentDateDisplay: React.FC<CurrentDateDisplayProps> = ({container, daysClassname, dateClassname}) => {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const daysOfWeekIndex = currentDateTime.getDay();
  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const daysOfWeekName = daysOfWeek[daysOfWeekIndex];

  const formattedDateTime = currentDateTime.toLocaleDateString();
  return (
    <div className={`${container}`}>
      <h4 className={`${daysClassname}`}>{daysOfWeekName}</h4>
      <p className={`${dateClassname}`}>{formattedDateTime}</p>
    </div>
  );
};
