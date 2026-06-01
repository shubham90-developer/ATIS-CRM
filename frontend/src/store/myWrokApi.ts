import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { RootState as IRootState } from '@/store'

export interface IWork {
  _id: string
  projectId: string
  projectName: string
  title: string
  description: string
  subtitle: string
  attachments: string
  createdIn: string
  projectType: string
  status: string
  priority: string
  assignee: string
  scheduledFor: string
  estimatedTime: string
  dueDate: string
  isDeleted: boolean
  createdAt: string
  updatedAt: string
}

interface IWorkResponse {
  success: boolean
  statusCode: number
  message: string
  data: IWork[] | IWork
}

export const myWorkApi = createApi({
  reducerPath: 'myWorkApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://31.97.207.6:8090/v1/api',

    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as IRootState)?.auth?.token

      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }

      headers.set('Content-Type', 'application/json')

      return headers
    },
  }),

  tagTypes: ['myWork'],
  endpoints: (builder) => ({
    // get api
    getWork: builder.query<IWork[], void>({
      query: () => ({
        url: '/tasks',
        method: 'GET',
      }),
      transformResponse: (response: IWorkResponse): IWork[] => {
        return Array.isArray(response.data) ? response.data : [response.data]
      },
      providesTags: ['myWork'],
    }),

    // by is
    getWorkById: builder.query<IWork, string>({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: 'GET',
      }),
      transformResponse: (response: IWorkResponse) => response.data as IWork,
      providesTags: (result, error, id) => [{ type: 'myWork', id }],
    }),

    // create api
    createWork: builder.mutation<IWork, FormData>({
      query: (formData) => ({
        url: '/tasks',
        method: 'POST',
        body: formData,
      }),
      transformResponse: (response: IWorkResponse) => response.data as IWork,
      invalidatesTags: ['myWork'],
    }),

    // update api
    updateWork: builder.mutation<IWork, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/tasks/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: (response: IWorkResponse) => response.data as IWork,
      invalidatesTags: ['myWork'],
    }),

    // delete api
    deleteWork: builder.mutation<IWork, string>({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: 'DELETE',
      }),
      transformResponse: (response: IWorkResponse) => response.data as IWork,
      invalidatesTags: ['myWork'],
    }),
  }),
})

export const { useGetWorkQuery, useGetWorkByIdQuery, useCreateWorkMutation, useUpdateWorkMutation, useDeleteWorkMutation } = myWorkApi
