import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { RootState } from '@/store'

export interface ITeams {
  _id: string
  name: string
  designation: string
  email: string
  mobile: string
  joiningDate: string
  status: string
  avatar: string
  isDeleted: boolean
  createdAt: string
  updatedAt: string
}

interface TeamResponse {
  success: boolean
  statusCode: number
  message: string
  data: ITeams | ITeams[]
}

export const coreTeamApi = createApi({
  reducerPath: 'coreTeamApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'http://31.97.207.6:8090/v1/api',

    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState)?.auth?.token

      console.log('TOKEN =>', token)

      if (token) {
        headers.set('authorization', `Bearer ${token}`)
      }

      headers.set('Content-Type', 'application/json')

      return headers
    },
  }),

  tagTypes: ['Teams'],

  endpoints: (builder) => ({
    getTeams: builder.query<ITeams[], void>({
      query: () => ({
        url: '/team-members',
        method: 'GET',
      }),

      transformResponse: (response: TeamResponse): ITeams[] => {
        return Array.isArray(response.data) ? response.data : [response.data]
      },

      providesTags: ['Teams'],
    }),

    // single
    getTeamById: builder.query<ITeams, string>({
      query: (id) => `/team-members/${id}`,
      transformResponse: (response: TeamResponse) => response.data as ITeams,
      providesTags: (result, error, id) => [{ type: 'Teams', id }],
    }),

    // create team api
    createTeam: builder.mutation<ITeams, FormData>({
      query: (formData) => ({
        url: '/team-members',
        method: 'POST',
        body: formData,
      }),

      transformResponse: (response: TeamResponse) => response.data as ITeams,

      invalidatesTags: ['Teams'],
    }),

    // update team api
    updateTeam: builder.mutation<ITeams, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/team-members/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: (response: TeamResponse) => response.data as ITeams,
      invalidatesTags: ['Teams'],
    }),

    // delete team api
    deleteTeam: builder.mutation<ITeams, string>({
      query: (id) => ({
        url: `/team-members/${id}`,
        method: 'DELETE',
      }),

      transformResponse: (response: TeamResponse) => response.data as ITeams,

      invalidatesTags: ['Teams'],
    }),
  }),
})

export const { useGetTeamsQuery, useGetTeamByIdQuery, useCreateTeamMutation, useDeleteTeamMutation, useUpdateTeamMutation } = coreTeamApi
