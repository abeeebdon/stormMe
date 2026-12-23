import type { MessageAttachment } from "../channelType";

export function AttachmentCard({
  attachment,
}: {
  attachment: MessageAttachment;
}) {
  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-border/80 bg-surface-muted/80">
      <div className="flex items-start gap-3 p-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-surface text-[10px] font-bold text-primary-strong">
          {attachment.label}
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-foreground">
            {attachment.name}
          </p>
          <p className="mt-0.5 text-[11px] text-subtle-foreground">
            {attachment.meta}
          </p>
        </div>
      </div>

      {attachment.previewTitle && (
        <div className="mx-3 mb-3 flex h-24 items-end justify-end rounded-lg bg-linear-to-br from-gradient-start via-gradient-via to-gradient-end p-3">
          <p className="max-w-[75%] text-right text-sm font-bold leading-tight text-primary-strong">
            {attachment.previewTitle}
          </p>
        </div>
      )}
    </div>
  );
}
