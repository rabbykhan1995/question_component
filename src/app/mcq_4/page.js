import MCQ_4 from "@/components/QuestionTypes/MCQ_4";

export default function page() {

    const question = {
  "type": "MCQ",
  "question": "<p>নিম্নের কোনটি একটি প্রোগ্রামিং ভাষা?</p>",
  "A": "<p>HTML</p>",
  "B": "<p>Python</p>",
  "C": "<p>CSS</p>",
  "D": "<p>HTTP</p>",
  "E": null,
  "answer": "B",
  "solution": "<p>Python একটি পূর্ণাঙ্গ প্রোগ্রামিং ভাষা; HTML এবং CSS হলো markup ও styling language, এবং HTTP হলো একটি protocol।</p>"
}
  return (
    <div className="bg-white h-screen w-screen p-3 text-black" >
       <h1 className="text-2xl font-semibold">your mcq questions with 4 options</h1>
       <MCQ_4 question = {question} />
    </div>
  );
}
