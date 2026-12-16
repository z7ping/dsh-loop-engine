import * as session from '@deepseek-ai/dsh-session'

// 0.3 moved the store helpers. Resolve only on newer hosts so 0.2 still
// works without installing a second copy of the host's session service.
const storeId = '@deepseek-ai/dsh-session-store'
const store: Pick<typeof session, 'canonicalHeader' | 'SessionPreparation'> =
  'SessionPreparation' in session ? session : await import(storeId)

export const { canonicalHeader, SessionPreparation } = store
export type SessionPreparation = session.SessionPreparation

export const usesSessionData = !('SessionPreparation' in session)
