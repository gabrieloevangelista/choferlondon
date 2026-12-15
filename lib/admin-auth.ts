import { cookies } from "next/headers"
import type { NextRequest } from "next/server"

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin"
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Chofer@2025"

export interface AdminUser {
  username: string
  role: "admin"
}

export async function validateAdminCredentials(
  username: string,
  password: string,
): Promise<AdminUser | null> {
  try {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      return {
        username: ADMIN_USERNAME,
        role: "admin",
      }
    }
    return null
  } catch (error) {
    console.error("Erro na validação de credenciais:", error)
    return null
  }
}

export function createSimpleSession(): {
  access_token: string
  refresh_token: string
  expires_in: number
} {
  const now = Date.now()
  return {
    access_token: `admin_token_${now}`,
    refresh_token: `admin_refresh_${now}`,
    expires_in: 24 * 60 * 60,
  }
}

export async function getAuthenticatedUser(): Promise<AdminUser | null> {
  try {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get("admin-token")?.value

    if (!accessToken || !accessToken.startsWith("admin_token_")) {
      return null
    }

    return {
      username: ADMIN_USERNAME,
      role: "admin",
    }
  } catch (error) {
    console.error("Erro ao obter usuário autenticado:", error)
    return null
  }
}

export function isAuthenticated(request: NextRequest): boolean {
  const accessToken = request.cookies.get("admin-token")?.value
  return !!(accessToken && accessToken.startsWith("admin_token_"))
}

export async function signOut() {
  console.log("Logout realizado")
}
