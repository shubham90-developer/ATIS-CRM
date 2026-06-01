'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic' // ✅ FIX
import IconifyIcon from '@/components/wrappers/IconifyIcon'

// ✅ Import CSS directly here (not _app in Next 13+)
import 'react-quill/dist/quill.snow.css'
import { useGetCredentialsByIdQuery, useUpdateCredentialsMutation } from '@/store/projectCredentials'
import { toast } from 'react-toastify'

// ✅ Fix SSR issue
// ✅ Fix SSR issue
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
})

const ProjectCredentailsEdit = ({ credentitals }: any) => {
  const [show, setShow] = useState(false)
  const [value, setValue] = useState('')
  const [formData, setFormData] = useState({
    projectName: '',
    description: '',
  })

  const { data: credentital, isLoading, isError } = useGetCredentialsByIdQuery(credentitals._id)
  const [updateCredentials, { isLoading: updateLoading }] = useUpdateCredentialsMutation()

  useEffect(() => {
    if (credentitals) {
      setFormData({
        projectName: credentitals.projectName || '',
        description: credentitals.description || '',
      })
    }
  }, [credentitals])

  const handleEditorChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      description: value,
    }))
  }

  // handle change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault() // ✅ prevent reload
    try {
      await updateCredentials({
        id: credentitals._id,
        data: formData as any,
      }).unwrap()
      toast.success('Credentials updated successfully')

      setShow(false)
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong')
    }
  }

  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Error</p>

  return (
    <>
      {/* BUTTON */}
      <button className="btn btn-sm btn-primary d-flex align-items-center" onClick={() => setShow(true)}>
        <IconifyIcon icon="solar:pen-2-broken" className="align-middle fs-18" />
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
          <h5 className="mb-0">Edit Credentials</h5>
          <button className="btn-close" onClick={() => setShow(false)} />
        </div>

        {/* BODY */}
        <div className="p-3 overflow-auto" style={{ height: 'calc(100% - 60px)' }}>
          <form onSubmit={handleSubmit}>
            {/* Project Name */}
            <div className="mb-3">
              <label className="form-label">Project Name</label>
              <input type="text" className="form-control" placeholder="Project name" value={formData.projectName} onChange={handleChange} />
            </div>

            {/* QUILL EDITOR */}
            <div className="mb-3">
              <label className="form-label">Description</label>

              <div style={{ height: '250px' }}>
                <ReactQuill
                  theme="snow"
                  value={formData.description}
                  onChange={handleEditorChange}
                  style={{ height: '200px', marginBottom: '50px' }}
                />
              </div>
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary w-100 mt-3">
              Update
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default ProjectCredentailsEdit
