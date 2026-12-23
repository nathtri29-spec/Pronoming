import { LegalPage, Todo } from "@/components/legal-page"

export default function ConditionsUtilisationPage() {
  return (
    <LegalPage title="Conditions d'utilisation" updatedAt="23/12/2026">
      <h2>Objet</h2>
      <p>
        Pronoming est une plateforme ludique et gratuite permettant de pronostiquer l'issue de matchs
        esport, en utilisant des points virtuels. En créant un compte, vous acceptez sans réserve les
        présentes conditions d'utilisation.
      </p>

      <h2>Aucun argent réel</h2>
      <p>
        Les points utilisés sur Pronoming <strong>n'ont aucune valeur monétaire ou réelle</strong>. Ils ne
        peuvent en aucun cas être achetés avec de l'argent réel, ni être convertis en argent, en cadeaux ou
        en tout autre avantage ayant une valeur réelle. Pronoming n'est donc ni un jeu d'argent, ni un jeu de
        hasard au sens de la réglementation française, et n'est soumis à aucun agrément de l'Autorité
        Nationale des Jeux.
      </p>

      <h2>Âge minimum</h2>
      <p>
        L'inscription sur Pronoming est réservée aux personnes âgées de <strong>15 ans ou plus</strong>. En
        créant un compte, vous certifiez avoir au moins 15 ans.
      </p>

      <h2>Compte utilisateur</h2>
      <ul>
        <li>Un compte est strictement personnel et ne peut être partagé.</li>
        <li>La création de plusieurs comptes par une même personne (multi-compte) est interdite.</li>
        <li>Vous êtes responsable de la confidentialité de votre mot de passe.</li>
      </ul>

      <h2>Comportements interdits</h2>
      <p>Sont notamment interdits :</p>
      <ul>
        <li>la triche, l'exploitation de bugs ou de failles du service ;</li>
        <li>toute tentative de manipulation des résultats de matchs ou du classement ;</li>
        <li>le harcèlement ou les propos injurieux envers d'autres utilisateurs, y compris dans les clubs ;</li>
        <li>toute utilisation du service à des fins illégales.</li>
      </ul>

      <h2>Sanctions</h2>
      <p>
        En cas de non-respect des présentes conditions, l'éditeur se réserve le droit d'avertir, de
        suspendre temporairement ou de bannir définitivement un compte, sans préavis en cas de faute grave,
        et sans que cela ouvre droit à une quelconque indemnité.
      </p>

      <h2>Résultats des matchs</h2>
      <p>
        Les résultats des matchs sont saisis manuellement par l'éditeur. Bien que la plus grande attention
        soit portée à leur exactitude, une erreur de saisie ne pourra pas engager la responsabilité de
        l'éditeur ni ouvrir droit à un dédommagement, les points concernés n'ayant aucune valeur réelle.
      </p>

      <h2>Disponibilité du service</h2>
      <p>
        Pronoming est fourni « en l'état », sans garantie de disponibilité continue. Le service peut être
        interrompu, modifié ou arrêté à tout moment, notamment pour des raisons de maintenance.
      </p>

      <h2>Suppression de compte</h2>
      <p>
        Vous pouvez supprimer votre compte à tout moment depuis votre profil. Cette action est définitive et
        entraîne l'effacement de l'ensemble de vos données, conformément à notre{" "}
        <a href="/confidentialite">politique de confidentialité</a>.
      </p>

      <h2>Modification des conditions</h2>
      <p>
        L'éditeur peut modifier les présentes conditions à tout moment. Les utilisateurs seront informés de
        toute modification substantielle via l'application.
      </p>

      <h2>Droit applicable</h2>
      <p>
        Les présentes conditions sont soumises au droit français. Tout litige relève de la compétence des
        tribunaux français.
      </p>

      <h2>Contact</h2>
      <p>
        Pour toute question relative aux présentes conditions : <Todo>email de contact</Todo>.
      </p>
    </LegalPage>
  )
}
