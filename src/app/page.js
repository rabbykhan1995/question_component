"use client"

import { useEffect, useState } from "react";

export default function Home() {
  
  const [writtenQuestions, setWrittenQuestions]  = useState([]);
  const [mcqs, setMcqs] = useState([]);
  const [fillIntheBlank, setFillInTheBlank] = useState([]);

  useEffect(()=>{
    const questionData =  localStorage.getItem("questions");
    const allQuestion = JSON.parse(questionData)
    
    const mcqQuestions = allQuestion.filter(q=> q.type === "MCQ");
    const writtenQuestions = allQuestion.filter(q=> q.type=== "WRITTEN");
    const fillIntheBlankQuestions = allQuestion.filter(q=> q.type=== "FILL_IN_THE_GAP");
    if(mcqQuestions.length>0){
      setMcqs(mcqQuestions);
    }

       if(writtenQuestions.length>0){
      setWrittenQuestions(writtenQuestions);
    }

    if(fillIntheBlankQuestions.length>0){
      setFillInTheBlank(fillIntheBlankQuestions);
    }




 } ,[])



  return (
    <div className="bg-white h-screen w-screen p-3 text-black" >
       <h1 className="text-2xl font-semibold">your question</h1>

       {/* Written question */}
       {writtenQuestions.length> 0 && (       <><div dangerouslySetInnerHTML={{ __html: writtenQuestion.question }} /> 
           <textarea  className="w-full border outline-non rounded-md p-1" placeholder="your answer"   /> </>     )}
       <div>
        {/* question */}
           <div dangerouslySetInnerHTML={{ __html: writtenQuestion.question }} /> 
           <textarea  className="w-full border outline-non rounded-md p-1" placeholder="your answer"   />
    
       </div>
    </div>
  );
}
