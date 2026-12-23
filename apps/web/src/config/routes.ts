export const appPrefix = '/app';

export const appRoutes = {
  inventory: `${appPrefix}`,
  add: `${appPrefix}/add`,
  scanner: `${appPrefix}/add/scan`,
  settings: `${appPrefix}/settings`,
  notifications: `${appPrefix}/settings/notifications`,
  account: `${appPrefix}/settings/account`,
} as const;

// derives a union of all route values
// see https://bobbyhadz.com/blog/typescript-create-union-type-from-array#create-a-union-type-from-an-objects-values-or-keys-in-ts
export type AppRoute = (typeof appRoutes)[keyof typeof appRoutes];
