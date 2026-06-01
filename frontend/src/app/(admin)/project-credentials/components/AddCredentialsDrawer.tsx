'use client'

import React, { useState } from 'react'
import dynamic from 'next/dynamic' // ✅ FIX
import IconifyIcon from '@/components/wrappers/IconifyIcon'

// ✅ Import CSS directly here (not _app in Next 13+)
// @ts-ignore
import 'react-quill/dist/quill.snow.css'

import { useCreateeCredentialsMutation } from '@/store/projectCredentials'
import { toast } from 'react-toastify'

// ✅ Fix SSR issue
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
})

export interface FormData {
  projectId: string
  projectName: string
  description: string
}

const AddCredentialsDrawer = () => {
  const [show, setShow] = useState(false)
  const [value, setValue] = useState('')

  // form dta
  const [formData, setFormData] = useState<FormData>({
    projectId: '',
    projectName: '',
    description: '',
  })

  // store state

  const [createCredentials, { isLoading }] = useCreateeCredentialsMutation()

  // input handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      await createCredentials(formData as any).unwrap()
      toast.success('Credentials created successfully')

      // reset form
      setFormData({
        projectId: '',
        projectName: '',
        description: '',
      })

      setShow(false)
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong')
    }
  }

  return (
    <>
      {/* BUTTON */}
      <button className="btn btn-sm btn-primary d-flex align-items-center" onClick={() => setShow(true)}>
        <IconifyIcon width={16} height={16} className="me-1" icon="bx:plus" />
        Add Credentials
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
          zIndex: 1050,
          transition: 'transform 0.3s ease',
          transform: show ? 'translateX(0)' : 'translateX(100%)',
        }}>
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h5 className="mb-0">Add Credentials</h5>
          <button className="btn-close" onClick={() => setShow(false)} />
        </div>

        {/* BODY */}
        <div className="p-3 overflow-auto" style={{ height: 'calc(100% - 60px)' }}>
          <form onSubmit={handleSubmit}>
            {/* Project Name */}
            <div className="mb-3">
              <label className="form-label">Project Name</label>
              <input
                type="text"
                name="projectName"
                className="form-control"
                placeholder="Project name"
                value={formData.projectName}
                onChange={handleChange}
              />{' '}
            </div>

            {/* QUILL EDITOR */}
            <div className="mb-3">
              <label className="form-label">Description</label>

              <div style={{ height: '250px' }}>
                <ReactQuill
                  theme="snow"
                  value={formData.description}
                  onChange={(value) =>
                    setFormData({
                      ...formData,
                      description: value,
                    })
                  }
                  style={{ height: '200px' }}
                />
              </div>
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary w-100 mt-2" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default AddCredentialsDrawer
