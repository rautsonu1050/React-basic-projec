
import { useState } from "react";
import "./Accordion.css";

const questions = [
  {
    id: 1,
    question: "What is React?",
    answer:
      "React is a JavaScript library used to build interactive user interfaces. It allows developers to create reusable UI components."
  },
  {
    id: 2,
    question: "What is JSX?",
    answer:
      "JSX stands for JavaScript XML. It allows us to write HTML-like code inside JavaScript."
  },
  {
    id: 3,
    question: "What is useState in React?",
    answer:
      "useState is a React Hook that allows functional components to manage and update state."
  },
  {
    id: 4,
    question: "What is useEffect?",
    answer:
      "useEffect is a React Hook used to handle side effects such as API calls, timers, and subscriptions."
  },
  {
    id: 5,
    question: "What are React Props?",
    answer:
      "Props are used to pass data from a parent component to a child component."
  }
];

const Accordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="accordion-container">

      <h1>Frequently Asked Questions</h1>
      <p className="accordion-subtitle">
        Find answers to common React questions
      </p>

      <div className="accordion-list">

        {questions.map((item, index) => (
          <div className="accordion-item" key={item.id}>

            <button
              className="accordion-question"
              onClick={() => handleToggle(index)}
              aria-expanded={activeIndex === index}
            >
              <span>{item.question}</span>

              <span className="accordion-icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            {activeIndex === index && (
              <div className="accordion-answer">
                <p>{item.answer}</p>
              </div>
            )}

          </div>
        ))}

      </div>

    </section>
  );
};

export default Accordion;
