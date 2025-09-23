import { useEffect, useState } from "react";

interface CurrentGreetingDisplayProps {
  username: string;
}

export const CurrentGreetingDisplay: React.FC<CurrentGreetingDisplayProps> = ({
  username,
}) => {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);
  const currentHour = currentDateTime.getHours();

  let greetingText = "";
  if (currentHour >= 5 && currentHour < 12) {
    greetingText = "Good Morning,";
  } else if (currentHour >= 12 && currentHour < 17) {
    greetingText = "Good Afternoon,";
  } else if (currentHour >= 17 && currentHour < 21) {
    greetingText = "Good Evening,";
  } else {
    greetingText = "Good Night,";
  }

  return (
    <header className="flex items-center text-xl sm:text-2xl md:text-3xl font-bold">
      <h1>
        {greetingText} {username} 👋
      </h1>
    </header>
  );
};
