"use client";

import { Tabs } from "./Tabs";
import atlantis from '../../assets/atlantis.png'
import clix from '../../assets/clix.png'
import zence from '../../assets/zence.png'
import blog from '../../assets/blog.png'
import natkhat from '../../assets/natkhat.png'

export default function Project() {
  const tabs = [
    {
      title: "Atlantis",
      value: "atlantis",
      content: (
        <div
          className="w-full relative h-full rounded-2xl p-2 text-xl md:text-4xl font-bold text-white shadow">
             <img src={atlantis} alt="" className="w-full h-full" />
        </div>
      ),
    },
    {
      title: "Clix",
      value: "Clix",
      content: (
        <div
          className="w-full overflow-hidden relative h-full rounded-2xl p-2 text-xl md:text-4xl font-bold text-white shadow">
          <img src={clix} alt="" className="w-full h-full" />
        </div>
      ),
    },
    {
      title: "Zence CRM",
      value: "Zence CRM",
      content: (
        <div
          className="w-full overflow-hidden relative h-full rounded-2xl p-2 text-xl md:text-4xl font-bold text-white shadow">
           <img src={zence} alt="" className="w-full h-full" />
        </div>
      ),
    },
    {
      title: "Blog web App",
      value: "Blog",
      content: (
        <div
          className="w-full overflow-hidden relative h-full rounded-2xl p-2 text-xl md:text-4xl font-bold text-white shadow">
           <img src={blog} alt="" className="w-full h-full" />
        </div>
      ),
    },
    {
      title: "Natkhat",
      value: "Natkhat",
      content: (
        <div
          className="w-full overflow-hidden relative h-full rounded-2xl p-2 text-xl md:text-4xl font-bold text-white shadow">
           <img src={natkhat} alt="" className="w-full h-full" />
        </div>
      ),
    },
  ];

  return (
    <div
      className="h-[20rem] md:h-[50rem] px-10 md:px-10 lg:px-0 [perspective:1000px] relative b flex flex-col max-w-7xl mx-auto w-full  items-start justify-start my-40" id="work">
        <h1 className="mb-10 text-5xl">My Work</h1>
      <Tabs tabs={tabs} />
    </div>
  );
}