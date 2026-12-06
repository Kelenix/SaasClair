import { Clock, Eye, ShieldCheck } from "lucide-react";
import { Icon } from "@/components/brand/icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardEyebrow } from "@/components/ui/card";

const COMING_ROLES = [
  {
    id: "admin",
    label: "Administrateur",
    icon: ShieldCheck,
    detail: "Tout, sauf l'abonnement et la suppression du projet.",
  },
  {
    id: "viewer",
    label: "Lecture seule",
    icon: Eye,
    detail: "Consulte les chiffres et les insights.",
  },
] as const;

/**
 * Équipe : un compte = une personne, pour l'instant. L'invitation de collègues n'est pas
 * construite : l'écran le dit, sans faux formulaire qui laisserait croire qu'un email part.
 */
export function TeamPanel({ firstName, email }: { firstName: string; email: string }) {
  return (
    <Card className="max-w-3xl">
      <CardEyebrow>Équipe</CardEyebrow>
      <p className="mb-5 font-serif text-xl font-semibold text-forest">
        Votre compte est personnel.
      </p>
      <ul className="mb-6">
        <li className="flex items-center justify-between gap-3 border-y border-line py-3">
          <span className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold font-serif font-bold text-forest-deep">
              {(firstName || email).charAt(0).toUpperCase()}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-semibold text-ink">
                {firstName || email} <span className="font-normal text-slate">(vous)</span>
              </span>
              <span className="block truncate text-xs text-slate">{email}</span>
            </span>
          </span>
          <Badge tone="brand">Propriétaire</Badge>
        </li>
      </ul>

      <p
        className="mb-4 inline-flex items-center gap-2 rounded-full bg-sand px-3.5 py-1.5 text-sm font-semibold text-slate"
        data-icon-trigger
      >
        <Icon icon={Clock} anim="tilt" className="size-4" />
        Bientôt : inviter vos collègues
      </p>
      <ul className="space-y-4">
        {COMING_ROLES.map((role) => (
          <li key={role.id} className="flex gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream text-forest">
              <Icon icon={role.icon} anim="pop" className="size-4" />
            </span>
            <span>
              <span className="block font-semibold text-ink">{role.label}</span>
              <span className="block text-[13px] text-slate">{role.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
