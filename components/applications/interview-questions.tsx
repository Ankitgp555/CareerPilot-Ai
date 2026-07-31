"use client";

import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Question {
  question: string;
  answer: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

interface InterviewData {
  technicalQuestions: Question[];
  behavioralQuestions: Question[];
  hrQuestions: Question[];
  interviewTips: string[];
}

interface Props {
  applicationId: string;
}

export default function InterviewQuestions({
  applicationId,
}: Props) {
  const [data, setData] = useState<InterviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [loadingCategory, setLoadingCategory] = useState<
     "technical" | "behavioral" | "hr" | null
  >(null);

  useEffect(() => {
    fetchQuestions();
  }, []);

  async function fetchQuestions() {
    try {
      const res = await fetch(
        `/api/applications/${applicationId}/interview`
      );

      if (!res.ok) return;

      const json = await res.json();
      setData(json.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function generateQuestions() {
    try {
      setGenerating(true);

      const res = await fetch(
        `/api/applications/${applicationId}/interview`,
        {
          method: "POST",
        }
      );

      if (!res.ok) return;

      const json = await res.json();
      setData(json.data);
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  }

    async function generateMore(
        category: "technical" | "behavioral" | "hr"
    ) {
        try {
            setLoadingCategory(category);

            const res = await fetch(
                `/api/applications/${applicationId}/interview/more`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        category,
                    }),
                }
            );

            if (!res.ok) return;

            const json = await res.json();

            setData(json.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoadingCategory(null);
        }
    }

  function difficultyVariant(level: Question["difficulty"]) {
    switch (level) {
      case "Easy":
        return "secondary";

      case "Medium":
        return "default";

      case "Hard":
        return "destructive";

      default:
        return "outline";
    }
  }

    function renderQuestions(
        title: string,
        category: "technical" | "behavioral" | "hr",
        questions: Question[]
    ) {
    return (
      <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{title}</CardTitle>

                <Button
                    size="sm"
                    variant="outline"
                    onClick={() => generateMore(category)}
                    disabled={loadingCategory === category}
                >
                    {loadingCategory === category
                        ? "Generating..."
                        : "Generate More"}
                </Button>
            </CardHeader>

        <CardContent>
          <Accordion className="w-full">
            {questions.map((q, index) => (
              <AccordionItem
                key={index}
                value={`${title}-${index}`}
              >
                <AccordionTrigger>
                  <div className="flex w-full items-center justify-between gap-4 pr-2">
                    <span className="text-left">
                      {index + 1}. {q.question}
                    </span>

                    <Badge variant={difficultyVariant(q.difficulty)}>
                      {q.difficulty}
                    </Badge>
                  </div>
                </AccordionTrigger>

                <AccordionContent>
                  <div className="rounded-lg border bg-muted p-4 whitespace-pre-wrap leading-7">
                    {q.answer}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card className="mt-6">
        <CardContent className="py-8 text-center">
          Loading interview questions...
        </CardContent>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>
            AI Interview Preparation
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Button
            onClick={generateQuestions}
            disabled={generating}
          >
            {generating
              ? "Generating..."
              : "Generate Interview Questions"}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="mt-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">
          AI Interview Preparation
        </h2>

        <p className="text-sm text-muted-foreground">
          Practice questions generated specifically for this
          application.
        </p>
      </div>

          {renderQuestions(
              "Technical Questions",
              "technical",
              data.technicalQuestions
          )}

          {renderQuestions(
              "Behavioral Questions",
              "behavioral",
              data.behavioralQuestions
          )}

          {renderQuestions(
              "HR Questions",
              "hr",
              data.hrQuestions
          )}

      <Card>
        <CardHeader>
          <CardTitle>Interview Tips</CardTitle>
        </CardHeader>

        <CardContent>
          <ul className="list-disc space-y-2 pl-5">
            {data.interviewTips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}