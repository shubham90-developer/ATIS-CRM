import { configureStore } from '@reduxjs/toolkit'
import authSlice from './authSlice'
import { apiSlice } from './apiSlice'
import { projectApi } from './projectApi'
import { coreTeamApi } from './coreTeamApi'
import { projectCredentialsApi } from './projectCredentials'
import { collectionApi } from './collectionApi'
import { invoiceApi } from './invoiceApi'
import { noteApi } from './noteApi'
import { calenderApi } from './calenderApi'
import { myWorkApi } from './myWrokApi'
import { roleApi } from './roleApi'
import { settingApi } from './settingApi'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    [apiSlice.reducerPath]: apiSlice.reducer,
    [projectApi.reducerPath]: projectApi.reducer,
    [coreTeamApi.reducerPath]: coreTeamApi.reducer,
    [projectCredentialsApi.reducerPath]: projectCredentialsApi.reducer,
    [collectionApi.reducerPath]: collectionApi.reducer,
    [invoiceApi.reducerPath]: invoiceApi.reducer,
    [noteApi.reducerPath]: noteApi.reducer,
    [calenderApi.reducerPath]: calenderApi.reducer,
    [myWorkApi.reducerPath]: myWorkApi.reducer,
    [roleApi.reducerPath]: roleApi.reducer,
    [settingApi.reducerPath]: settingApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(
      apiSlice.middleware,
      projectApi.middleware,
      coreTeamApi.middleware,
      projectCredentialsApi.middleware,
      collectionApi.middleware,
      invoiceApi.middleware,
      noteApi.middleware,
      calenderApi.middleware,
      myWorkApi.middleware,
      roleApi.middleware,
      settingApi.middleware,
    ),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
