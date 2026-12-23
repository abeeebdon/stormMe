"use client";

import Link from "next/link";
import {
  Building,
  Hash,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  UserCog,
  Users,
} from "lucide-react";
import { getUserById } from "@/features/channels/data";
import { ScreenLoading } from "@/features/rooms/components/screen-loading";
import { useViewer } from "@/features/rooms/hooks";
import {
  useAdminOverviewQuery,
  useAdminQuestionsQuery,
  useAdminRoomsQuery,
} from "../hooks";

export function AdminDashboardScreen() {
  const viewer = useViewer();
  const overviewQuery = useAdminOverviewQuery();
  const roomsQuery = useAdminRoomsQuery();
  const questionsQuery = useAdminQuestionsQuery(6);

  if (!viewer || !overviewQuery.data) {
    return <ScreenLoading label="Loading admin overview…" />;
  }

  const overview = overviewQuery.data;
  const rooms = (roomsQuery.data?.rooms ?? []).slice(0, 5);
  const recentQuestions = questionsQuery.data?.questions ?? [];
  const stats = [
    { label: "Rooms", value: overview.rooms, icon: Building },
    { label: "Channels", value: overview.channels, icon: Hash },
    { label: "Questions", value: overview.questions, icon: MessageSquare },
    { label: "Answers", value: overview.answers, icon: MessageCircle },
    { label: "Accounts", value: overview.accounts, icon: Users },
    { label: "Super admins", value: overview.superAdmins, icon: ShieldCheck },
    { label: "Room admins", value: overview.roomAdmins, icon: UserCog },
    { label: "Members", value: overview.members, icon: Users },
  ];

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Super admin
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
          App overview
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">
          Everything across stormMe at a glance: rooms, channels, questions,
          accounts and roles.
        </p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const StatIcon = stat.icon;

          return (
            <li
              key={stat.label}
              className="rounded-2xl border border-border/80 bg-surface p-4 shadow-sm"
            >
              <StatIcon className="h-4 w-4 text-primary" aria-hidden="true" />
              <p className="mt-2 text-2xl font-bold leading-none text-foreground">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">
                {stat.label}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="grid gap-4 lg:grid-cols-2">
        <section
          aria-labelledby="overview-rooms-heading"
          className="rounded-3xl border border-border/80 bg-surface p-5 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3">
            <h2
              id="overview-rooms-heading"
              className="text-sm font-bold text-foreground"
            >
              Rooms
            </h2>
            <Link
              href="/admin/rooms"
              className="text-xs font-semibold text-primary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Manage rooms
            </Link>
          </div>

          {rooms.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">No rooms yet.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {rooms.map(({ room, channelCount, questionCount }) => (
                <li key={room.id}>
                  <Link
                    href={`/admin/rooms`}
                    className="flex items-center gap-3 rounded-2xl border border-border/80 px-3 py-2 transition-colors hover:border-primary/40 hover:bg-primary-surface/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${room.accent} text-swatch-foreground shadow-sm ring-1 ring-inset ring-night-foreground/20`}
                    >
                      <Building className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {room.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {room.members.length} members · {channelCount} channels
                        · {questionCount} questions
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section
          aria-labelledby="overview-questions-heading"
          className="rounded-3xl border border-border/80 bg-surface p-5 shadow-sm"
        >
          <h2
            id="overview-questions-heading"
            className="text-sm font-bold text-foreground"
          >
            Latest questions
          </h2>

          {recentQuestions.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">
              No questions have been posted yet.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {recentQuestions.map((question) => {
                const author = getUserById(question.authorEmail);

                return (
                  <li key={question.id}>
                    <Link
                      href={`/rooms/${question.roomId}/channels/${question.channelId}/messages/${question.id}`}
                      className="block rounded-2xl border border-border/80 px-3 py-2 transition-colors hover:border-primary/40 hover:bg-primary-surface/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <p className="truncate text-sm font-medium text-foreground">
                        {question.text}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-subtle-foreground">
                        {author.name} · {question.roomName} · #
                        {question.channelName} · {question.time} ·{" "}
                        {question.answerCount}{" "}
                        {question.answerCount === 1 ? "answer" : "answers"}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
