'use client'

import React, { useState } from 'react'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Link from 'next/link'
import { Card, CardFooter, CardTitle, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row } from 'react-bootstrap'
import AddProjectDrawer from './AddProjectDrawer'
import { useDeleteProjectMutation, useGetProjectQuery } from '@/store/projectApi'
import Swal from 'sweetalert2'
import EditProjectDrawer from './EditProjectDrawer'

const AllProjects = () => {
  // search state
  const [search, setSearch] = useState('')

  // filter state
  const [filter, setFilter] = useState('all')

  // pagnination
  const [currentPage, setCurrentPage] = useState(1)

  // items per page
  const itemsPerPage = 10

  const { data: projects = [], isLoading, isError } = useGetProjectQuery()
  const [deleteProject, { isLoading: isDeleting }] = useDeleteProjectMutation()

  // search projects
  const searchProjects = projects.filter((project) =>
    [
      project.name,
      project.description,
      project.ownerName,
      project.projectManager,
      project.projectType,
      project.status,
      project.priority,
      project.lpoNumber,
      project.quotationNumber,
    ]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  // filter projects

  const filteredProjects =
    filter === 'all' ? searchProjects : searchProjects.filter((project) => project.status.toLowerCase() === filter.toLowerCase())

  // pagnination

  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedProjects = filteredProjects.slice(startIndex, endIndex)

  // total pages
  const totalPages = Math.ceil(searchProjects.length / itemsPerPage)

  // delete

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this team?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    })

    if (!result.isConfirmed) return
    try {
      await deleteProject(id).unwrap()
    } catch (error) {
      console.log(error)
    }
  }

  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Error Loading Projects...</p>

  return (
    <>
      <Row>
        <Col xl={12}>
          <Card>
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <CardTitle as={'h4'}>All Project List</CardTitle>
              </div>

              <div className="d-flex align-items-center gap-2 flex-wrap">
                {/* Add Button */}
                <AddProjectDrawer />

                {/* Search */}
                <div className="position-relative ms-2 d-none d-md-block">
                  <input
                    type="search"
                    className="form-control form-control-sm ps-4"
                    placeholder="Search..."
                    autoComplete="off"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <IconifyIcon icon="solar:magnifer-linear" className="position-absolute top-50 start-0 translate-middle-y ms-2 text-muted" />
                </div>

                {/* Filter */}
                <select
                  className="form-select form-select-sm w-auto"
                  value={filter}
                  onChange={(e) => {
                    setFilter(e.target.value)
                    setCurrentPage(1)
                  }}>
                  <option value="all">📊 All</option>

                  <option value="new">🆕 New</option>

                  <option value="in_progress">🚀 In Progress</option>

                  <option value="completed">✅ Completed</option>

                  <option value="on_hold">⏸️ On Hold</option>
                  <option value="cancelled">❌ Cancelled</option>
                </select>
              </div>
            </div>
            <div>
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered table-bordered">
                  <thead className="bg-light-subtle">
                    <tr>
                      <th style={{ width: 20 }}>
                        <div className="form-check">
                          <input type="checkbox" className="form-check-input" id="customCheck1" />
                          <label className="form-check-label" htmlFor="customCheck1" />
                        </div>
                      </th>
                      <th className="text-nowrap">QT.No.</th>
                      <th className="text-nowrap">LPO No.</th>
                      <th className="text-nowrap">Project Name</th>
                      <th className="text-nowrap">Status</th>
                      <th className="text-nowrap">Priority</th>
                      <th className="text-nowrap">Project Type</th>
                      <th className="text-nowrap">Start Date</th>
                      <th className="text-nowrap">Due Date</th>
                      <th className="text-nowrap">Duration</th>
                      <th className="text-nowrap">Assign Member</th>
                      <th className="text-nowrap">Project Owner</th>
                      <th className="text-nowrap">Project Manager</th>
                      <th className="text-nowrap">Creation Date </th>
                      <th className="text-nowrap">Progress </th>
                      <th className="text-nowrap">Action </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedProjects?.length > 0 ? (
                      paginatedProjects?.map((project) => (
                        <tr key={project._id}>
                          <td>
                            <div className="form-check">
                              <input type="checkbox" className="form-check-input" id="customCheck2" />
                              <label className="form-check-label" htmlFor="customCheck2">
                                &nbsp;
                              </label>
                            </div>
                          </td>
                          <td className="text-nowrap">
                            <span className="fw-medium">{project.quotationNumber}</span>
                          </td>
                          <td className="text-nowrap">
                            <span className="fw-medium">{project.lpoNumber}</span>
                          </td>
                          <td className="text-nowrap">
                            <Link href="" className="fw-medium">
                              {project.name}
                            </Link>
                          </td>
                          <td className="text-nowrap">
                            <span
                              className={`badge bg-${
                                project.status === 'new'
                                  ? 'info'
                                  : project.status === 'in_progress'
                                    ? 'primary'
                                    : project.status === 'on_hold'
                                      ? 'warning'
                                      : project.status === 'completed'
                                        ? 'success'
                                        : 'danger'
                              }`}>
                              {project.status}
                            </span>
                          </td>

                          <td className="text-nowrap">
                            <span
                              className={`badge bg-${
                                project.priority === 'high'
                                  ? 'danger'
                                  : project.priority === 'medium'
                                    ? 'warning'
                                    : project.priority === 'low'
                                      ? 'success'
                                      : 'secondary'
                              }`}>
                              {project.priority}
                            </span>
                          </td>

                          <td className="text-nowrap">{project.projectType}</td>
                          <td className="text-nowrap">
                            <span className="fw-medium">
                              {new Date(project.startDate).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                          </td>
                          <td className="text-nowrap">
                            <span className="fw-medium">
                              {new Date(project.endDate).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                          </td>

                          <td className="text-nowrap">
                            <span className="fw-medium badge bg-success">{project.duration}</span>
                          </td>
                          <td className="text-nowrap">
                            {project.assignedMembers?.map((member: string, index: number) => (
                              <div className="d-flex align-items-center gap-1 mb-1" key={index}>
                                {/* Avatar */}
                                <div
                                  className="rounded-circle bg-light d-flex align-items-center justify-content-center text-uppercase fw-bold"
                                  style={{
                                    width: '30px',
                                    height: '30px',
                                    fontSize: '14px',
                                    minWidth: '30px',
                                  }}>
                                  {member?.charAt(0)}
                                </div>

                                {/* Member Info */}
                                <div className="text-nowrap">
                                  <Link href="" className="text-dark fw-medium fs-15 text-decoration-none">
                                    {member}
                                  </Link>
                                </div>
                              </div>
                            ))}
                          </td>

                          <td className="text-nowrap">
                            <div className="d-flex align-items-center gap-2">
                              {/* Avatar */}
                              <div
                                className="rounded-circle bg-light d-flex align-items-center justify-content-center text-uppercase fw-bold"
                                style={{
                                  width: '30px',
                                  height: '30px',
                                  fontSize: '14px',
                                }}>
                                {project.ownerName?.charAt(0)}
                              </div>

                              {/* Name */}
                              <div className="text-nowrap">
                                <Link href="" className="text-dark fw-medium fs-15 text-decoration-none">
                                  {project.ownerName}
                                </Link>
                              </div>
                            </div>
                          </td>
                          <td className="text-nowrap">
                            <div className="d-flex align-items-center gap-2">
                              {/* Avatar */}
                              <div
                                className="rounded-circle bg-light d-flex align-items-center justify-content-center text-uppercase fw-bold"
                                style={{
                                  width: '30px',
                                  height: '30px',
                                  fontSize: '14px',
                                }}>
                                {project.projectManager?.charAt(0)}
                              </div>

                              <div>
                                <Link href="" className="text-dark fw-medium fs-15">
                                  {project.projectManager}
                                </Link>
                              </div>
                            </div>
                          </td>
                          <td className="text-nowrap">
                            <span className="fw-medium">{project.createdAt}</span>
                          </td>
                          <td>
                            <span
                              className={`fw-medium badge ${
                                Number(project?.progress) < 30 ? 'bg-danger' : Number(project?.progress) <= 50 ? 'bg-warning' : 'bg-success'
                              }`}>
                              {Number(project?.progress || 0)}%
                            </span>
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <Link href={`/projects/project-details/${project._id}`} className="btn btn-soft-primary btn-sm">
                                <IconifyIcon icon="solar:eye-broken" className="align-middle fs-18" />
                              </Link>
                              <EditProjectDrawer project={project} />
                              <Link href="" className="btn btn-soft-danger btn-sm" onClick={() => handleDelete(project._id)}>
                                <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={16} className="text-center">
                          No projects found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <CardFooter className="border-top">
              <nav aria-label="Page navigation example">
                <ul className="pagination justify-content-end mb-0">
                  {/* Previous */}
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button className="page-link cursor-pointer" disabled={currentPage === 1} onClick={() => setCurrentPage((prev) => prev - 1)}>
                      Previous
                    </button>
                  </li>

                  {/* Page Numbers */}
                  {Array.from({ length: totalPages }, (_, index) => {
                    const page = index + 1

                    return (
                      <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                        <button className="page-link" onClick={() => setCurrentPage(page)}>
                          {page}
                        </button>
                      </li>
                    )
                  })}

                  {/* Next */}
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button
                      className="page-link cursor-pointer"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((prev) => prev + 1)}>
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default AllProjects
