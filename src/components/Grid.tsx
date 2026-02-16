import jeremy from "../assets/images/image-jeremy.png";
import IconEllipsis from "../assets/images/icon-ellipsis.svg?react";
import iconWork from "../assets/images/icon-work.svg";
import iconPlay from "../assets/images/icon-play.svg";
import iconStudy from "../assets/images/icon-study.svg";
import iconExercise from "../assets/images/icon-exercise.svg";
import iconSocial from "../assets/images/icon-social.svg";
import iconSelfCare from "../assets/images/icon-self-care.svg";
import data from "../assets/data.json";

import { useState } from "react";
import TimefraameSelector from "./TimeframeSelector";

const bgMap: Record<string, string> = {
  Work: "bg-work",
  Play: "bg-play",
  Study: "bg-study",
  Exercise: "bg-exercise",
  Social: "bg-social",
  "Self Care": "bg-self-care",
};

const iconMap: Record<string, string> = {
  Work: iconWork,
  Play: iconPlay,
  Study: iconStudy,
  Exercise: iconExercise,
  Social: iconSocial,
  "Self Care": iconSelfCare,
};

type Timeframe = {
  current: number;
  previous: number;
};

interface DataItem {
  title: string;
  timeframes: {
    daily: Timeframe;
    weekly: Timeframe;
    monthly: Timeframe;
  };
}

const datas: DataItem[] = data;

function Grid() {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly">(
    "weekly",
  );

  return (
    <section className="grid gap-6 sm:mx-auto sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 max-w-6xl">
      <div className="flex flex-col sm:col-span-2 md:col-span-3 xl:row-span-2 xl:col-span-1 rounded-2xl bg-navy-900">
        <div className="flex grow-6 items-center gap-4 py-8 px-6 bg-purple-600 text-navy-200 rounded-2xl xl:flex-col xl:items-start xl:gap-8 xl:pb-0">
          <img
            className="size-16 border-3 rounded-full border-white"
            src={jeremy}
            alt="jeremy"
          />
          <div>
            <p>Report for</p>
            <h1 className="text-xl font-light sm:text-2xl lg:text-4xl xl:text-5xl text-white text-wrap">
              Jeremy Robson
            </h1>
          </div>
        </div>
        <TimefraameSelector timeframe={timeframe} setTimeframe={setTimeframe} />
      </div>

      {datas.map((d) => {
        return (
          <div
            key={d.title}
            className={`${bgMap[d.title]} relative rounded-2xl overflow-hidden pt-10 min-w-58`}
          >
            <img
              className="absolute z-0 -top-3 right-4 size-18"
              src={iconMap[d.title]}
              alt="iconwork"
            />
            <div className="bg-navy-900 rounded-2xl p-6 relative cursor-pointer">
              {/* bg layer */}
              <div className="absolute inset-0 rounded-2xl transition-colors duration-300 hover:bg-purple-500"></div>

              {/* Contents ↓ */}
              <div className="flex items-center relative justify-between mb-2 md:mb-6 pointer-events-none ">
                <p className="text-white font-medium">{d.title}</p>
                <button
                  onClick={() => alert("Menu open")}
                  className="size-6 cursor-pointer pointer-events-auto text-navy-200 hover:text-white"
                >
                  <IconEllipsis />
                </button>
              </div>

              <div className="flex pointer-events-none items-center relative justify-between sm:flex-col sm:items-start sm:gap-2">
                <h2 className="text-2xl font-light sm:text-3xl lg:text-6xl text-white">
                  {d.timeframes[timeframe].current}
                  {d.timeframes[timeframe].current === 1 ? "hr" : "hrs"}
                </h2>
                <p className="text-navy-200">
                  Last{" "}
                  {timeframe === "daily"
                    ? "Day"
                    : timeframe === "weekly"
                      ? "Week"
                      : "Month"}{" "}
                  - {d.timeframes[timeframe].previous}
                  {d.timeframes[timeframe].previous === 1 ? "hr" : "hrs"}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default Grid;
