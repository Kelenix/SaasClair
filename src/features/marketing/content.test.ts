import { describe, expect, it } from "vitest";
import { VISIT_LIMIT } from "@/features/billing/plans";
import { PLANS } from "./content";

const plain = (text: string) => text.replace(/\s/g, " ");

describe("offres de la page de tarifs", () => {
  // Aucune fonction n'est réservée à une offre dans l'application : la page ne doit pas le
  // laisser croire. Seul le nombre de visites change d'une offre à l'autre.
  it("comprennent toutes les mêmes fonctions", () => {
    const [first, ...others] = PLANS.map((plan) => plan.features.slice(1));
    for (const features of others) expect(features).toEqual(first);
  });

  it("annoncent la limite de visites de l'abonnement", () => {
    for (const plan of PLANS) {
      const limit = VISIT_LIMIT[plan.id];
      const line = plain(plan.features[0]);
      if (limit === null) expect(line).toBe("Visites sans limite");
      else expect(line).toBe(`Jusqu'à ${plain(limit.toLocaleString("fr-FR"))} visites par mois`);
    }
  });
});
