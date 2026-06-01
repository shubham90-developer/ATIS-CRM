'use client'

import React, { useState } from 'react'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Link from 'next/link'
import { Card, CardFooter, CardTitle, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row } from 'react-bootstrap'
import { useDeleteProjectMutation, useGetProjectQuery } from '@/store/projectApi'
import Swal from 'sweetalert2'
import AddTaskDrawer from './AddTaskDrawer'
import { useDeleteWorkMutation, useGetWorkQuery } from '@/store/myWrokApi'
import { toast } from 'react-toastify'
import EditTaskDrawer from './EditTaskDrawer'

const MyWorkList = () => {
  // search state
  const [search, setSearch] = useState('')

  // filter state
  const [filter, setFilter] = useState('all')

  // pagnination
  const [currentPage, setCurrentPage] = useState(1)

  // items per page
  const itemsPerPage = 10

  const { data: tasks = [], isLoading, isError } = useGetWorkQuery()
  const [deleteTask, { isLoading: isDeleting }] = useDeleteWorkMutation()

  // search projects
  const searchTasks = tasks.filter((task) => [task.projectName, task.assignee, task.title].join(' ').toLowerCase().includes(search.toLowerCase()))

  // pagnination
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedTasks = searchTasks.slice(startIndex, endIndex)

  // total pages
  const totalPages = Math.ceil(searchTasks.length / itemsPerPage)

  // delete

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this task?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    })

    if (!result.isConfirmed) return
    try {
      await deleteTask(id).unwrap()
      toast.success('Task deleted successfully')
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong')
    }
  }

  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Error Loading task...</p>

  return (
    <>
      <Row>
        <Col xl={12}>
          <Card>
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <CardTitle as={'h4'}>All Task List</CardTitle>
              </div>

              <div className="d-flex align-items-center gap-2 flex-wrap">
                {/* Add Button */}
                <AddTaskDrawer />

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
              </div>
            </div>
            <div>
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered table-bordered">
                  <thead className="bg-light-subtle">
                    <tr>
                      <th className="text-nowrap">Sr.No.</th>
                      <th className="text-nowrap">Project Name</th>
                      <th className="text-nowrap">Assignee</th>
                      <th className="text-nowrap">Task Name</th>
                      <th className="text-nowrap">Status</th>
                      <th className="text-nowrap">Priority</th>
                      <th className="text-nowrap">Start Date</th>
                      <th className="text-nowrap">Due Date</th>
                      <th className="text-nowrap">Duration</th>
                      <th className="text-nowrap">Action </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedTasks?.length > 0 ? (
                      paginatedTasks?.map((task, index) => (
                        <tr key={task._id}>
                          <td className="text-nowrap">
                            <span className="fw-medium">{index + 1}</span>
                          </td>
                          <td className="text-nowrap">
                            <span className="fw-medium">{task.projectName}</span>
                          </td>
                          <td className="text-nowrap">
                            <Link href={`/mywork/${task._id}`} className="fw-bold text-primary">
                              {task.assignee}
                            </Link>
                          </td>
                          <td className="text-nowrap">
                            <Link href="" className="fw-medium">
                              {task.title}
                            </Link>
                          </td>
                          <td className="text-nowrap">
                            <span
                              className={`badge bg-${
                                task.status === 'new'
                                  ? 'info'
                                  : task.status === 'scheduled'
                                    ? 'primary'
                                    : task.status === 'progress'
                                      ? 'warning'
                                      : task.status === 'completed'
                                        ? 'success'
                                        : 'danger'
                              }`}>
                              {task.status}
                            </span>
                          </td>

                          <td className="text-nowrap">
                            <span
                              className={`badge bg-${
                                task.priority === 'critical'
                                  ? 'danger'
                                  : task.priority === 'medium'
                                    ? 'warning'
                                    : task.priority === 'low'
                                      ? 'success'
                                      : 'secondary'
                              }`}>
                              {task.priority}
                            </span>
                          </td>

                          <td className="text-nowrap">
                            <span className="fw-medium">
                              {new Date(task.scheduledFor).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                          </td>
                          <td className="text-nowrap">
                            <span className="fw-medium">
                              {new Date(task.dueDate).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                          </td>

                          <td className="text-nowrap">
                            <span className="fw-medium badge bg-success">{task.estimatedTime}</span>
                          </td>

                          <td>
                            <div className="d-flex gap-2">
                              <Link href={`/mywork/${task._id}`} className="btn btn-soft-primary btn-sm">
                                <IconifyIcon icon="solar:eye-broken" className="align-middle fs-18" />
                              </Link>
                              <EditTaskDrawer task={task} />
                              <Link href="" className="btn btn-soft-danger btn-sm" onClick={() => handleDelete(task._id)}>
                                <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={16} className="text-center">
                          No task found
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

export default MyWorkList
