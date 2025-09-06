import React from "react";
import { Timeline } from "./Timeline";

export default function TimelineEffect() {
  const data = [
    {
      title: "About Me",
      content: (
        <div>
          <p
            className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            I enjoy working across both frontend and backend development, turning ideas into functional, user-friendly solutions. From creating intuitive UIs that deliver seamless experiences to building scalable and reliable backend systems, I’m passionate about exploring new ways to push the boundaries of web development.
          </p>
        </div>
      ),
    },
    {
      title: "I'm",
      content: (
        <div>
          <p
            className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Always learning and refining my skills, I focus on creating digital solutions that balance business goals with exceptional user experiences.
          </p>
        </div>
      ),
    },
    {
      title: "Tech Stack",
      content: (
        <div>
          <p
            className="mb-4 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            I work with these stack to build fast, scalable, and user-friendly web applications.
          </p>
          <div className="mb-8">
            <div
              className="flex items-center gap-2 text-xs text-neutral-700 md:text-sm dark:text-neutral-300 mb-4">
              <h1 className="font-bold text-neutral-500 w-40">Frontend</h1>
              <p className="flex space-x-3 text-neutral-400">
                <span>React js</span>
                <span>Next js</span>
                <span>Tailwind css</span>
                <span>Javascript</span>
                <span>HTML</span>
                <span>CSS</span>
                <span>SCSS</span>
              </p>
            </div>
            <div
              className="flex items-center gap-2 text-xs text-neutral-700 md:text-sm dark:text-neutral-300 mb-4">
              <h1 className="font-bold text-neutral-500 w-40">Backend</h1>
              <p className="flex space-x-3 text-neutral-400">
                <span>Node js</span>
                <span>Express js</span>
                <span>REST API</span>
                <span>PostreSQL</span>
                <span>MySql</span>
                <span>MongoDB</span>
              </p>
            </div>
            <div
              className="flex items-center gap-2 text-xs text-neutral-700 md:text-sm dark:text-neutral-300">
              <h1 className="font-bold text-neutral-500 w-40">Other Tools</h1>
              <p className="flex space-x-3 text-neutral-400">
                <span>Git</span>
                <span>GitHub</span>
                <span>Postman</span>
                <span>Jira</span>
                <span>Azure</span>
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ];
  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} />
    </div>
  );
}
