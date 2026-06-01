import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { RootState } from '@/store'

export interface IInvoiceItem {
  projectName: string
  projectType: string
  firstAmount: string
  secondAmount: string
  thirdAmount: string
}

export interface IInvoiceParty {
  name: string
  email: string
  address: string
  phone: string
}

export interface IInvoices {
  _id: string
  projectId: string
  invoiceNumber: string
  issueDate: string
  dueDate: string
  status: string
  paymentMethod: string
  issuedFrom: IInvoiceParty
  firstInstallment: string
  secondInstallment: string
  thirdInstallment: string
  totalAmount: string
  discount: string
  estimatedTax: string
  gst: string
  grandTotal: string
  subTotal: string
  notes: string
  logo: string
  issuedFor: IInvoiceParty
  items: IInvoiceItem[]
  isDeleted: boolean
  createdAt: string
  updatedAt: string
  __v: string
}

interface IInvoiceResponse {
  success: boolean
  statusCode: number
  message: string
  data: IInvoices | IInvoices[]
}

export const invoiceApi = createApi({
  reducerPath: 'invoiceApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://31.97.207.6:8090/v1/api',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth?.token
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      headers.set('Content-Type', 'application/json')
      return headers
    },
  }),
  tagTypes: ['Invoices'],
  endpoints: (builder) => ({
    getInvoices: builder.query<IInvoices[], void>({
      query: () => ({
        url: '/invoices',
        method: 'GET',
      }),
      transformResponse: (response: IInvoiceResponse): IInvoices[] => {
        return Array.isArray(response.data) ? response.data : [response.data]
      },
      providesTags: ['Invoices'],
    }),

    // get by id
    getInvoiceById: builder.query<IInvoices, string>({
      query: (id: string) => ({
        url: `/invoices/${id}`,
        method: 'GET',
      }),
      transformResponse: (response: IInvoiceResponse) => response.data as IInvoices,
      providesTags: (result, error, id) => [{ type: 'Invoices', id }],
    }),

    // create api
    createInvoice: builder.mutation<IInvoices, FormData>({
      query: (formData) => ({
        url: '/invoices',
        method: 'POST',
        body: formData,
      }),
      transformResponse: (response: IInvoiceResponse) => response.data as IInvoices,
      invalidatesTags: ['Invoices'],
    }),

    // update api
    updateInvoice: builder.mutation<IInvoices, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/invoices/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: (response: IInvoiceResponse) => response.data as IInvoices,
      invalidatesTags: ['Invoices'],
    }),

    // delete api
    deleteInvoice: builder.mutation<IInvoices, string>({
      query: (id) => ({
        url: `/invoices/${id}`,
        method: 'DELETE',
      }),
      transformResponse: (response: IInvoiceResponse) => response.data as IInvoices,
      invalidatesTags: ['Invoices'],
    }),
  }),
})

export const { useGetInvoicesQuery, useGetInvoiceByIdQuery, useCreateInvoiceMutation, useUpdateInvoiceMutation, useDeleteInvoiceMutation } =
  invoiceApi
