"use client";

import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface ATSAnalysis {
  atsScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

interface Props {
  applicationId: string;
}

export default function ATSAnalysis({ applicationId }: Props) {
  const [analysis, setAnalysis] = useState<ATSAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchAnalysis();
  }, []);

  async function fetchAnalysis() {
    try {
      const res = await fetch(`/api/applications/${applicationId}/ats`);

      if (res.ok) {
        const data = await res.json();
        setAnalysis(data.data);
      }
    } finally {
      setLoading(false);
    }
  }

  async function generateAnalysis() {
    setGenerating(true);

    try {
      const res = await fetch(`/api/applications/${applicationId}/ats`, {
        method: "POST",
      });

      if (res.ok) {
        const data = await res.json();
        setAnalysis(data.data);
      }
    } finally {
      setGenerating(false);
    }
  }

  if (loading) {
    return (
      <Card className="mt-6">
        <CardContent className="py-6">
          Loading ATS Analysis...
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return (
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>ATS Analysis</CardTitle>
        </CardHeader>

        <CardContent>
          <Button
            onClick={generateAnalysis}
            disabled={generating}
          >
            {generating
              ? "Generating..."
              : "Generate ATS Analysis"}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>ATS Analysis</CardTitle>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* Score */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">
              ATS Score
            </h3>

            <span className="text-3xl font-bold text-primary">
              {analysis.atsScore}%
            </span>
          </div>

          <Progress value={analysis.atsScore} />

          <p className="text-sm text-muted-foreground">
            {analysis.atsScore >= 80
              ? "Excellent Match"
              : analysis.atsScore >= 60
              ? "Good Match"
              : analysis.atsScore >= 40
              ? "Average Match"
              : "Needs Improvement"}
          </p>
        </div>

        {/* Matched Keywords */}
        <div className="space-y-3">
          <h3 className="font-semibold text-green-600">
            ✅ Matched Keywords
          </h3>

          <div className="flex flex-wrap gap-2">
            {analysis.matchedKeywords.map((skill) => (
              <Badge key={skill}>
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Missing Keywords */}
        <div className="space-y-3">
          <h3 className="font-semibold text-red-600">
            ❌ Missing Keywords
          </h3>

          <div className="flex flex-wrap gap-2">
            {analysis.missingKeywords.map((skill) => (
              <Badge
                key={skill}
                variant="destructive"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Strengths */}
        <div className="space-y-3">
          <h3 className="font-semibold">
            💪 Strengths
          </h3>

          <ul className="list-disc space-y-2 pl-5 text-sm">
            {analysis.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="space-y-3">
          <h3 className="font-semibold">
            ⚠️ Weaknesses
          </h3>

          <ul className="list-disc space-y-2 pl-5 text-sm">
            {analysis.weaknesses.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Suggestions */}
        <div className="space-y-3">
          <h3 className="font-semibold">
            💡 Suggestions
          </h3>

          <ul className="list-disc space-y-2 pl-5 text-sm">
            {analysis.suggestions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}