const USERNAME_PATTERN = /^[A-Za-z0-9_-]{3,20}$/
const RESERVED_USERNAMES = ["admin", "oracle", "pronoming", "moderateur"]
const FORMAT_ERROR = "Le pseudo doit faire entre 3 et 20 caractères : lettres, chiffres, _ ou -"
const RESERVED_ERROR = "Ce pseudo est réservé, choisis-en un autre"

export function validateUsernameFormat(value: string): string | null {
  const trimmed = value.trim()

  if (!USERNAME_PATTERN.test(trimmed)) {
    return FORMAT_ERROR
  }

  if (RESERVED_USERNAMES.includes(trimmed.toLowerCase())) {
    return RESERVED_ERROR
  }

  return null
}

export function translateUsernameServerError(error: { code?: string; message?: string }): string {
  if (error.code === "23505") {
    return "Ce pseudo est déjà pris"
  }

  if (error.message?.toLowerCase().includes("pseudo invalide")) {
    return FORMAT_ERROR
  }

  if (error.message?.toLowerCase().includes("reserve")) {
    return RESERVED_ERROR
  }

  return error.message ?? "Erreur inconnue"
}
