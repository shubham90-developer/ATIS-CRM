'use client'

import React, { useState } from 'react'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import CustomFlatpickr from '@/components/CustomFlatpickr'
import { useCreateTeamMutation } from '@/store/coreTeamApi'
import { toast } from 'react-toastify'

export interface FormData {
  name: string
  designation: string
  email: string
  mobile: string
  joiningDate: string
  status: string
}

const AddTeamDrawer = () => {
  const [show, setShow] = useState(false)

  // form state
  const [formData, setFormData] = useState<FormData>({
    name: '',
    designation: '',
    email: '',
    mobile: '',
    joiningDate: '',
    status: 'active',
  })

  const [createTeam, { isLoading }] = useCreateTeamMutation()

  // input handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      await createTeam(formData as any).unwrap()

      toast.success('Team created successfully')

      // reset form
      setFormData({
        name: '',
        designation: '',
        email: '',
        mobile: '',
        joiningDate: '',
        status: 'active',
      })

      setShow(false)
    } catch (error: any) {
      console.log(error)
      toast.error(error?.data?.message || error?.message || 'Something went wrong')
    }
  }

  return (
    <>
      {/* BUTTON */}
      <button type="button" className="btn btn-sm btn-primary d-flex align-items-center" onClick={() => setShow(true)}>
        <IconifyIcon width={16} height={16} className="me-1" icon="bx:plus" />
        Add Team
      </button>

      {/* BACKDROP */}
      {show && (
        <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50" style={{ zIndex: 1040 }} onClick={() => setShow(false)} />
      )}

      {/* DRAWER */}
      <div
        className="position-fixed top-0 end-0 h-100 bg-white shadow"
        style={{
          width: '500px',
          maxWidth: '100%',
          zIndex: 1050,
          transition: 'transform 0.3s ease',
          transform: show ? 'translateX(0)' : 'translateX(100%)',
        }}>
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h5 className="mb-0">Add Team</h5>
          <button type="button" className="btn-close" onClick={() => setShow(false)} />
        </div>

        {/* BODY */}
        <div className="p-3 overflow-auto" style={{ height: 'calc(100% - 70px)' }}>
          <form onSubmit={handleSubmit}>
            {/* NAME */}
            <div className="mb-3">
              <label className="form-label">Employee Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* DESIGNATION */}
            <div className="mb-3">
              <label className="form-label">Designation</label>

              <input
                type="text"
                name="designation"
                className="form-control"
                placeholder="Enter designation"
                value={formData.designation}
                onChange={handleChange}
                required
              />
            </div>

            {/* EMAIL */}
            <div className="mb-3">
              <label className="form-label">Email Address</label>

              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* MOBILE */}
            <div className="mb-3">
              <label className="form-label">Mobile</label>

              <input
                type="text"
                name="mobile"
                className="form-control"
                placeholder="Enter mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
            </div>

            {/* JOINING DATE */}
            <div className="mb-3">
              <label className="form-label">Joining Date</label>

              <CustomFlatpickr
                className="form-control"
                placeholder="Select Date"
                options={{ enableTime: false }}
                value={formData.joiningDate}
                onChange={(_, dateStr) =>
                  setFormData((prev) => ({
                    ...prev,
                    joiningDate: dateStr,
                  }))
                }
              />
            </div>

            {/* STATUS */}
            <div className="mb-3">
              <label className="form-label">Status</label>

              <select name="status" className="form-select" value={formData.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            {/* SUBMIT */}
            <button type="submit" className="btn btn-primary w-100 mt-2" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Team'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default AddTeamDrawer
