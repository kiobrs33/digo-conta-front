import { config } from "../../config/env";

export const persistedStoreMiddlware =
  (store: { getState: () => unknown }) =>
  (next: (arg0: unknown) => void) =>
  (action: unknown) => {
    next(action);
    localStorage.setItem(config.keyStorage, JSON.stringify(store.getState()));
  };
