'use client'

import React, { useEffect, useState } from 'react'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import ChoicesFormInput from '@/components/form/ChoicesFormInput'
import CustomFlatpickr from '@/components/CustomFlatpickr'
import { useGetTeamsQuery } from '@/store/coreTeamApi'
import { useGetProjectByIdQuery, useUpdateProjectMutation } from '@/store/projectApi'
import { toast } from 'react-toastify'
import dynamic from 'next/dynamic'
// @ts-ignore
import 'react-quill/dist/quill.snow.css'

// ✅ Fix SSR issue

const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
})

const EditProjectDrawer = ({ project }: any) => {
  const [show, setShow] = useState(false)

  // form state
  const [formData, setFormData] = useState({
    name: '',
    progress: '',
    description: '',
    duration: '',
    endDate: '',
    file: null as FileList | null,
    lpoNumber: '',
    ownerEmail: '',
    ownerMobile: '',
    ownerName: '',
    ownerAddress: '',
    priority: 'medium',
    projectManager: '',
    projectType: '',
    quotationNumber: '',
    refUrl: '',
    startDate: '',
    status: 'new',
    assignedMembers: [] as string[],
  })

  const { data: teamData = [], isLoading, isError } = useGetTeamsQuery()

  const { data: projectData } = useGetProjectByIdQuery(project?._id)

  const [updateProject, { isLoading: updateLoading }] = useUpdateProjectMutation()

  // set data
  useEffect(() => {
    if (projectData) {
      setFormData({
        name: projectData.name || '',
        progress: String(projectData.progress || ''),
        description: projectData.description || '',
        duration: String(projectData.duration || ''),
        endDate: projectData.endDate ? String(projectData.endDate) : '',
        file: null,
        lpoNumber: projectData.lpoNumber || '',
        ownerEmail: projectData.ownerEmail || '',
        ownerMobile: projectData.ownerMobile || '',
        ownerName: projectData.ownerName || '',
        ownerAddress: projectData.ownerAddress || '',
        priority: projectData.priority || 'medium',
        projectManager: projectData.projectManager || '',
        projectType: projectData.projectType || '',
        quotationNumber: projectData.quotationNumber || '',
        refUrl: projectData.refUrl || '',
        startDate: projectData.startDate ? String(projectData.startDate) : '',
        status: projectData.status || 'new',
        assignedMembers: projectData.assignedMembers || [],
      })
    }
  }, [projectData])

  // auto calculate duration
  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate)
      const end = new Date(formData.endDate)

      const diffTime = end.getTime() - start.getTime()

      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      setFormData((prev) => ({
        ...prev,
        duration: diffDays > 0 ? diffDays.toString() : '0',
      }))
    }
  }, [formData.startDate, formData.endDate])

  // normal input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // choices input change
  const handleAssignedMembersChange = (value: string | string[]) => {
    setFormData((prev) => ({
      ...prev,
      assignedMembers: Array.isArray(value) ? value : [value],
    }))
  }

  // file change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files

    setFormData((prev) => ({
      ...prev,
      file: files ? files : null,
    }))
  }

  // submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      const submitData = new FormData()

      submitData.append('name', formData.name)
      submitData.append('progress', formData.progress)
      submitData.append('description', formData.description)
      submitData.append('duration', formData.duration)
      submitData.append('endDate', formData.endDate)
      submitData.append('lpoNumber', formData.lpoNumber)
      submitData.append('ownerEmail', formData.ownerEmail)
      submitData.append('ownerMobile', formData.ownerMobile)
      submitData.append('ownerName', formData.ownerName)
      submitData.append('ownerAddress', formData.ownerAddress)
      submitData.append('priority', formData.priority)
      submitData.append('projectManager', formData.projectManager)
      submitData.append('projectType', formData.projectType)
      submitData.append('quotationNumber', formData.quotationNumber)
      submitData.append('refUrl', formData.refUrl)
      submitData.append('startDate', formData.startDate)
      submitData.append('status', formData.status)

      // assigned members
      formData.assignedMembers.forEach((member) => {
        submitData.append('assignedMembers', member)
      })

      // file
      if (formData.file) {
        Array.from(formData.file).forEach((file) => {
          submitData.append('file', file)
        })
      }

      // debug
      for (const pair of submitData.entries()) {
        console.log(pair[0], pair[1])
      }

      await updateProject({
        id: project._id,
        data: submitData,
      }).unwrap()

      toast.success('Project updated successfully')

      setShow(false)
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong')
    }
  }

  if (isLoading) return <div>Loading...</div>

  if (isError) return <div>Error loading teams...</div>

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
        className={`position-fixed top-0 end-0 h-100 bg-white shadow ${show ? 'translate-show' : 'translate-hide'}`}
        style={{
          width: '1200px',
          zIndex: 1050,
          transition: 'transform 0.3s ease',
          transform: show ? 'translateX(0)' : 'translateX(100%)',
        }}>
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h5 className="mb-0">Edit Project</h5>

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
                className="form-control"
                placeholder="Enter project name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            {/* Description */}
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

            <div className="row g-3">
              {/* Quotation */}
              <div className="col-md-6">
                <label className="form-label">Quotation Number</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Ex #000"
                  name="quotationNumber"
                  value={formData.quotationNumber}
                  onChange={handleChange}
                />
              </div>

              {/* LPO */}
              <div className="col-md-6">
                <label className="form-label">LPO Number</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Ex #000"
                  name="lpoNumber"
                  value={formData.lpoNumber}
                  onChange={handleChange}
                />
              </div>

              {/* Status */}
              <div className="col-md-6">
                <label className="form-label">Status</label>

                <select className="form-select" name="status" value={formData.status} onChange={handleChange}>
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="on_hold">On Hold</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {/* Priority */}
              <div className="col-md-6">
                <label className="form-label">Priority</label>

                <select className="form-select" name="priority" value={formData.priority} onChange={handleChange}>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>

              {/* Project Type */}
              <div className="col-md-6">
                <label className="form-label">Project Type</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter project type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                />
              </div>

              {/* Assign */}
              <div className="col-md-6">
                <label className="form-label">Assign Member</label>

                <ChoicesFormInput
                  name="assignedMembers"
                  className="form-control"
                  id="choices-multiple-remove-button"
                  options={{
                    removeItemButton: true,
                  }}
                  value={formData.assignedMembers}
                  onChange={(e) => handleAssignedMembersChange(e.target.value)}
                  multiple>
                  {teamData.map((team) => (
                    <option key={team._id} value={team.name}>
                      {team.name}
                    </option>
                  ))}
                </ChoicesFormInput>
              </div>

              {/* Owner */}
              <div className="col-md-6">
                <label className="form-label">Owner Name</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Owner Name"
                  name="ownerName"
                  value={formData.ownerName}
                  onChange={handleChange}
                />
              </div>

              {/* Mobile */}
              <div className="col-md-6">
                <label className="form-label">Mobile No.</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="+91 xxxx"
                  name="ownerMobile"
                  value={formData.ownerMobile}
                  onChange={handleChange}
                />
              </div>

              {/* Email */}
              <div className="col-md-6">
                <label className="form-label">Email Address</label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter Email"
                  name="ownerEmail"
                  value={formData.ownerEmail}
                  onChange={handleChange}
                />
              </div>

              {/* address */}
              <div className="col-md-6">
                <label className="form-label">Owner Address</label>

                <textarea
                  className="form-control"
                  placeholder="Enter Address"
                  name="ownerAddress"
                  value={formData.ownerAddress}
                  onChange={handleChange}
                />
              </div>

              {/* Manager */}
              <div className="col-md-6">
                <label className="form-label">Project Manager</label>

                <select className="form-select" name="projectManager" value={formData.projectManager} onChange={handleChange}>
                  <option value="">Select Manager</option>

                  {teamData.map((team) => (
                    <option key={team._id} value={team.name}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Start Date */}
              <div className="col-md-6">
                <label className="form-label">Start Date</label>

                <CustomFlatpickr
                  className="form-control"
                  placeholder="Select Date"
                  value={formData.startDate}
                  onChange={(selectedDates, dateStr) =>
                    setFormData((prev) => ({
                      ...prev,
                      startDate: dateStr,
                    }))
                  }
                  options={{
                    enableTime: false,
                    dateFormat: 'Y-m-d',
                  }}
                />
              </div>

              {/* End Date */}
              <div className="col-md-6">
                <label className="form-label">End Date</label>

                <CustomFlatpickr
                  className="form-control"
                  placeholder="Select Date"
                  value={formData.endDate}
                  onChange={(selectedDates, dateStr) =>
                    setFormData((prev) => ({
                      ...prev,
                      endDate: dateStr,
                    }))
                  }
                  options={{
                    enableTime: false,
                    dateFormat: 'Y-m-d',
                  }}
                />
              </div>

              {/* Duration */}
              <div className="col-md-6">
                <label className="form-label">Duration</label>

                <input type="text" className="form-control" placeholder="Duration" name="duration" value={formData.duration} readOnly />
              </div>

              {/* Upload */}
              <div className="col-6">
                <label className="form-label">Upload File</label>

                <input type="file" className="form-control" name="file" onChange={handleFileChange} accept="image/*" multiple />
              </div>

              {/* Ref URL */}
              <div className="col-6">
                <label className="form-label">Ref URL</label>

                <input
                  type="url"
                  className="form-control"
                  placeholder="Enter Ref URL"
                  name="refUrl"
                  value={formData.refUrl}
                  onChange={handleChange}
                />
              </div>

              {/* progress */}
              <div className="col-6">
                <label className="form-label">Progress</label>

                <input type="text" className="form-control" placeholder="" name="progress" value={formData.progress} onChange={handleChange} />
              </div>
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary w-100 mt-4 mb-4" disabled={updateLoading}>
              {updateLoading ? 'Updating...' : 'Update Project'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default EditProjectDrawer
