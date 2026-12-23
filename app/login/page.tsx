"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import { motion } from "framer-motion"
import { TurnstileWidget } from "@/components/turnstile-widget"

const errorTranslations: Record<string, string> = {
  "Invalid login credentials": "Email ou mot de passe incorrect",
  "User already registered": "Un compte existe déjà avec cet email",
  "Password should be at least 6 characters": "Le mot de passe doit contenir au moins 6 caractères",
  "Unable to validate email address: invalid format": "Format d'email invalide",
  "Email not confirmed": "Email non confirmé, vérifie ta boîte mail",
  "Email rate limit exceeded": "Trop de tentatives, réessaie dans quelques minutes",
}

function translateError(message: string) {
  return errorTranslations[message] ?? message
}

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState<"signup" | "login" | "reset" | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetSent, setResetSent] = useState(false)
  const [signupPendingConfirmation, setSignupPendingConfirmation] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [referredBy, setReferredBy] = useState<string | null>(null)
  const [captchaToken, setCaptchaToken] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref")
    if (ref) setReferredBy(ref)
  }, [])

  const handleForgotPassword = async () => {
    setError(null)

    if (!email) {
      setError("Entre ton email d'abord")
      return
    }

    setLoading("reset")

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
      captchaToken: captchaToken ?? undefined,
    })

    setLoading(null)
    window.turnstile?.reset()
    setCaptchaToken(null)

    if (error) {
      setError(translateError(error.message))
      return
    }

    setResetSent(true)
  }

  const handleSignup = async () => {
    setError(null)

    if (!acceptedTerms) {
      setError("Tu dois confirmer avoir 15 ans ou plus et accepter les conditions d'utilisation")
      return
    }

    setLoading("signup")

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: referredBy ? { referred_by: referredBy } : undefined,
        captchaToken: captchaToken ?? undefined,
      },
    })

    setLoading(null)
    window.turnstile?.reset()
    setCaptchaToken(null)

    if (error) {
      setError(translateError(error.message))
      return
    }

    // Le profil (points/xp/level de départ) est créé automatiquement côté
    // serveur (trigger Supabase) dès que le compte est créé — plus besoin
    // de l'insérer nous-mêmes ici, et surtout, plus moyen d'en trafiquer
    // les valeurs de départ depuis le navigateur.

    if (!data.session) {
      setSignupPendingConfirmation(true)
      return
    }

    router.push("/onboarding")
  }

  const handleLogin = async () => {
    setError(null)
    setLoading("login")

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
      options: { captchaToken: captchaToken ?? undefined },
    })

    window.turnstile?.reset()
    setCaptchaToken(null)

    if (error) {
      setLoading(null)
      setError(translateError(error.message))
      return
    }

    const user = data.user

    if (!user) {
      setLoading(null)
      router.push("/")
      return
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("onboarding_completed")
      .eq("id", user.id)
      .single()

    setLoading(null)

    if (!profile) {
      await supabase.from("profiles").insert({
        id: user.id,
        username: user.email?.split("@")[0] || "player",
        points: 1000,
        xp: 0,
        level: 1,
        onboarding_completed: false,
      })

      router.push("/onboarding")
      return
    }

    if (profile.onboarding_completed === false) {
      router.push("/onboarding")
    } else {
      router.push("/")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="mb-10 text-center">
          <img
            src="/pronoming_logo_P_fixed.svg"
            alt="Pronoming"
            width={88}
            height={88}
            className="mx-auto mb-4"
          />

          <h1
            className="inline-block bg-clip-text text-5xl font-extrabold text-transparent"
            style={{ backgroundImage: "linear-gradient(to right, #c084fc, #dc2626 80%)" }}
          >
            PRONOMING
          </h1>

          <p className="mt-3 text-zinc-400">
            Competitive Esports Predictions
          </p>

          <p className="mt-1 text-sm text-zinc-600">
            Quand les pronostics rencontrent le gaming
          </p>

          {referredBy && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-purple-500/10 px-4 py-2 text-sm font-bold text-purple-300"
            >
              🎉 Tu as été invité sur Pronoming !
            </motion.div>
          )}
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-950 p-6 shadow-[0_0_30px_rgba(124,58,237,0.15)]">
          {signupPendingConfirmation ? (
            <div className="text-center">
              <p className="text-white">
                Compte créé ! Vérifie ta boîte mail (et tes spams) pour confirmer ton adresse avant de te connecter.
              </p>

              <button
                onClick={() => {
                  setSignupPendingConfirmation(false)
                  setError(null)
                }}
                className="mt-5 text-sm font-bold text-purple-300"
              >
                Retour à la connexion
              </button>
            </div>
          ) : showForgotPassword ? (
            resetSent ? (
              <div className="text-center">
                <p className="text-white">
                  Email envoyé ! Vérifie ta boîte mail (et tes spams) pour le lien de réinitialisation.
                </p>

                <button
                  onClick={() => {
                    setShowForgotPassword(false)
                    setResetSent(false)
                    setError(null)
                  }}
                  className="mt-5 text-sm font-bold text-purple-300"
                >
                  Retour à la connexion
                </button>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mb-4 w-full rounded-xl bg-black p-4 text-white"
                />

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                  >
                    {error}
                  </motion.p>
                )}

                <TurnstileWidget onToken={setCaptchaToken} />

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  disabled={loading !== null}
                  onClick={handleForgotPassword}
                  className="w-full rounded-xl p-4 font-bold text-white transition hover:opacity-90 disabled:opacity-60"
                  style={{
                    background: "linear-gradient(to right, #7c3aed, #dc2626)",
                    boxShadow: "0 8px 24px rgba(124,58,237,0.35)",
                  }}
                >
                  {loading === "reset" ? "Envoi..." : "Envoyer le lien de réinitialisation"}
                </motion.button>

                <button
                  onClick={() => {
                    setShowForgotPassword(false)
                    setError(null)
                  }}
                  className="mt-4 w-full text-center text-sm text-zinc-500"
                >
                  Retour à la connexion
                </button>
              </>
            )
          ) : (
            <>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mb-4 w-full rounded-xl bg-black p-4 text-white"
              />

              <div className="mb-1 flex items-center justify-between">
                <label className="text-sm text-zinc-400">Mot de passe</label>

                <button
                  onClick={() => {
                    setShowForgotPassword(true)
                    setError(null)
                  }}
                  className="text-sm text-zinc-500 hover:text-purple-300"
                >
                  Mot de passe oublié ?
                </button>
              </div>

              <input
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mb-4 w-full rounded-xl bg-black p-4 text-white"
              />

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                >
                  {error}
                </motion.p>
              )}

              <label className="mb-4 flex items-start gap-2 text-xs text-zinc-400">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-purple-500"
                />
                <span>
                  J'ai 15 ans ou plus et j'accepte les{" "}
                  <Link href="/conditions-utilisation" className="font-bold text-purple-300 underline">
                    conditions d'utilisation
                  </Link>
                </span>
              </label>

              <TurnstileWidget onToken={setCaptchaToken} />

              <motion.button
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                disabled={loading !== null || !acceptedTerms}
                onClick={handleSignup}
                className="mb-3 w-full rounded-xl p-4 font-bold text-white transition hover:opacity-90 disabled:opacity-60"
                style={{
                  background: "linear-gradient(to right, #7c3aed, #dc2626)",
                  boxShadow: "0 8px 24px rgba(124,58,237,0.35)",
                }}
              >
                {loading === "signup" ? "Création..." : "Créer un compte"}
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                disabled={loading !== null}
                onClick={handleLogin}
                className="w-full rounded-xl bg-transparent p-4 font-bold transition hover:bg-purple-500/10 disabled:opacity-60"
                style={{ border: "1px solid #7c3aed", color: "#7c3aed" }}
              >
                {loading === "login" ? "Connexion..." : "Se connecter"}
              </motion.button>
            </>
          )}
        </div>

        <div className="mt-6 text-center text-xs text-zinc-600">
          Aucun argent réel • Jeu de prédictions esport
        </div>

        <div className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1 text-center text-[11px] text-zinc-700">
          <Link href="/mentions-legales" className="hover:text-zinc-500">
            Mentions légales
          </Link>
          <Link href="/confidentialite" className="hover:text-zinc-500">
            Confidentialité
          </Link>
          <Link href="/conditions-utilisation" className="hover:text-zinc-500">
            CGU
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
