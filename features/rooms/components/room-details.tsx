import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Hash,
  MessageSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import { UserAvatar } from "@/features/channels/components/user-avatar";
import { getUserById } from "@/features/channels/data";
import { getRoomUnread } from "../data";
import type { Room } from "../roomType";
import { AddMemberForm } from "./add-member-form";
import { PromoteMemberButton } from "./promote-member-button";
import { RemoveMemberButton } from "./remove-member-button";
import { RoomAvatar } from "./room-avatar";
import { RoomInviteLink } from "./room-invite-link";
import { useAppSelector } from "@/store/hooks";

type RoomDetailsProps = {
  room: Room;
};

export function RoomDetails({ room }: RoomDetailsProps) {
  const viewer = useAppSelector((state) => state.auth.viewer);
  const viewerEmail = viewer.email.trim().toLowerCase();
  const isRoomAdmin = room.adminEmails.includes(viewerEmail);
  const unread = getRoomUnread(room);
  const totalQuestions = room.channels.reduce(
    (total, channel) => total + channel.messages.length,
    0,
  );
  const stats = [
    { label: "Members", value: room.members.length, icon: Users },
    { label: "Channels", value: room.channels.length, icon: Hash },
    { label: "Room admins", value: room.adminEmails.length, icon: ShieldCheck },
    { label: "Questions", value: totalQuestions, icon: MessageSquare },
  ];

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col bg-surface-muted/70">
      <header className="shrink-0 border-b border-border/70 bg-surface px-4 py-4 sm:px-6 md:bg-transparent md:dark:bg-transparent">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-3">
          <Link
            href={`/rooms/${room.id}`}
            aria-label="Back to room channels"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-surface text-muted-foreground shadow-sm transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </Link>

          <RoomAvatar
            room={room}
            size={44}
            className="rounded-2xl"
            iconClassName="h-5 w-5"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Room details
            </p>
            <h1 className="truncate text-lg font-bold tracking-tight text-foreground md:text-xl">
              {room.name}
            </h1>
          </div>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="mx-auto w-full max-w-3xl space-y-8">
          <section
            aria-labelledby="about-heading"
            className="rounded-3xl border border-border/80 bg-surface p-5 shadow-sm"
          >
            <h2
              id="about-heading"
              className="text-sm font-bold text-foreground"
            >
              About this room
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {room.description}
            </p>

            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => {
                const StatIcon = stat.icon;

                return (
                  <li
                    key={stat.label}
                    className="rounded-2xl border border-border/80 bg-surface-muted/70 p-3"
                  >
                    <StatIcon
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-xl font-bold leading-none text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                Last active {room.lastActive}
              </span>
              <span>
                {unread > 0 ? `${unread} unread messages` : "All caught up"}
              </span>
            </div>
          </section>

          {isRoomAdmin && (
            <>
              <section
                aria-labelledby="invite-people-heading"
                className="rounded-3xl border border-primary/25 bg-surface p-5 shadow-sm"
              >
                <h2
                  id="invite-people-heading"
                  className="flex items-center gap-2 text-sm font-bold text-foreground"
                >
                  <ShieldCheck
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  Invite people
                </h2>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Share the invite link, or add someone directly by email. Only
                  room admins can see this panel.
                </p>
                <div className="mt-3">
                  {room.inviteCode && (
                    <RoomInviteLink
                      roomId={room.id}
                      inviteCode={room.inviteCode}
                    />
                  )}
                </div>
              </section>

              <section
                aria-labelledby="invite-people-heading"
                className="rounded-3xl border border-primary/25 bg-surface p-5 shadow-sm"
              >
                <div className="mt-4">
                  <p className="mb-2 text-primary">Add New Member</p>
                  <AddMemberForm roomId={room.id} />
                </div>
              </section>
            </>
          )}

          <section aria-labelledby="admins-heading">
            <div className="flex items-center justify-between gap-3">
              <h2
                id="admins-heading"
                className="flex items-center gap-2 text-sm font-bold text-foreground"
              >
                <ShieldCheck
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                Room admins
              </h2>
              <span className="rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                {room.adminEmails.length}
              </span>
            </div>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Room admin is a functional title: whoever creates a room is its
              room admin and can create channels, add people and post questions.
            </p>
            <ul className="mt-3 space-y-2">
              {room.adminEmails.map((adminEmail) => {
                const admin = getUserById(adminEmail);

                return (
                  <li
                    key={adminEmail}
                    className="flex items-center gap-3 rounded-2xl border border-primary/25 bg-surface px-3 py-2"
                  >
                    <UserAvatar userId={adminEmail} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {admin.name}
                      </p>
                      <p className="truncate text-xs text-subtle-foreground">
                        {adminEmail}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-primary-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-primary-strong">
                      Room admin
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="members-heading">
            <div className="flex items-center justify-between gap-3">
              <h2
                id="members-heading"
                className="text-sm font-bold text-foreground"
              >
                Members
              </h2>
              <span className="rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                {room.members.length}
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {room.members.map((memberEmail) => {
                const member = getUserById(memberEmail);
                const isMemberAdmin = room.adminEmails.includes(memberEmail);

                return (
                  <li
                    key={memberEmail}
                    className="flex items-center gap-3 rounded-2xl border border-border/80 bg-surface px-3 py-2"
                  >
                    <UserAvatar userId={memberEmail} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {member.name}
                      </p>
                      <p className="truncate text-xs text-subtle-foreground">
                        {memberEmail}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] ${
                        isMemberAdmin
                          ? "bg-primary-surface text-primary-strong"
                          : "bg-surface-muted text-muted-foreground"
                      }`}
                    >
                      {isMemberAdmin ? "Room admin" : "Member"}
                    </span>
                    {isRoomAdmin && (
                      <div className="flex shrink-0 items-center gap-1.5">
                        {!isMemberAdmin && (
                          <PromoteMemberButton
                            roomId={room.id}
                            email={memberEmail}
                            name={member.name}
                          />
                        )}
                        {memberEmail !== viewerEmail && (
                          <RemoveMemberButton
                            roomId={room.id}
                            email={memberEmail}
                            name={member.name}
                          />
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="channels-summary-heading">
            <div className="flex items-center justify-between gap-3">
              <h2
                id="channels-summary-heading"
                className="flex items-center gap-2 text-sm font-bold text-foreground"
              >
                <Hash className="h-4 w-4 text-primary" aria-hidden="true" />
                Channels
              </h2>
              <span className="rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                {room.channels.length}
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {room.channels.map((channel) => (
                <li key={channel.id}>
                  <Link
                    href={`/rooms/${room.id}/channels/${channel.id}`}
                    className="flex items-center gap-3 rounded-2xl border border-border/80 bg-surface px-3 py-2.5 transition-colors hover:border-primary/40 hover:bg-primary-surface/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${channel.accent} text-swatch-foreground shadow-sm ring-1 ring-inset ring-night-foreground/20`}
                    >
                      <Hash className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        #{channel.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {channel.description}
                      </p>
                    </div>
                    <span className="hidden shrink-0 text-[11px] font-semibold text-subtle-foreground sm:inline">
                      {channel.messages.length}{" "}
                      {channel.messages.length === 1 ? "question" : "questions"}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-subtle-foreground"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
