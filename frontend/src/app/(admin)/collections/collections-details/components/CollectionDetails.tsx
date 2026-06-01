'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { useGetCollectionQuery } from '@/store/collectionApi'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React from 'react'
import { Card, CardBody, ProgressBar, Spinner } from 'react-bootstrap'

const CollectionDetails = () => {
  const params = useParams<{ id: string }>()

  const id = Array.isArray(params?.id) ? params.id[0] : params?.id

  const { data: collections = [], isLoading, isError } = useGetCollectionQuery()

  const data = collections.find((collection: any) => collection._id === id)

  console.log('data', data)

  // LOADING
  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    )
  }

  // ERROR
  if (isError) {
    return <div className="alert alert-danger">Failed to load collection details</div>
  }

  // NOT FOUND
  if (!data) {
    return <div className="alert alert-warning">Collection not found</div>
  }

  // DATE FORMAT
  const formatDateTime = (dateString: string) => {
    if (!dateString) return '--'

    const date = new Date(dateString)

    if (isNaN(date.getTime())) return '--'

    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // CALCULATIONS
  const totalAmount = Number(data.totalAmount || 0)

  const extraCharges = Number(data.additionalCharges || 0) + Number(data.tax || 0) + Number(data.gst || 0)

  const discountAmount = Number(data.discount || 0)

  const received =
    Number(data.advanceAmount || 0) + Number(data.firstInstallment || 0) + Number(data.secondInstallment || 0) + Number(data.thirdInstallment || 0)

  const subtotal = totalAmount + extraCharges - received - discountAmount
  const receivedAmount = received + extraCharges - discountAmount
  const pending = subtotal - receivedAmount

  // BADGE COLORS
  const priorityClass =
    data.priority === 'critical'
      ? 'danger'
      : data.priority === 'high'
        ? 'danger'
        : data.priority === 'medium'
          ? 'warning'
          : data.priority === 'low'
            ? 'success'
            : 'secondary'

  const statusClass =
    data.status === 'completed'
      ? 'success'
      : data.status === 'in_progress'
        ? 'primary'
        : data.status === 'pending'
          ? 'warning'
          : data.status === 'cancelled'
            ? 'danger'
            : 'secondary'

  return (
    <section className="container-fluid">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <Link href="/collections" className="btn btn-light border shadow-sm d-flex align-items-center">
          <IconifyIcon width={18} height={18} className="me-1" icon="bx:arrow-back" />
          Back
        </Link>

        <Link href="/invoice/invoice-list" className="btn btn-primary shadow-sm">
          <IconifyIcon icon="mdi:file-pdf-box" className="me-1" />
          Invoice List
        </Link>
      </div>

      {/* MAIN CARD */}
      <Card className="border-0 shadow rounded-4 overflow-hidden">
        <CardBody className="p-4">
          {/* TOP */}
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
            {/* LEFT */}
            <div>
              <h3 className="fw-bold text-dark mb-2">{data.projectName || '--'}</h3>

              <div className="d-flex flex-wrap gap-2">
                <span className="badge bg-light text-dark border px-3 py-2">📄 QT: {data.quotationNumber || 'N/A'}</span>

                <span className="badge bg-light text-dark border px-3 py-2">🧾 LPO: {data.lpoNumber || 'N/A'}</span>
              </div>
            </div>

            {/* RIGHT */}
            <div className="d-flex flex-wrap gap-2">
              {/* PRIORITY */}
              <span className={`badge bg-${priorityClass} px-3 py-2 text-uppercase`}>{data.priority || '--'}</span>

              {/* STATUS */}
              <span className={`badge bg-${statusClass} px-3 py-2 text-uppercase`}>{data.status || '--'}</span>
            </div>
          </div>

          {/* PROGRESS */}
          <div className="mb-5">
            <div className="d-flex justify-content-between mb-2">
              <span className="fw-semibold">Project Progress</span>

              <span className="fw-semibold">{Number(data.progress || 0)}%</span>
            </div>

            <ProgressBar
              now={Number(data.progress || 0)}
              variant={Number(data.progress || 0) < 30 ? 'danger' : Number(data.progress || 0) <= 70 ? 'warning' : 'success'}
              style={{ height: '12px' }}
            />
          </div>

          {/* DETAILS */}
          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <small className="text-muted d-block mb-1">Assign Member</small>

                <div className="fw-semibold">{Array.isArray(data.assignedTo) ? data.assignedTo.join(', ') : data.assignedTo || '--'}</div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <small className="text-muted d-block mb-1">Due Date</small>

                <div className="fw-semibold">{formatDateTime(data.dueDate)}</div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <small className="text-muted d-block mb-1">Project Owner</small>

                <div className="fw-semibold">{data.ownerName || '--'}</div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <small className="text-muted d-block mb-1">Mobile</small>

                <div className="fw-semibold">{data.ownerMobile || '--'}</div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <small className="text-muted d-block mb-1">Email</small>

                <div className="fw-semibold">{data.ownerEmail || '--'}</div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <small className="text-muted d-block mb-1">Owner Address</small>

                <div className="fw-semibold">{data.ownerAddress || '--'}</div>
              </div>
            </div>
          </div>

          {/* FINANCIAL */}
          <div>
            <h4 className="fw-bold mb-4">Financial Details</h4>

            <div className="row g-4">
              {/* TOTAL */}
              <div className="col-md-4">
                <div className="p-4 rounded-4 border bg-light h-100">
                  <small className="text-muted">Total Cost</small>

                  <h4 className="fw-bold mt-2 mb-0">₹ {totalAmount.toLocaleString('en-IN')}</h4>
                </div>
              </div>

              {/* ADVANCE */}
              <div className="col-md-4">
                <div className="p-4 rounded-4 border bg-light h-100">
                  <small className="text-muted">Advance Amount</small>

                  <h4 className="fw-bold mt-2 mb-0">₹ {Number(data.advanceAmount || 0).toLocaleString('en-IN')}</h4>
                </div>
              </div>

              {/* SUBTOTAL */}
              <div className="col-md-4">
                <div className="p-4 rounded-4 border bg-primary-subtle h-100">
                  <small className="text-muted">Subtotal</small>

                  <h4 className="fw-bold text-primary mt-2 mb-0">₹ {subtotal.toLocaleString('en-IN')}</h4>
                </div>
              </div>

              {/* RECEIVED */}
              <div className="col-md-6">
                <div className="p-4 rounded-4 border bg-success-subtle h-100">
                  <small className="text-muted">Received Amount</small>

                  <h3 className="fw-bold text-success mt-2 mb-0">₹ {receivedAmount.toLocaleString('en-IN')}</h3>
                </div>
              </div>

              {/* PENDING */}
              <div className="col-md-6">
                <div className="p-4 rounded-4 border bg-danger-subtle h-100">
                  <small className="text-muted">Pending Amount</small>

                  <h3 className="fw-bold text-danger mt-2 mb-0">₹ {pending.toLocaleString('en-IN')}</h3>
                </div>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </section>
  )
}

export default CollectionDetails
