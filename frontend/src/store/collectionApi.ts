import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { RootState as IRootState } from '@/store'

export interface ICollection {
  _id: string
  projectId: string
  projectName: string
  quotationNumber: string
  lpoNumber: string
  status: string
  priority: string
  ownerName: string
  ownerMobile: string
  ownerEmail: string
  ownerAddress: string
  totalAmount: string
  pendingAmount: string
  firstInstallment: string
  secondInstallment: string
  thirdInstallment: string
  receivedAmount: string
  paymentMethod: string
  paymentDate: string
  dueDate: string
  assignedTo: string[]
  progress: string
  advanceAmount: string
  additionalCharges: string
  tax: string
  gst: string
  discount: string
}

interface ICollectionResponse {
  success: boolean
  message: string
  statusCode: number
  data: ICollection[] | ICollection
}

export const collectionApi = createApi({
  reducerPath: 'collectionApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://31.97.207.6:8090/v1/api/',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as IRootState).auth.token
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      headers.set('Content-Type', 'application/json')
      return headers
    },
  }),
  tagTypes: ['collections'],
  endpoints: (builder) => ({
    // get all api
    getCollection: builder.query<ICollection[], void>({
      query: () => ({
        url: '/collections',
        method: 'GET',
      }),
      transformResponse: (response: ICollectionResponse): ICollection[] => {
        return Array.isArray(response.data) ? response.data : [response.data]
      },
      providesTags: ['collections'],
    }),

    // get by id api
    getCollectionById: builder.query<ICollection, string>({
      query: (id) => ({
        url: '/collections/${id}',
        method: 'GET',
      }),
      transformResponse: (response: ICollectionResponse) => response.data as ICollection,
      providesTags: (result, error, id) => [{ type: 'collections', id }],
    }),

    // create api
    createCollection: builder.mutation<ICollection, FormData>({
      query: (formData) => ({
        url: '/collections',
        method: 'POST',
        body: formData,
      }),
      transformResponse: (response: ICollectionResponse) => response.data as ICollection,
      invalidatesTags: ['collections'],
    }),

    // update qpi
    updateCollection: builder.mutation<ICollection, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/collections/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: (response: ICollectionResponse) => response.data as ICollection,
      invalidatesTags: ['collections'],
    }),

    // delete api
    deleteCollection: builder.mutation<ICollection, string>({
      query: (id) => ({
        url: `/collections/${id}`,
        method: 'DELETE',
      }),
      transformResponse: (response: ICollectionResponse) => response.data as ICollection,
      invalidatesTags: ['collections'],
    }),
  }),
})

export const {
  useGetCollectionQuery,
  useGetCollectionByIdQuery,
  useCreateCollectionMutation,
  useUpdateCollectionMutation,
  useDeleteCollectionMutation,
} = collectionApi
