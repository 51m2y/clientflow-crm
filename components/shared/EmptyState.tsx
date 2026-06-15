import { Button } from "@/components/ui/button";

export function EmptyState({ icon, title, description, action }: { icon: React.ReactNode; title: string; description: string; action?: { label: string; onClick: () => void } }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border border-dashed border-cf-border bg-white p-8 text-center dark:border-cf-dark-border dark:bg-cf-dark-surface">
      <div className="mb-3 text-cf-muted">{icon}</div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-cf-muted dark:text-cf-dark-muted">{description}</p>
      {action ? (
        <Button className="mt-4" onClick={action.onClick}>
          {action.label}
        </Button>
      ) : null}
    </div>
  );
}
