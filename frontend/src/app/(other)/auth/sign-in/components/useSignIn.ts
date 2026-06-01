'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import { useNotificationContext } from '@/context/useNotificationContext'
import { useLoginMutation } from '@/store/apiSlice'
import { useLoginRoleMutation } from '@/store/roleApi'
import { setCredentials } from '@/store/authSlice'
import { useAppDispatch } from '@/hooks/useAppDispatch'

const loginFormSchema = yup.object({
  email: yup.string().email('Please enter valid email').required('Email is required'),
  password: yup.string().required('Password is required'),
})

type LoginFormFields = yup.InferType<typeof loginFormSchema>

// Set cookie and wait for it to be written before middleware runs on redirect
const setCookieAndWait = (token: string): Promise<void> => {
  return new Promise((resolve) => {
    document.cookie = `token=${token}; path=/`
    setTimeout(resolve, 100)
  })
}

const useSignIn = () => {
  const [isStaffLogin, setIsStaffLogin] = useState(false)

  const [loginUser, { isLoading: isAdminLoading }] = useLoginMutation()
  const [loginRole, { isLoading: isRoleLoading }] = useLoginRoleMutation()

  const dispatch = useAppDispatch()
  const router = useRouter()
  const { showNotification } = useNotificationContext()

  const { control, handleSubmit, reset } = useForm<LoginFormFields>({
    resolver: yupResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const toggleLoginType = (isStaff: boolean) => {
    setIsStaffLogin(isStaff)
    reset({ email: '', password: '' })
  }

  const login = handleSubmit(async (values: LoginFormFields) => {
    try {
      let result: any

      if (isStaffLogin) {
        result = await loginRole(values).unwrap()
      } else {
        result = await loginUser(values).unwrap()
      }

      // Step 1 — save to localStorage
      localStorage.setItem('token', result.token)

      // Step 2 — set cookie and WAIT before redirecting
      // Middleware reads cookie — must be written before router.push fires
      await setCookieAndWait(result.token)

      // Step 3 — save to Redux store
      dispatch(
        setCredentials({
          token: result.token,
          user: result.data,
        }),
      )

      showNotification({
        message: result.message || 'Login successful',
        variant: 'success',
      })

      // Step 4 — redirect to /dashboard
      // Admin: middleware lets through directly
      // Staff: middleware reads permissions from token and forwards to first allowed route
      router.push('/dashboard')
    } catch (error: any) {
      showNotification({
        message: error?.data?.message || 'Invalid email or password',
        variant: 'danger',
      })
    }
  })

  return {
    loading: isAdminLoading || isRoleLoading,
    login,
    control,
    isStaffLogin,
    toggleLoginType,
  }
}

export default useSignIn
