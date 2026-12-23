import { LegalPage, Todo } from "@/components/legal-page"

export default function MentionsLegalesPage() {
  return (
    <LegalPage title="Mentions légales" updatedAt="23/12/2026">
      <h2>Éditeur du site</h2>
      <p>
        Pronoming est édité à titre non professionnel par une personne physique qui, conformément à
        l'article 6-III de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique
        (LCEN), a choisi de ne pas rendre publique son identité. Celle-ci a été communiquée de manière
        confidentielle à l'hébergeur de l'application.
      </p>
      <p>
        Pour toute question concernant le site, son contenu ou l'exercice de vos droits, vous pouvez
        contacter l'éditeur à l'adresse : <Todo>email de contact</Todo>.
      </p>

      <h2>Hébergement de l'application</h2>
      <p>
        L'application web est hébergée par :<br />
        Vercel Inc. — <Todo>adresse exacte, à vérifier sur vercel.com/legal</Todo>
        <br />
        Site : <a href="https://vercel.com">vercel.com</a>
      </p>

      <h2>Hébergement de la base de données</h2>
      <p>
        Les données (comptes, pronostics, statistiques) sont hébergées par :<br />
        Supabase Inc. — <Todo>adresse exacte, à vérifier sur supabase.com/legal</Todo>
        <br />
        Site : <a href="https://supabase.com">supabase.com</a>
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L'ensemble des éléments graphiques, textuels et logiciels de Pronoming est protégé par le droit
        d'auteur. Toute reproduction non autorisée est interdite.
      </p>

      <h2>Responsabilité</h2>
      <p>
        Pronoming est un service de pronostics esport à but ludique, sans aucune valeur monétaire réelle
        (voir les <a href="/conditions-utilisation">conditions d'utilisation</a>). L'éditeur ne saurait être
        tenu responsable des interruptions de service, des erreurs de saisie des résultats de matchs, ou de
        l'usage qui est fait du service par ses utilisateurs.
      </p>
    </LegalPage>
  )
}
