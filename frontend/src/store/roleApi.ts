import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { RootState as IRootState } from '@/store'

export interface IRole {
  _id: string
  employeeId: string
  employeeName: string
  role: string
  email: string
  password: string
  permissions: string[]
  isDeleted?: boolean
  createdAt?: string
  updatedAt?: string
}

interface IRoleResponse {
  success: boolean
  statusCode: number
  message: string
  data: IRole | IRole[]
  meta?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

interface ILoginResponse {
  success: boolean
  statusCode: number
  message: string
  token: string
  data: IRole
}

interface IPermissionsResponse {
  success: boolean
  statusCode: number
  message: string
  data: string[]
}

export const roleApi = createApi({
  reducerPath: 'roleApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:8090/v1/api',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as IRootState)?.auth?.token
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      headers.set('Content-Type', 'application/json')
      return headers
    },
  }),
  tagTypes: ['Role'],
  endpoints: (builder) => ({
    // Login — no auth token needed
    loginRole: builder.mutation<ILoginResponse, { email: string; password: string }>({
      query: (credentials) => ({
        url: '/roles/login',
        method: 'POST',
        body: credentials,
      }),
    }),

    // Get all roles (paginated + search)
    getRole: builder.query<{ data: IRole[]; meta: IRoleResponse['meta'] }, { page?: number; limit?: number; search?: string } | void>({
      query: (params) => ({
        url: '/roles',
        method: 'GET',
        params: params ?? {},
      }),
      transformResponse: (response: IRoleResponse) => ({
        data: Array.isArray(response.data) ? response.data : [response.data],
        meta: response.meta,
      }),
      providesTags: ['Role'],
    }),

    // Get role by ID
    getRoleById: builder.query<IRole, string>({
      query: (id) => ({
        url: `/roles/${id}`,
        method: 'GET',
      }),
      transformResponse: (response: IRoleResponse) => response.data as IRole,
      providesTags: (result, error, id) => [{ type: 'Role', id }],
    }),

    // Create role — JSON body (not FormData)
    createRole: builder.mutation<IRole, Partial<IRole>>({
      query: (data) => ({
        url: '/roles',
        method: 'POST',
        body: data,
      }),
      transformResponse: (response: IRoleResponse) => response.data as IRole,
      invalidatesTags: ['Role'],
    }),

    // Update role
    updateRole: builder.mutation<IRole, { id: string; data: Partial<IRole> }>({
      query: ({ id, data }) => ({
        url: `/roles/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: (response: IRoleResponse) => response.data as IRole,
      invalidatesTags: ['Role'],
    }),

    // Delete role (soft delete)
    deleteRole: builder.mutation<IRole, string>({
      query: (id) => ({
        url: `/roles/${id}`,
        method: 'DELETE',
      }),
      transformResponse: (response: IRoleResponse) => response.data as IRole,
      invalidatesTags: ['Role'],
    }),

    // Get available permissions list
    getAvailablePermissions: builder.query<string[], void>({
      query: () => ({
        url: '/roles/permissions/available',
        method: 'GET',
      }),
      transformResponse: (response: IPermissionsResponse) => response.data,
    }),
  }),
})

export const {
  useLoginRoleMutation,
  useGetRoleQuery,
  useGetRoleByIdQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useDeleteRoleMutation,
  useGetAvailablePermissionsQuery,
} = roleApi
