import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { RootState as IRootState } from '@/store'

export interface IProjectsCredentials {
  _id: string
  projectId: string
  projectName: string
  description: string
}

interface IProjectCredentialsResponse {
  success: boolean
  statusCode: number
  message: string
  data: IProjectsCredentials[] | IProjectsCredentials
}

export const projectCredentialsApi = createApi({
  reducerPath: 'projectCredentialsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://31.97.207.6:8090/v1/api',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as IRootState).auth.token
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      return headers
    },
  }),
  tagTypes: ['ProjectsCredentials'],

  endpoints: (builder) => ({
    getProjectCredentials: builder.query<IProjectsCredentials[], void>({
      query: () => '/project-credentials',
      transformResponse: (response: IProjectCredentialsResponse): IProjectsCredentials[] => {
        return Array.isArray(response.data) ? response.data : [response.data]
      },
      providesTags: ['ProjectsCredentials'],
    }),

    // single id api

    getCredentialsById: builder.query<IProjectsCredentials, string>({
      query: (id) => `/project-credentials/${id}`,
      transformResponse: (response: IProjectCredentialsResponse) => response.data as IProjectsCredentials,
      providesTags: (result, error, id) => [{ type: 'ProjectsCredentials', id }],
    }),

    // CREATE
    createeCredentials: builder.mutation<IProjectsCredentials, FormData>({
      query: (formData) => ({
        url: '/project-credentials',
        method: 'POST',
        body: formData,
      }),

      transformResponse: (response: IProjectCredentialsResponse): IProjectsCredentials => {
        return response.data as IProjectsCredentials
      },

      invalidatesTags: ['ProjectsCredentials'],
    }),

    // update api
    updateCredentials: builder.mutation<IProjectsCredentials, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/project-credentials/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: (response: IProjectCredentialsResponse) => response.data as IProjectsCredentials,
      invalidatesTags: ['ProjectsCredentials'],
    }),

    // delete API
    deletCredentials: builder.mutation<IProjectsCredentials, string>({
      query: (id) => ({
        url: `/project-credentials/${id}`,
        method: 'DELETE',
      }),
      transformResponse: (response: IProjectCredentialsResponse) => response.data as IProjectsCredentials,
      invalidatesTags: ['ProjectsCredentials'],
    }),
  }),
})

export const {
  useGetProjectCredentialsQuery,
  useGetCredentialsByIdQuery,
  useDeletCredentialsMutation,
  useCreateeCredentialsMutation,
  useUpdateCredentialsMutation,
} = projectCredentialsApi
