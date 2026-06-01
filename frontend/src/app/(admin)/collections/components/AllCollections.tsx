'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Link from 'next/link'
import React, { useState } from 'react'
import { Card, CardFooter, CardTitle, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row } from 'react-bootstrap'
import AddCollectionDrawer from './AddCollectionDrawer'
import { useDeleteCollectionMutation, useGetCollectionQuery } from '@/store/collectionApi'
import EditCollectionDrawer from './EditCollectionDrawer'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'

const AllCollections = () => {
  // search state
  const [search, setSearch] = useState('')

  // filter
  const [filter, setFilter] = useState('all')

  // pagniation
  const [currentPage, setCurrentPage] = useState(1)
  const itemPerPage = 10

  const { data: collections = [], isLoading, isError } = useGetCollectionQuery()
  const [deleteCollection] = useDeleteCollectionMutation()

  console.log(collections)

  // search functionality
  const searchFunctionality = collections.filter((collection) =>
    [
      collection.totalAmount,
      collection.assignedTo,
      collection.dueDate,
      collection.firstInstallment,
      collection.lpoNumber,
      collection.ownerEmail,
      collection.paymentDate,
      collection.ownerName,
      collection.paymentDate,
      collection.paymentMethod,
      collection.quotationNumber,
    ]
      .join('')
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  // filter
  const filterCollection =
    filter === 'all'
      ? searchFunctionality
      : searchFunctionality.filter((collection) => collection?.status?.toLowerCase()?.trim() === filter.toLowerCase().trim())

  // pagniation function

  const startIndex = (currentPage - 1) * itemPerPage
  const endIndex = startIndex + itemPerPage
  const currentItems = filterCollection.slice(startIndex, endIndex)

  const totalPages = Math.ceil(searchFunctionality.length / itemPerPage)

  // handle delete

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this collection?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    })

    if (!result.isConfirmed) return
    try {
      await deleteCollection(id).unwrap()
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error</div>
  return (
    <>
      <Row>
        <Col xl={12}>
          <Card>
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <CardTitle as={'h4'}>All Collections List</CardTitle>
              </div>
              <div className="d-flex align-items-center gap-2 flex-wrap">
                {/* Add Button */}
                <AddCollectionDrawer />

                {/* Search */}
                <div className="position-relative ms-2 d-none d-md-block">
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="form-control form-control-sm ps-4"
                    placeholder="Search..."
                    autoComplete="off"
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
                  <option value="paid">💰 Paid</option>
                  <option value="unpaid">❌ Unpaid</option>
                  <option value="pending">⏳ Pending</option>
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
                      <th className="text-nowrap">QT No.</th>
                      <th className="text-nowrap">LPO No.</th>
                      <th className="text-nowrap">Project Name</th>
                      <th className="text-nowrap">Status</th>
                      <th className="text-nowrap">Priority</th>
                      <th className="text-nowrap">Due Date</th>
                      <th className="text-nowrap">Total Cost</th>
                      <th className="text-nowrap">Received Amount</th>
                      <th className="text-nowrap">Pending Amount</th>
                      <th className="text-nowrap">Paymeny Method</th>
                      <th className="text-nowrap">Project Owner</th>
                      <th className="text-nowrap">Mobile No.</th>
                      <th className="text-nowrap">Email</th>
                      <th className="text-nowrap">Action </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItems.length > 0 ? (
                      currentItems?.map((item) => (
                        <tr key={item._id}>
                          <td>
                            <div className="form-check">
                              <input type="checkbox" className="form-check-input" id="customCheck2" />
                              <label className="form-check-label" htmlFor="customCheck2">
                                &nbsp;
                              </label>
                            </div>
                          </td>
                          <td className="text-nowrap">
                            <span className="fw-medium">{item.quotationNumber}</span>
                          </td>
                          <td className="text-nowrap">
                            <span className="fw-medium">{item.lpoNumber}</span>
                          </td>
                          <td className="text-nowrap">
                            <Link href="" className="fw-medium">
                              {item.projectName}
                            </Link>
                          </td>

                          <td className="text-nowrap">
                            <span
                              className={`fw-medium badge bg-${
                                item.status === 'paid'
                                  ? 'success'
                                  : item.status === 'unpaid'
                                    ? 'danger'
                                    : item.status === 'pending'
                                      ? 'warning'
                                      : 'secondary'
                              }`}>
                              {item.status === 'paid' && '✅ Paid'}
                              {item.status === 'unpaid' && '❌ Unpaid'}
                              {item.status === 'pending' && '⏳ Pending'}
                            </span>
                          </td>
                          <td className="text-nowrap">
                            <span
                              className={`fw-medium badge bg-${
                                item.priority === 'low'
                                  ? 'success'
                                  : item.priority === 'critical'
                                    ? 'danger'
                                    : item.priority === 'medium'
                                      ? 'warning'
                                      : item.priority === 'high'
                                        ? 'primary'
                                        : 'secondary'
                              }`}>
                              {item.priority === 'low' && '🟢 Low'}
                              {item.priority === 'critical' && '🔴 Critical'}
                              {item.priority === 'medium' && '🟡 Medium'}
                              {item.priority === 'high' && '🟠 High'}
                            </span>
                          </td>

                          <td className="text-nowrap">
                            <span className="fw-medium">
                              {' '}
                              {new Date(item.dueDate).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                          </td>
                          <td className="text-nowrap">
                            <span className="fw-medium">
                              {Number(item.totalAmount || 0) +
                                (Number(item.additionalCharges || 0) + Number(item.tax || 0) + Number(item.gst || 0) - Number(item.discount || 0)) -
                                (Number(item.advanceAmount || 0) +
                                  Number(item.firstInstallment || 0) +
                                  Number(item.secondInstallment || 0) +
                                  Number(item.thirdInstallment || 0))}{' '}
                            </span>
                          </td>
                          <td className="text-nowrap">
                            <span className="fw-medium badge bg-success">
                              {Number(item.advanceAmount || 0) +
                                Number(item.firstInstallment || 0) +
                                Number(item.secondInstallment || 0) +
                                Number(item.thirdInstallment || 0) +
                                Number(item.additionalCharges || 0) +
                                Number(item.tax || 0) +
                                Number(item.gst || 0) -
                                Number(item.discount || 0)}
                            </span>
                          </td>

                          <td className="text-nowrap">
                            <span className="fw-medium badge bg-danger">
                              {' '}
                              {Number(item.totalAmount || 0) +
                                (Number(item.additionalCharges || 0) + Number(item.tax || 0) + Number(item.gst || 0) - Number(item.discount || 0)) -
                                (Number(item.advanceAmount || 0) +
                                  Number(item.firstInstallment || 0) +
                                  Number(item.secondInstallment || 0) +
                                  Number(item.thirdInstallment || 0)) -
                                (Number(item.advanceAmount || 0) +
                                  Number(item.firstInstallment || 0) +
                                  Number(item.secondInstallment || 0) +
                                  Number(item.thirdInstallment || 0) +
                                  Number(item.additionalCharges || 0) +
                                  Number(item.tax || 0) +
                                  Number(item.gst || 0) -
                                  Number(item.discount || 0))}
                            </span>
                          </td>
                          <td className="text-nowrap">{item.paymentMethod}</td>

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
                                {item.ownerName?.charAt(0)}
                              </div>

                              {/* Name */}
                              <div className="text-nowrap">
                                <Link href="" className="text-dark fw-medium fs-15 text-decoration-none">
                                  {item.ownerName}
                                </Link>
                              </div>
                            </div>
                          </td>

                          <td className="text-nowrap">
                            <Link href="" className="fw-medium">
                              <span className="fw-medium">{item.ownerMobile}</span>
                            </Link>
                          </td>
                          <td className="text-nowrap">
                            <Link href="" className="fw-medium">
                              <span className="fw-medium">{item.ownerEmail}</span>
                            </Link>
                          </td>

                          <td>
                            <div className="d-flex gap-2">
                              <Link href={`/collections/collections-details/${item._id}`} className="btn btn-light btn-sm">
                                <IconifyIcon icon="solar:eye-broken" className="align-middle fs-18" />
                              </Link>

                              <EditCollectionDrawer item={item} />
                              <button onClick={() => handleDelete(item._id)} className="btn btn-soft-danger btn-sm">
                                <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={15} className="text-center">
                          No Collection found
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
                  <li className="page-item">
                    <button className="page-link" onClick={() => setCurrentPage((prev) => prev - 1)}>
                      Previous
                    </button>
                  </li>
                  {/* PAGE */}
                  {Array.from({ length: totalPages }, (_, index) => {
                    const pageNumber = index + 1

                    return (
                      <li key={pageNumber} className={`page-item ${currentPage === pageNumber ? 'active' : ''}`}>
                        <button type="button" className="page-link" onClick={() => setCurrentPage(pageNumber)}>
                          {pageNumber}
                        </button>
                      </li>
                    )
                  })}

                  <li className="page-item">
                    <button className="page-link" onClick={() => setCurrentPage((prev) => prev + 1)}>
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

export default AllCollections
