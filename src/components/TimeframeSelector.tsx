
type Period = "daily" | "weekly" | "monthly";
 
interface Props {
  timeframe: Period;
  setTimeframe: React.Dispatch<React.SetStateAction<Period>>;
};

function TimeframeSelector({ timeframe, setTimeframe}: Props) {
  return (
    <ul className="flex grow-2 items-center gap-1 justify-evenly py-5 sm:justify-evenly xl:flex-col xl:items-start xl:px-7 xl:py-3 text-purple-500">
      <li
        className={`${timeframe === "daily" ? "text-white" : ""} hover:text-white transition-colors duration-300`}
      >
        <input
          className="hidden"
          id="daily"
          type="radio"
          name="timeframe"
          checked={timeframe === "daily"}
          onChange={() => setTimeframe("daily")}
        />
        <label className="cursor-pointer" htmlFor="daily">
          Daily
        </label>
      </li>
      <li
        className={`${timeframe === "weekly" ? "text-white" : ""} hover:text-white transition-colors duration-300`}
      >
        <input
          className="hidden"
          id="weekly"
          type="radio"
          name="timeframe"
          checked={timeframe === "weekly"}
          onChange={() => setTimeframe("weekly")}
        />
        <label className="cursor-pointer" htmlFor="weekly">
          Weekly
        </label>
      </li>
      <li
        className={`${timeframe === "monthly" && "text-white"} hover:text-white transition-colors duration-300`}
      >
        <input
          className="hidden"
          id="monthly"
          type="radio"
          name="timeframe"
          checked={timeframe === "monthly"}
          onChange={() => setTimeframe("monthly")}
        />
        <label className="cursor-pointer" htmlFor="monthly">
          Monthly
        </label>
      </li>
    </ul>
  );
}

export default TimeframeSelector;