import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import {
  persistStore,
  persistReducer,
  FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

import preferencesReducer from "./slices/preferencesSlice";
import favoritesReducer   from "./slices/favoritesSlice";
import uiReducer          from "./slices/uiSlice";
import { newsApi }        from "./api/newsApi";
import { tmdbApi }        from "./api/tmdbApi";

const rootReducer = combineReducers({
  preferences: preferencesReducer,
  favorites:   favoritesReducer,
  ui:          uiReducer,
  [newsApi.reducerPath]: newsApi.reducer,
  [tmdbApi.reducerPath]: tmdbApi.reducer,
});

const persistConfig = {
  key: "nexfeed-root",
  storage,
  whitelist: ["preferences", "favorites"],  // only these are persisted
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    })
    .concat(newsApi.middleware)
    .concat(tmdbApi.middleware),
});

export const persistor = persistStore(store);

export type RootState   = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch       = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
