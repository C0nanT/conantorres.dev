'use client'

import { getContactEmail } from '@/lib/site-data'
import { THEME_COLORS } from '@/lib/theme-colors'
import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const contactEmail = getContactEmail()
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Global application error:', error)
  }, [error])

  return (
    <html lang="pt-BR">
      <body style={{ margin: 0 }}>
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            fontFamily: 'system-ui, sans-serif',
            backgroundColor: THEME_COLORS.background,
          }}
        >
          <div
            style={{
              maxWidth: '32rem',
              width: '100%',
              backgroundColor: THEME_COLORS.card,
              borderRadius: '0.75rem',
              padding: '3rem',
              textAlign: 'center',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div
              style={{
                width: '5rem',
                height: '5rem',
                backgroundColor: THEME_COLORS.background,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 2rem',
                fontSize: '2rem',
              }}
            >
              ⚠️
            </div>

            <h1
              style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                color: THEME_COLORS.foreground,
              }}
            >
              Erro Crítico
            </h1>

            <p
              style={{
                fontSize: '1.125rem',
                color: THEME_COLORS.mutedForeground,
                marginBottom: '2rem',
              }}
            >
              Ocorreu um erro crítico na aplicação. Nossa equipe foi notificada.
            </p>

            <button
              type="button"
              onClick={reset}
              style={{
                backgroundColor: THEME_COLORS.primary,
                color: THEME_COLORS.background,
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                fontSize: '1rem',
                fontWeight: '500',
                cursor: 'pointer',
                marginRight: '1rem',
              }}
            >
              Tentar Novamente
            </button>

            <button
              type="button"
              onClick={() => {
                window.location.href = '/'
              }}
              style={{
                backgroundColor: 'transparent',
                color: THEME_COLORS.mutedForeground,
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: `1px solid ${THEME_COLORS.mutedForeground}`,
                fontSize: '1rem',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Voltar ao Início
            </button>

            <div
              style={{
                marginTop: '2rem',
                paddingTop: '2rem',
                borderTop: `1px solid ${THEME_COLORS.border}`,
                fontSize: '0.875rem',
                color: THEME_COLORS.mutedForeground,
              }}
            >
              <p>
                Se o problema persistir, entre em contato:{' '}
                <a
                  href={`mailto:${contactEmail}`}
                  style={{
                    color: THEME_COLORS.primary,
                    textDecoration: 'underline',
                  }}
                >
                  {contactEmail}
                </a>
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  )
}
