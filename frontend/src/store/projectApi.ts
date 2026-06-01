import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { RootState as IRootState } from '@/store'

export interface IProjects {
  _id: string
  name: string
  progress: string
  projectName: string
  description: string
  duration: string
  endDate: Date
  file: FileList
  isDeleted: boolean
  lpoNumber: string
  ownerEmail: string
  ownerMobile: string
  ownerName: string
  ownerAddress: string
  priority: string
  projectManager: string
  projectType: string
  quotationNumber: string
  refUrl: string
  startDate: Date
  status: string
  createdAt: string
  updatedAt: string
  assignedTo: string
  assignedMembers: string[]
}

interface ProjectsResponse {
  success: boolean
  statusCode: number
  message: string
  data: IProjects | IProjects[]
}

export const projectApi = createApi({
  reducerPath: 'projectApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'http://31.97.207.6:8090/v1/api',

    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as IRootState).auth.token

      console.log('TOKEN =>', token)

      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }

      return headers
    },
  }),

  tagTypes: ['Projects'],

  endpoints: (builder) => ({
    getProject: builder.query<IProjects[], void>({
      query: () => '/projects',

      transformResponse: (response: ProjectsResponse): IProjects[] => {
        return Array.isArray(response.data) ? response.data : [response.data]
      },

      providesTags: ['Projects'],
    }),

    // id
    getProjectById: builder.query<IProjects, string>({
      query: (id) => `/projects/${id}`,
      transformResponse: (response: ProjectsResponse) => response.data as IProjects,
      providesTags: (result, error, id) => [{ type: 'Projects', id }],
    }),

    // create API
    createProjects: builder.mutation<IProjects, FormData>({
      query: (formData) => ({
        url: '/projects',
        method: 'POST',
        body: formData,
      }),

      transformResponse: (response: ProjectsResponse) => response.data as IProjects,
      invalidatesTags: ['Projects'],
    }),

    // update api
    updateProject: builder.mutation<IProjects, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/projects/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: (response: ProjectsResponse) => response.data as IProjects,
      invalidatesTags: (result, error, { id }) => [{ type: 'Projects', id }, 'Projects'],
    }),

    // delete project
    deleteProject: builder.mutation<IProjects, string>({
      query: (id) => ({
        url: `/projects/${id}`,
        method: 'DELETE',
      }),

      transformResponse: (response: ProjectsResponse) => response.data as IProjects,

      invalidatesTags: ['Projects'],
    }),
  }),
})

export const { useGetProjectQuery, useGetProjectByIdQuery, useCreateProjectsMutation, useUpdateProjectMutation, useDeleteProjectMutation } =
  projectApi
