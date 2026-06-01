'use client'
import TextFormInput from '@/components/form/TextFormInput'
import PasswordFormInput from '@/components/form/PasswordFormInput'
import { Button } from 'react-bootstrap'
import useSignIn from './useSignIn'

const LoginForm = () => {
  const { loading, login, control, isStaffLogin, toggleLoginType } = useSignIn()

  return (
    <>
      {/* Toggle */}
      <div className="d-flex mb-4 border rounded overflow-hidden">
        <button
          type="button"
          className={`flex-grow-1 py-2 border-0 fw-medium ${!isStaffLogin ? 'bg-primary text-white' : 'bg-light text-muted'}`}
          onClick={() => toggleLoginType(false)}>
          Admin
        </button>
        <button
          type="button"
          className={`flex-grow-1 py-2 border-0 fw-medium ${isStaffLogin ? 'bg-primary text-white' : 'bg-light text-muted'}`}
          onClick={() => toggleLoginType(true)}>
          Staff
        </button>
      </div>

      {/* Small hint */}
      <p className="text-muted text-center mb-3" style={{ fontSize: '0.85rem' }}>
        {isStaffLogin ? 'Sign in with your staff credentials' : 'Sign in with your admin credentials'}
      </p>

      <form className="authentication-form" onSubmit={login}>
        <TextFormInput control={control} name="email" containerClassName="mb-3" label="Email" id="email-id" placeholder="Enter your email" />

        <PasswordFormInput
          control={control}
          name="password"
          containerClassName="mb-3"
          placeholder="Enter your password"
          id="password-id"
          label={
            <label className="form-label" htmlFor="password-id">
              Password
            </label>
          }
        />

        <div className="mb-1 text-center d-grid">
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : isStaffLogin ? 'Staff Sign In' : 'Admin Sign In'}
          </Button>
        </div>
      </form>
    </>
  )
}

export default LoginForm
