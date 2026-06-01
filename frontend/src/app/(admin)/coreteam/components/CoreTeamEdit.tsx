// CoreTeamEdit.tsx

'use client'

import React, { useEffect, useState } from 'react'

import CustomFlatpickr from '@/components/CustomFlatpickr'

import { useGetTeamByIdQuery, useUpdateTeamMutation } from '@/store/coreTeamApi'

import { useParams, useRouter } from 'next/navigation'

import { toast } from 'react-toastify'

export type FormDataType = {
  name: string
  designation: string
  email: string
  mobile: string
  joiningDate: string
  status: string
}

const CoreTeamEdit = () => {
  const router = useRouter()
  const params = useParams()

  const teamId = typeof params.id === 'string' ? params.id : ''

  const [formData, setFormData] = useState<FormDataType>({
    name: '',
    designation: '',
    email: '',
    mobile: '',
    joiningDate: '',
    status: 'active',
  })

  const { data: teamData, isLoading, isError } = useGetTeamByIdQuery(teamId)

  const [updateTeam, { isLoading: updateLoading }] = useUpdateTeamMutation()

  // SET DATA
  useEffect(() => {
    if (teamData) {
      setFormData({
        name: teamData.name || '',
        designation: teamData.designation || '',
        email: teamData.email || '',
        mobile: teamData.mobile || '',
        joiningDate: teamData.joiningDate || '',
        status: teamData.status || 'active',
      })
    }
  }, [teamData])

  // HANDLE CHANGE
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    setFormData((prev: FormDataType) => ({
      ...prev,
      [name]: value,
    }))
  }

  // SUBMIT
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      await updateTeam({
        id: teamId,
        data: formData as any,
      }).unwrap()

      toast.success('Team updated successfully')

      router.push('/coreteam')
    } catch (error: any) {
      console.log(error)

      toast.error(error?.data?.message || error?.message || 'Something went wrong')
    }
  }

  if (isLoading) {
    return <p>Loading...</p>
  }

  if (isError) {
    return <p>Something went wrong</p>
  }

  return (
    <div className="p-3">
      <form onSubmit={handleSubmit}>
        {/* NAME */}
        <div className="mb-3">
          <label className="form-label">Employee Name</label>

          <input type="text" name="name" className="form-control" placeholder="Enter name" value={formData.name} onChange={handleChange} required />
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
            options={{
              enableTime: false,
            }}
            value={formData.joiningDate}
            onChange={(_, dateStr) =>
              setFormData((prev: FormDataType) => ({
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
        <button type="submit" className="btn btn-primary w-100" disabled={updateLoading}>
          {updateLoading ? 'Updating...' : 'Update Team'}
        </button>
      </form>
    </div>
  )
}

export default CoreTeamEdit
