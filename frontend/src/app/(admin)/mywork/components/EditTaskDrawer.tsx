'use client'

import React, { useEffect, useState } from 'react'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import CustomFlatpickr from '@/components/CustomFlatpickr'
import { useUpdateWorkMutation } from '@/store/myWrokApi'
import { useGetProjectQuery } from '@/store/projectApi'
import { useGetTeamsQuery } from '@/store/coreTeamApi'
import dynamic from 'next/dynamic'
import { toast } from 'react-toastify'

// @ts-ignore
import 'react-quill/dist/quill.snow.css'

const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
})

const initialState = {
  projectId: '',
  projectName: '',
  title: '',
  description: '',
  subtitle: '',
  attachments: null as File | null,
  createdIn: '',
  projectType: '',
  status: 'new',
  priority: 'medium',
  assignee: '',
  scheduledFor: '',
  estimatedTime: '',
  dueDate: '',
}

const EditTaskDrawer = ({ task }: any) => {
  const [show, setShow] = useState(false)

  const [formData, setFormData] = useState(initialState)

  // Projects
  const { data: projects = [], isLoading: projectsLoading } = useGetProjectQuery()

  // Teams
  const { data: teams = [], isLoading: teamsLoading } = useGetTeamsQuery()

  // Update Task
  const [updateTask, { isLoading: updateLoading }] = useUpdateWorkMutation()

  // Set Form Data
  useEffect(() => {
    if (task) {
      setFormData({
        projectId: typeof task?.projectId === 'object' ? task?.projectId?._id : task?.projectId || '',

        projectName: typeof task?.projectId === 'object' ? task?.projectId?.name : task?.projectName || '',

        title: task?.title || '',
        description: task?.description || '',
        subtitle: task?.subtitle || '',
        attachments: null,

        createdIn: task?.createdIn || '',
        projectType: task?.projectType || '',
        status: task?.status || 'new',
        priority: task?.priority || 'medium',
        assignee: task?.assignee || '',
        scheduledFor: task?.scheduledFor || '',
        estimatedTime: task?.estimatedTime || '',
        dueDate: task?.dueDate || '',
      })
    }
  }, [task, show])

  // Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const payload = {
        ...formData,
        updatedAt: new Date().toISOString(),
      }

      await updateTask({
        id: task?._id,
        data: formData as any,
      }).unwrap()

      toast.success('Task updated successfully')

      // close drawer
      setShow(false)
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong')
    }
  }

  // Loading
  if (projectsLoading || teamsLoading) {
    return <div>Loading...</div>
  }

  return (
    <>
      {/* Button */}
      <button className="btn btn-sm btn-soft-primary d-flex align-items-center" onClick={() => setShow(true)}>
        <IconifyIcon icon="solar:pen-2-broken" className="align-middle fs-18" />
      </button>

      {/* Backdrop */}
      {show && (
        <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50" style={{ zIndex: 1040 }} onClick={() => setShow(false)} />
      )}

      {/* Drawer */}
      <div
        className="position-fixed top-0 end-0 h-100 bg-white shadow"
        style={{
          width: '100%',
          maxWidth: '1200px',
          zIndex: 1050,
          transition: 'transform 0.3s ease',
          transform: show ? 'translateX(0)' : 'translateX(100%)',
        }}>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h5 className="mb-0">Edit Task</h5>

          <button className="btn-close" onClick={() => setShow(false)} />
        </div>

        {/* Body */}
        <div
          className="p-3 overflow-auto"
          style={{
            height: 'calc(100% - 70px)',
          }}>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              {/* Project */}
              <div className="col-md-12">
                <label className="form-label">Select Project</label>

                <select
                  className="form-select"
                  value={formData.projectId}
                  onChange={(e) => {
                    const selectedProject = projects.find((p: any) => p._id === e.target.value)

                    setFormData({
                      ...formData,
                      projectId: e.target.value,
                      projectName: selectedProject?.name || '',
                      projectType: selectedProject?.projectType || '',
                    })
                  }}>
                  <option value="">Select Project</option>

                  {projects.map((project: any) => (
                    <option key={project._id} value={project._id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Task Name */}
              <div className="col-md-12">
                <label className="form-label">Task Name</label>

                <input
                  type="text"
                  className="form-control"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value,
                    })
                  }
                />
              </div>

              {/* Description */}
              <div className="col-md-12">
                <label className="form-label">Task Description</label>

                <div className="quill-wrapper">
                  <ReactQuill
                    theme="snow"
                    value={formData.description}
                    onChange={(value) =>
                      setFormData({
                        ...formData,
                        description: value,
                      })
                    }
                  />
                </div>
              </div>

              {/* Subtitle */}
              <div className="col-md-12">
                <label className="form-label">Subtitle</label>

                <textarea
                  className="form-control"
                  rows={3}
                  value={formData.subtitle}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      subtitle: e.target.value,
                    })
                  }
                />
              </div>

              {/* Attachment */}
              <div className="col-md-3">
                <label className="form-label">Attachment</label>

                <input
                  type="file"
                  className="form-control"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      attachments: e.target.files?.[0] || null,
                    })
                  }
                />
              </div>

              {/* Created In */}
              <div className="col-md-3">
                <label className="form-label">Created In</label>

                <select
                  className="form-select"
                  value={formData.createdIn}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      createdIn: e.target.value,
                    })
                  }>
                  <option value="">Select Created By</option>

                  <option value="team_lead">Team Lead</option>

                  <option value="project_manager">Project Manager</option>

                  <option value="bdm">BDM</option>

                  <option value="ceo">CEO</option>
                </select>
              </div>

              {/* Project Type */}
              <div className="col-md-3">
                <label className="form-label">Project Type</label>

                <input type="text" className="form-control" value={formData.projectType} readOnly />
              </div>

              {/* Status */}
              <div className="col-md-3">
                <label className="form-label">Status</label>

                <select
                  className="form-select"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value,
                    })
                  }>
                  <option value="new">📩 New</option>

                  <option value="scheduled">🛠️ Scheduled</option>

                  <option value="progress">⏸️ Progress</option>

                  <option value="completed">✅ Completed</option>
                </select>
              </div>

              {/* Priority */}
              <div className="col-md-3">
                <label className="form-label">Priority</label>

                <select
                  className="form-select"
                  value={formData.priority}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      priority: e.target.value,
                    })
                  }>
                  <option value="critical">🔴 Critical</option>

                  <option value="high">🟠 High</option>

                  <option value="medium">🟡 Medium</option>

                  <option value="low">🟢 Low</option>
                </select>
              </div>

              {/* Assignee */}
              <div className="col-md-3">
                <label className="form-label">Assignee</label>

                <select
                  className="form-select"
                  value={formData.assignee}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      assignee: e.target.value,
                    })
                  }>
                  <option value="">Select Team</option>

                  {teams.map((team: any) => (
                    <option key={team._id} value={team.name}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Schedule */}
              <div className="col-md-3">
                <label className="form-label">Schedule Task</label>

                <CustomFlatpickr
                  className="form-control"
                  placeholder="Select Date"
                  options={{
                    enableTime: false,
                  }}
                  value={formData.scheduledFor}
                  onChange={(_, dateStr) =>
                    setFormData({
                      ...formData,
                      scheduledFor: dateStr,
                    })
                  }
                />
              </div>

              {/* Estimated Time */}
              <div className="col-md-3">
                <label className="form-label">Estimated Time</label>

                <input
                  type="text"
                  className="form-control"
                  value={formData.estimatedTime}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      estimatedTime: e.target.value,
                    })
                  }
                />
              </div>

              {/* Due Date */}
              <div className="col-md-3">
                <label className="form-label">Due Date</label>

                <CustomFlatpickr
                  className="form-control"
                  placeholder="Select Date"
                  options={{
                    enableTime: false,
                  }}
                  value={formData.dueDate}
                  onChange={(_, dateStr) =>
                    setFormData({
                      ...formData,
                      dueDate: dateStr,
                    })
                  }
                />
              </div>
            </div>

            {/* Submit */}
            <button type="submit" disabled={updateLoading} className="btn btn-primary w-100 mt-4 mb-4">
              {updateLoading ? 'Updating...' : 'Update Task'}
            </button>
          </form>
        </div>
      </div>

      {/* Quill CSS */}
      <style jsx global>{`
        .quill-wrapper .ql-container {
          height: 220px !important;
        }

        .quill-wrapper .ql-editor {
          min-height: 180px;
        }
      `}</style>
    </>
  )
}

export default EditTaskDrawer
