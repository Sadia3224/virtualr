// src/components/Workflow.jsx
import React from "react";
import { CheckCircle2 } from "lucide-react";
import codeImg from "../assets/code.jpg";
import { checklistItems } from "../constants";

const Workflow = () => {
  return (
    <section className="mt-20 px-6">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center font-bold">
        Accelerate your{" "}
        <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
          coding workflow.
        </span>
      </h2>

      <div className="flex flex-col lg:flex-row justify-center mt-12 gap-8">
        <div className="lg:w-1/2">
          <img
            src={codeImg}
            alt="Coding"
            className="rounded-lg w-full shadow-lg"
          />
        </div>

        <div className="lg:w-1/2 flex flex-col justify-center gap-6">
          {checklistItems.map((item, index) => (
            <div key={index} className="flex gap-4 items-start">
              <div className="text-green-400 bg-neutral-900 h-10 w-10 flex justify-center items-center rounded-full">
                <CheckCircle2 />
              </div>
              <div>
                <h5 className="text-xl font-semibold">{item.title}</h5>
                <p className="text-neutral-500">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
