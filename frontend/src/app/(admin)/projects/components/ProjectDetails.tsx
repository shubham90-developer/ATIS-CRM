'use client'

import React from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useGetProjectQuery } from '@/store/projectApi'
import dayjs from 'dayjs'
import { ProgressBar } from 'react-bootstrap'

const ProjectDetails = () => {
  const params = useParams<{ id: string }>()

  const { data: projects = [], isLoading, isError } = useGetProjectQuery()

  console.log(projects)

  // Find current project by ID
  const project = projects.find((project) => project._id === params.id)

  if (isLoading) return <p>Loading...</p>

  if (isError) return <p>Error Loading Project...</p>

  // Fix TS error
  if (!project) return <p>Project not found</p>

  return (
    <div className="container-fluid py-4">
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        {/* Header */}
        <div className="card-body border-bottom">
          <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
            <div>
              <h3 className="fw-bold mb-2">{project.name}</h3>

              <div className="d-flex flex-wrap align-items-center gap-2">
                {/* Project Type */}
                <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2 fw-medium text-capitalize">
                  <i className="bi bi-grid me-1"></i>
                  {project.projectType}
                </span>

                {/* Priority */}
                <span
                  className={`badge rounded-pill px-3 py-2 fw-medium text-capitalize bg-${
                    project.priority === 'high'
                      ? 'danger'
                      : project.priority === 'medium'
                        ? 'warning'
                        : project.priority === 'low'
                          ? 'success'
                          : 'secondary'
                  }`}>
                  <i className="bi bi-flag me-1"></i>
                  {project.priority}
                </span>

                {/* Status */}
                <span
                  className={`badge rounded-pill px-3 py-2 fw-medium text-capitalize bg-${
                    project.status === 'new'
                      ? 'info'
                      : project.status === 'in_progress'
                        ? 'warning'
                        : project.status === 'on_hold'
                          ? 'danger'
                          : project.status === 'completed'
                            ? 'success'
                            : 'danger'
                  }`}>
                  <i className="bi bi-activity me-1"></i>

                  {project.status.replace('_', ' ')}
                </span>
              </div>
            </div>

            <div className="text-md-end">
              <p className="mb-1 text-muted small">Project Manager</p>
              <h6 className="fw-semibold mb-0">{project.projectManager}</h6>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="card-body p-4">
          <div className="row g-4">
            {/* Left Side */}
            <div className="col-lg-8">
              {/* Description */}
              <div className="mb-4">
                <h5 className="fw-bold mb-3">Project Description</h5>

                <div className="bg-light rounded-4 p-3">
                  <div dangerouslySetInnerHTML={{ __html: project.description }} />
                </div>
              </div>

              {/* Info Cards */}
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="border rounded-4 p-3">
                    <p className="text-muted mb-1">Start Date</p>
                    <h6 className="fw-semibold mb-0">
                      {new Date(project.startDate).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </h6>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="border rounded-4 p-3">
                    <p className="text-muted mb-1">End Date</p>
                    <h6 className="fw-semibold mb-0">
                      {new Date(project.endDate).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </h6>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="border rounded-4 p-3">
                    <p className="text-muted mb-1">Duration</p>
                    <h6 className="fw-semibold mb-0">{project.duration}</h6>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="border rounded-4 p-3">
                    <p className="text-muted mb-1">Project Type</p>
                    <h6 className="fw-semibold mb-0">{project.projectType}</h6>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="border rounded-4 p-3">
                    <p className="text-muted mb-1">Quotation Number</p>
                    <h6 className="fw-semibold mb-0">{project.quotationNumber}</h6>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="border rounded-4 p-3">
                    <p className="text-muted mb-1">LPO Number</p>
                    <h6 className="fw-semibold mb-0">{project.lpoNumber}</h6>
                  </div>
                </div>

                {/* PROGRESS */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="fw-medium">Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <ProgressBar now={Number(project.progress) || 0} />
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="col-lg-4">
              {/* Owner */}
              <div className="border rounded-4 p-4 mb-4">
                <h5 className="fw-bold mb-4">Owner Details</h5>

                <div className="d-flex align-items-center gap-3 mb-4">
                  <div
                    className="rounded-circle bg-light d-flex align-items-center justify-content-center fw-bold text-uppercase"
                    style={{
                      width: '55px',
                      height: '55px',
                      fontSize: '20px',
                    }}>
                    {project.ownerName?.charAt(0)}
                  </div>

                  <div>
                    <h6 className="mb-1 fw-semibold">{project.ownerName}</h6>

                    <p className="text-muted mb-0 small">Project Owner</p>
                  </div>
                </div>

                {/* Email */}
                <div className="mb-4">
                  <p className="text-muted mb-2 small">📧 Email</p>

                  <Link href={`mailto:${project.ownerEmail}`} className="fw-medium text-decoration-none">
                    {project.ownerEmail}
                  </Link>
                </div>

                {/* Mobile */}
                <div className="mb-4">
                  <p className="text-muted mb-2 small">📞 Mobile</p>

                  <Link href={`tel:${project.ownerMobile}`} className="fw-medium text-decoration-none">
                    {project.ownerMobile}
                  </Link>
                </div>

                {/* address */}
                <div>
                  <p className="text-muted mb-2 small">🏠 Address</p>

                  <p className="fw-medium text-decoration-none">{project.ownerAddress}</p>
                </div>
              </div>

              {/* Assigned Members */}
              <div className="border rounded-4 p-4">
                <h5 className="fw-bold mb-4">Assigned Members</h5>

                <div className="d-flex flex-column gap-3">
                  {project?.assignedMembers?.map((member, index) => (
                    <div className="d-flex align-items-center gap-3" key={index}>
                      <div
                        className="rounded-circle bg-light d-flex align-items-center justify-content-center fw-bold text-uppercase"
                        style={{
                          width: '45px',
                          height: '45px',
                          minWidth: '45px',
                        }}>
                        {member.charAt(0)}
                      </div>

                      <div>
                        <h6 className="mb-1 fw-medium">{member}</h6>

                        <p className="text-muted small mb-0">Team Member</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-top mt-5 pt-4 d-flex flex-wrap justify-content-between gap-3">
            <div>
              <p className="text-muted mb-1">Reference URL</p>

              <Link href="/" className="text-primary text-decoration-none">
                {project.refUrl}
              </Link>
            </div>

            <div>
              <p className="text-muted mb-1">Created At</p>

              <h6 className="fw-medium mb-0">{project.createdAt}</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetails
