"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePostQuestionMutation } from "@/features/rooms/hooks";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { questionDraftCleared, questionDraftSet } from "@/store/ui-slice";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

export function QuestionComposer({
  roomId,
  channelId,
}: {
  roomId: string;
  channelId: string;
}) {
  const dispatch = useAppDispatch();
  const draft = useAppSelector(
    (state) => state.ui.questionDrafts[channelId] ?? "",
  );
  const postQuestion = usePostQuestionMutation();
  const [error, setError] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!draft.trim()) {
      setError("Write your question first.");
      return;
    }

    setError(null);
    setIsPosting(true);

    try {
      const result = await postQuestion.mutateAsync({
        roomId,
        channelId,
        text: draft,
      });

      if (result.error) {
        setError(result.error);
        return;
      }

      dispatch(questionDraftCleared(channelId));
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="shrink-0 border-t border-border/80 bg-surface p-3"
    >
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface-muted/70 p-1.5 pl-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
          <Input
            value={draft}
            onChange={(event) =>
              dispatch(
                questionDraftSet({ channelId, text: event.target.value }),
              )
            }
            placeholder="Ask the room a question…"
            aria-label="Post a question"
            className="h-9 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
          <Button
            type="submit"
            size="icon"
            disabled={isPosting || !draft.trim()}
            className="h-9 w-9 shrink-0 rounded-xl"
            aria-label="Post question"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        {error ? (
          <p role="alert" className="mt-1.5 text-xs text-destructive">
            {error}
          </p>
        ) : (
          <p className="mt-1.5 text-[11px] text-subtle-foreground">
            You are a room admin — questions you post are answered by members in
            threads. Drafts are saved automatically.
          </p>
        )}
      </div>
    </form>
  );
}
