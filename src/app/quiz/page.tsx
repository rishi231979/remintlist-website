import type { Metadata } from "next";
import Quiz from "@/components/sections/Quiz";
import Disclosure from "@/components/sections/Disclosure";

export const metadata: Metadata = {
  title: "Find the right Deel product",
  description:
    "Answer five quick questions to find out which Deel product fits your business, then sign up through our link for $500 cashback.",
};

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl">
        Which Deel product do you need?
      </h1>
      <p className="mt-3 text-muted">Five questions. About a minute.</p>
      <div className="mt-10">
        <Quiz />
      </div>
      <div className="mt-16">
        <Disclosure />
      </div>
    </div>
  );
}
