export const SIGN_IN = "/sign-in";
export const SIGN_UP = "/sign-up";

/** The only pages open to people who are not signed in. */
export const isAuthPage = (path: string) => path === SIGN_IN || path === SIGN_UP;

export const MIN_PASSWORD = 8;
