"use client";

import { useRef, useState } from "react";
import type { Course } from "@/data/courses";

const TABS = [
  { id: "overview", label: "Course Overview" },
  { id: "learn", label: "What You Will Learn" },
  { id: "admission", label: "Admission Requirement" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function CourseTabs({ course }: { course: Course }) {
  const [active, setActive] = useState<TabId>("overview");
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Arrow keys / Home / End move between tabs, as screen-reader users expect.
  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    else return;
    e.preventDefault();
    setActive(TABS[next].id);
    refs.current[TABS[next].id]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Course information"
        className="flex flex-wrap gap-2 rounded-2xl bg-white p-2"
      >
        {TABS.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[tab.id] = el;
            }}
            id={`tab-${tab.id}`}
            role="tab"
            type="button"
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={active === tab.id ? 0 : -1}
            onClick={() => setActive(tab.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`rounded-xl px-4 py-2 text-[0.85rem] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F57F20] ${
              active === tab.id
                ? "bg-[#212C4A] text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-4 min-h-[200px] rounded-2xl bg-white p-6 shadow-sm">
        <div
          role="tabpanel"
          id="panel-overview"
          aria-labelledby="tab-overview"
          hidden={active !== "overview"}
        >
          <h2 className="text-xl font-semibold text-[#212C4A]">
            About this course
          </h2>
          <p className="mt-2 leading-6 text-gray-600">{course.about}</p>
          <p className="mt-4 rounded-lg bg-[#F57F2014] p-3 text-[0.9rem] text-[#212C4A]">
            <span className="font-semibold">Choose this if: </span>
            {course.chooseIf}
          </p>
        </div>

        <div
          role="tabpanel"
          id="panel-learn"
          aria-labelledby="tab-learn"
          hidden={active !== "learn"}
        >
          <h2 className="text-xl font-semibold text-[#212C4A]">
            What you will learn
          </h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-600">
            {course.learn.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="mt-5 text-[1rem] font-semibold text-[#212C4A]">
            Tools you will use
          </h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {course.tools.map((tool) => (
              <li
                key={tool}
                className="rounded-full bg-[#212C4A14] px-3 py-1 text-[0.8rem] text-[#212C4A]"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>

        <div
          role="tabpanel"
          id="panel-admission"
          aria-labelledby="tab-admission"
          hidden={active !== "admission"}
        >
          <h2 className="text-xl font-semibold text-[#212C4A]">
            Admission requirement
          </h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-600">
            {course.admission.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
