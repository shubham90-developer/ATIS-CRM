'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { useGetCollectionQuery } from '@/store/collectionApi'
import { useDeleteInvoiceMutation, useGetInvoicesQuery } from '@/store/invoiceApi'
import Link from 'next/link'
import { useState } from 'react'
import { Card, CardBody, CardFooter, CardTitle, Col, Row, Spinner } from 'react-bootstrap'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'pending':
      return 'warning'

    case 'paid':
      return 'success'

    case 'cancel':
      return 'danger'

    default:
      return 'secondary'
  }
}

const InvoiceList = () => {
  // Search
  const [search, setSearch] = useState('')

  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const { data: invoicesData = [], isLoading, isError } = useGetInvoicesQuery()

  const { data: collectionData = [] } = useGetCollectionQuery()

  const [deleteInvoice, { isLoading: deleteLoading }] = useDeleteInvoiceMutation()

  // =========================
  // Merge Invoice + Project
  // =========================
  const invoicesWithProjects = invoicesData.map((invoice: any) => {
    const project = collectionData.find((p: any) => p._id === invoice?.projectId)

    return {
      ...invoice,
      projectData: project || null,
    }
  })

  // =========================
  // Search Filter
  // =========================
  const searchInvoice = invoicesWithProjects.filter((item: any) => {
    const searchText = search.toLowerCase().trim()

    const values = [
      item?.invoiceNumber,
      item?.paymentMethod,
      item?.status,
      item?.projectData?.projectName,
      item?.projectData?.ownerName,
      item?.projectData?.quotationNumber,
      item?.projectData?.lpoNumber,
      item?.createdAt,
    ]

    return values.some((value) =>
      String(value || '')
        .toLowerCase()
        .includes(searchText),
    )
  })

  // =========================
  // Pagination
  // =========================
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage

  const currentItems = searchInvoice.slice(startIndex, endIndex)

  const totalPages = Math.max(1, Math.ceil(searchInvoice.length / itemsPerPage))

  // =========================
  // Delete Invoice
  // =========================
  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this invoice?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    })

    if (!result.isConfirmed) return

    try {
      await deleteInvoice(id).unwrap()
      toast.success('Invoice deleted successfully')
    } catch (error) {
      console.error(error)
      toast.error('Something went wrong')
    }
  }

  // =========================
  // Loading
  // =========================
  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <Spinner animation="border" />
      </div>
    )
  }

  // =========================
  // Error
  // =========================
  if (isError) {
    return <div className="text-center py-5 text-danger">Failed to load invoices</div>
  }

  return (
    <Row>
      <Col xl={12}>
        <Card>
          {/* HEADER */}
          <div className="d-flex card-header justify-content-between align-items-center flex-wrap gap-2">
            <CardTitle as={'h4'} className="mb-0">
              All Invoice List
            </CardTitle>

            <div className="d-flex align-items-center gap-2 flex-wrap">
              <Link href="/invoice/invoice-add" className="btn btn-sm btn-primary d-flex align-items-center">
                + Add Invoice
              </Link>

              {/* Search */}
              <div className="position-relative d-none d-md-block">
                <input
                  type="search"
                  className="form-control form-control-sm ps-4"
                  placeholder="Search..."
                  autoComplete="off"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setCurrentPage(1)
                  }}
                />

                <IconifyIcon icon="solar:magnifer-linear" className="position-absolute top-50 start-0 translate-middle-y ms-2 text-muted" />
              </div>
            </div>
          </div>

          {/* TABLE */}
          <CardBody className="p-0">
            <div className="table-responsive">
              <table className="table align-middle mb-0 table-hover table-bordered">
                <thead className="bg-light-subtle">
                  <tr>
                    <th className="text-nowrap">#</th>
                    <th className="text-nowrap">INV No.</th>
                    <th className="text-nowrap">QT/LPO No.</th>
                    <th className="text-nowrap">Project</th>
                    <th className="text-nowrap">Owner</th>
                    <th className="text-nowrap">Date</th>
                    <th className="text-nowrap">Grand Total</th>
                    <th className="text-nowrap">Received</th>
                    <th className="text-nowrap">Pending</th>
                    <th className="text-nowrap">Payment</th>
                    <th className="text-nowrap">Status</th>
                    <th className="text-nowrap">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {currentItems.length > 0 ? (
                    currentItems.map((item: any, index: number) => {
                      // =========================
                      // Calculations
                      // =========================
                      const calculations = (item?.items || []).reduce(
                        (
                          acc: {
                            subtotal: number
                            received: number
                          },
                          pItem: any,
                        ) => {
                          const totalAmount = Number(pItem?.totalAmount || 0)

                          const additionalCharges = Number(pItem?.additionalCharges || 0)

                          const gst = Number(pItem?.gst || 0)

                          const tax = Number(pItem?.tax || 0)

                          const discount = Number(pItem?.discount || 0)

                          const advanceAmount = Number(pItem?.advanceAmount || 0)

                          const firstInstallment = Number(pItem?.firstInstallment || 0)

                          const secondInstallment = Number(pItem?.secondInstallment || 0)

                          const thirdInstallment = Number(pItem?.thirdInstallment || 0)

                          const totalInstallments = advanceAmount + firstInstallment + secondInstallment + thirdInstallment

                          // subtotal
                          const subtotal = totalAmount + additionalCharges + tax + gst - discount - totalInstallments

                          // received
                          const received = additionalCharges + tax + gst - discount + totalInstallments

                          acc.subtotal += subtotal
                          acc.received += received

                          return acc
                        },
                        {
                          subtotal: 0,
                          received: 0,
                        },
                      )

                      const grandTotal = calculations.subtotal

                      const receivedAmount = calculations.received

                      const pendingAmount = grandTotal - receivedAmount

                      return (
                        <tr key={item?._id}>
                          {/* Serial */}
                          <td>{startIndex + index + 1}</td>

                          {/* Invoice Number */}
                          <td className="text-nowrap">{item?.invoiceNumber || '--'}</td>

                          {/* QT/LPO */}
                          <td className="text-nowrap">{item?.projectData?.quotationNumber || item?.projectData?.lpoNumber || '--'}</td>

                          {/* Project */}
                          <td className="fw-medium text-nowrap">{item?.projectData?.projectName || '--'}</td>

                          {/* Owner */}
                          <td className="text-nowrap">
                            <div className="d-flex align-items-center gap-2">
                              <div
                                className="rounded-circle bg-light text-black d-flex align-items-center justify-content-center"
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  fontSize: '14px',
                                  fontWeight: 600,
                                }}>
                                {item?.projectData?.ownerName?.charAt(0)?.toUpperCase() || 'U'}
                              </div>

                              <span>{item?.projectData?.ownerName || '--'}</span>
                            </div>
                          </td>

                          {/* Date */}
                          <td className="text-nowrap">{item?.createdAt?.replace(',', ' |')?.replace('am', 'AM')?.replace('pm', 'PM') || '--'}</td>

                          {/* Grand Total */}
                          <td className="text-nowrap fw-bold">₹{grandTotal.toLocaleString('en-IN')}</td>

                          {/* Received */}
                          <td className="text-nowrap bg-success text-white">₹{receivedAmount.toLocaleString('en-IN')}</td>

                          {/* Pending */}
                          <td className="text-nowrap bg-danger text-white">₹{pendingAmount.toLocaleString('en-IN')}</td>

                          {/* Payment */}
                          <td className="text-nowrap">{item?.paymentMethod || '--'}</td>

                          {/* Status */}
                          <td>
                            <span className={`badge bg-${getStatusBadge(item?.status)}`}>
                              {item?.status ? item.status.charAt(0).toUpperCase() + item.status.slice(1) : 'Pending'}
                            </span>
                          </td>

                          {/* Actions */}
                          <td>
                            <div className="d-flex gap-2">
                              {/* View */}
                              <Link href={`/invoice/invoice-details/${item?._id}`} className="btn btn-light btn-sm">
                                <IconifyIcon icon="solar:eye-broken" />
                              </Link>

                              {/* Edit */}
                              <Link href={`/invoice/invoice-edit/${item?._id}`} className="btn btn-soft-primary btn-sm">
                                <IconifyIcon icon="solar:pen-2-broken" />
                              </Link>

                              {/* Delete */}
                              <button
                                type="button"
                                disabled={deleteLoading}
                                className="btn btn-soft-danger btn-sm"
                                onClick={() => handleDelete(item?._id)}>
                                <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })
                  ) : (
                    <tr>
                      <td colSpan={12} className="text-center py-4">
                        No Invoices Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardBody>

          {/* FOOTER */}
          <CardFooter className="border-top">
            <nav>
              <ul className="pagination justify-content-end mb-0">
                {/* Previous */}
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" disabled={currentPage === 1} onClick={() => setCurrentPage((prev) => prev - 1)}>
                    Previous
                  </button>
                </li>

                {/* Pages */}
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
                  <button className="page-link" disabled={currentPage === totalPages} onClick={() => setCurrentPage((prev) => prev + 1)}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </CardFooter>
        </Card>
      </Col>
    </Row>
  )
}

export default InvoiceList
