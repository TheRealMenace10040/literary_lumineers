// The known raters. Add a name here to let a new person join in.
export const USERS = ['Dennis', 'Isabelle'] as const

export type UserName = (typeof USERS)[number]
