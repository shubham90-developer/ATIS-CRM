'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import React, { useState } from 'react'
import { Card, CardFooter, CardTitle, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row } from 'react-bootstrap'
import AddCredentialsDrawer from './AddCredentialsDrawer'
import { useDeletCredentialsMutation, useGetProjectCredentialsQuery } from '@/store/projectCredentials'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'
import ProjectCredentailsEdit from './ProjectCredentailsEdit'

const ProjectCredentails = () => {
  // search state
  const [search, setSearch] = useState('')

  // pagniation
  const [currentPage, setCurrentPage] = useState(1)
  const itemPerPage = 10

  const { data: projectCredentails = [], isLoading, isError } = useGetProjectCredentialsQuery()
  const [deleteData, { isLoading: isDeleting }] = useDeletCredentialsMutation()

  // search function
  const searchCredentials = projectCredentails.filter((credentials) =>
    [credentials.projectName, credentials.description].join('').toLowerCase().includes(search.toLowerCase()),
  )

  // pagniation function
  const startIndex = (currentPage - 1) * itemPerPage
  const endIndex = startIndex + itemPerPage
  const currentItems = searchCredentials.slice(startIndex, endIndex)

  const totalPages = Math.ceil(searchCredentials.length / itemPerPage)

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error</div>

  console.log(projectCredentails)

  // delete item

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
      await deleteData(id).unwrap()
      toast.success('Credentials deleted successfully')
    } catch (error) {
      toast.error('Something went wrong')
      console.log(error)
    }
  }
  return (
    <>
      <Row>
        <Col xl={12}>
          <Card>
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <CardTitle as={'h4'}>All Project Credentials</CardTitle>
              </div>

              <div className="d-flex align-items-center gap-2 flex-wrap">
                {/* Add Button */}
                <AddCredentialsDrawer />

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
                      <th className="text-nowrap">Sr No.</th>
                      <th className="text-nowrap">Project Details</th>
                      <th className="text-nowrap">Action </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItems.length > 0 ? (
                      currentItems.map((credentitals, index) => (
                        <tr key={credentitals._id}>
                          <td className="text-nowrap">
                            <span className="fw-medium">{index + 1}</span>
                          </td>
                          <td className="text-nowrap">
                            <div>
                              <h5>{credentitals.projectName}</h5>
                              <div
                                dangerouslySetInnerHTML={{
                                  __html: credentitals.description,
                                }}
                              />
                            </div>
                          </td>

                          <td>
                            <div className="d-flex gap-2">
                              <ProjectCredentailsEdit credentitals={credentitals} />
                              <button className="btn btn-soft-danger btn-sm" onClick={() => handleDelete(credentitals._id)}>
                                <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="text-center">
                          No projects Credentials found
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

export default ProjectCredentails
