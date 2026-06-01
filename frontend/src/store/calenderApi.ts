import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { RootState as IRootState } from '@/store'

export interface ICalender {
  _id: string
  title: string
  description: string
  category: string
  start: string
  end: string
  allDay: string
}

interface ICalenderResponse {
  success: boolean
  statusCode: number
  message: string
  data: ICalender | ICalender[]
}

export interface CalendarPayload {
  title: string
  description: string
  category: string
  start: string
  end: string
}

export const calenderApi = createApi({
  reducerPath: 'calenderApi',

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

  tagTypes: ['Calender'],

  endpoints: (builder) => ({
    // GET
    getCalender: builder.query<ICalender[], void>({
      query: () => ({
        url: '/events',
        method: 'GET',
      }),

      transformResponse: (response: ICalenderResponse): ICalender[] => {
        return Array.isArray(response.data) ? response.data : [response.data]
      },

      providesTags: ['Calender'],
    }),

    // GET BY ID
    getCalenderById: builder.query<ICalender, string>({
      query: (id) => ({
        url: `/events/${id}`,
        method: 'GET',
      }),

      transformResponse: (response: ICalenderResponse) => response.data as ICalender,

      providesTags: (result, error, id) => [{ type: 'Calender', id }],
    }),

    // CREATE
    createCalender: builder.mutation<ICalender, CalendarPayload>({
      query: (data) => ({
        url: '/events',

        method: 'POST',

        body: data,
      }),

      transformResponse: (response: ICalenderResponse) => response.data as ICalender,

      invalidatesTags: ['Calender'],
    }),

    // UPDATE
    updateCalender: builder.mutation<
      ICalender,
      {
        id: string
        data: CalendarPayload
      }
    >({
      query: ({ id, data }) => ({
        url: `/events/${id}`,

        method: 'PUT',

        body: data,
      }),

      transformResponse: (response: ICalenderResponse) => response.data as ICalender,

      invalidatesTags: ['Calender'],
    }),

    // DELETE
    deleteCalender: builder.mutation<ICalender, string>({
      query: (id) => ({
        url: `/events/${id}`,

        method: 'DELETE',
      }),

      transformResponse: (response: ICalenderResponse) => response.data as ICalender,

      invalidatesTags: ['Calender'],
    }),
  }),
})

export const { useGetCalenderQuery, useCreateCalenderMutation, useGetCalenderByIdQuery, useUpdateCalenderMutation, useDeleteCalenderMutation } =
  calenderApi
