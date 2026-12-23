import { LegalPage, Todo } from "@/components/legal-page"

export default function ConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité" updatedAt="23/12/2026">
      <p>
        Cette politique explique quelles données Pronoming collecte, pourquoi, et quels sont vos droits,
        conformément au Règlement Général sur la Protection des Données (RGPD).
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        L'éditeur de Pronoming (voir les <a href="/mentions-legales">mentions légales</a>) est responsable
        du traitement de vos données. Contact : <Todo>email de contact</Todo>.
      </p>

      <h2>Données collectées</h2>
      <ul>
        <li>Adresse email (création et gestion du compte)</li>
        <li>Mot de passe, stocké de façon chiffrée et jamais accessible en clair (géré par Supabase Auth)</li>
        <li>Pseudo</li>
        <li>Données de jeu : pronostics placés, points, niveau, classement, statistiques de réussite</li>
        <li>Données techniques minimales liées à l'hébergement (adresse IP au moment des requêtes, logs serveur)</li>
      </ul>

      <h2>Finalités</h2>
      <ul>
        <li>Faire fonctionner le service : création de compte, jeu de pronostics, classement</li>
        <li>Sécurité : prévenir la fraude et les abus</li>
        <li>
          Mesure d'audience anonyme du site via Vercel Analytics, qui ne dépose aucun cookie ni identifiant
          permettant de vous suivre d'un site à l'autre
        </li>
      </ul>

      <h2>Base légale</h2>
      <p>
        Le traitement de vos données de compte et de jeu repose sur l'exécution des{" "}
        <a href="/conditions-utilisation">conditions d'utilisation</a> que vous acceptez à l'inscription. La
        mesure d'audience anonyme repose sur l'intérêt légitime de l'éditeur à comprendre l'usage du site,
        sans impact sur votre vie privée.
      </p>

      <h2>Destinataires des données</h2>
      <p>
        Vos données ne sont ni vendues, ni partagées à des fins commerciales. Elles sont uniquement
        accessibles par l'éditeur et par les sous-traitants techniques suivants, qui hébergent
        l'infrastructure :
      </p>
      <ul>
        <li>Vercel Inc. (hébergement de l'application)</li>
        <li>
          Supabase Inc. (hébergement de la base de données et de l'authentification), base de données
          localisée dans la région : <Todo>région du projet Supabase — vérifiable dans Project Settings → General → Region de ton tableau de bord Supabase</Todo>
        </li>
      </ul>

      <h2>Durée de conservation</h2>
      <p>
        Vos données sont conservées tant que votre compte existe. Vous pouvez les supprimer à tout moment
        depuis votre profil (bouton « Supprimer mon compte »), ce qui entraîne l'effacement immédiat et
        définitif de votre compte et de toutes les données associées (pronostics, statistiques, messages de
        club).
      </p>

      <h2>Vos droits</h2>
      <p>
        Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de
        limitation, d'opposition et de portabilité sur vos données. Vous pouvez exercer ces droits :
      </p>
      <ul>
        <li>directement, pour l'effacement, via le bouton « Supprimer mon compte » dans votre profil ;</li>
        <li>
          par email à <Todo>email de contact</Todo> pour toute autre demande.
        </li>
      </ul>
      <p>
        Vous disposez également du droit d'introduire une réclamation auprès de la Commission Nationale de
        l'Informatique et des Libertés (CNIL) — <a href="https://www.cnil.fr">www.cnil.fr</a>.
      </p>

      <h2>Cookies et traceurs</h2>
      <p>
        Pronoming n'utilise aucun cookie publicitaire, aucun traceur de réseau social et aucun pixel de
        suivi. La seule mesure d'audience utilisée (Vercel Analytics) fonctionne sans cookie et sans
        identifiant persistant : aucun bandeau de consentement n'est donc nécessaire.
      </p>

      <h2>Mineurs</h2>
      <p>
        Pronoming est réservé aux personnes âgées de 15 ans ou plus (voir les{" "}
        <a href="/conditions-utilisation">conditions d'utilisation</a>).
      </p>
    </LegalPage>
  )
}
