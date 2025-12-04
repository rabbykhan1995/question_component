"use client"
import Image from "next/image";

export default function MCQ_4({question}) {
   
    if(question.type !=="MCQ") return null;
const options = Object.entries(question)
  .filter(([key, value]) => ["A","B","C","D","E"].includes(key) && value)
  .map(([key, value]) => value )
  .map(k => question[k])
  .filter(v => v !== null);

  console.log(options)
  return (
    <div className="bg-white h-screen w-screen p-3 text-black" >
        <div dangerouslySetInnerHTML={{ __html: question.question }} />
        <div className="grid grid-cols-4 w-full">
            {/* {options.map()} */}
        </div>
    </div>
  );
}
