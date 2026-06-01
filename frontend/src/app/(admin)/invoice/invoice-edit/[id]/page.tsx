'use client'

import { Alert, Card, CardBody, Col, Row } from 'react-bootstrap'
import CustomFlatpickr from '@/components/CustomFlatpickr'
import PageTItle from '@/components/PageTItle'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { useGetCollectionQuery } from '@/store/collectionApi'
import { useGetInvoiceByIdQuery, useUpdateInvoiceMutation } from '@/store/invoiceApi'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { useParams, useRouter } from 'next/navigation'

type IssuedFromType = {
  name: string
  email: string
  address: string
  phone: string
}

type FormDataType = {
  _id: string
  projectId: string
  projectName?: string
  invoiceNumber: string
  quotationNumber: string
  lpoNumber?: string
  totalAmount: string | number
  issueDate: string
  dueDate: string
  status: string
  paymentMethod: string

  issuedFrom: IssuedFromType

  ownerName: string
  ownerMobile: string
  ownerEmail: string
  ownerAddress: string

  advanceAmount: string | number
  additionalCharges: string | number
  tax: string | number
  gst: string | number
  discount: string | number

  pendingAmount: string | number
  receivedAmount: string | number

  paymentDate: string

  firstInstallment: string | number
  secondInstallment: string | number
  thirdInstallment: string | number

  assignedTo: string
  progress: string
  duration: string
}

const initialState: FormDataType = {
  _id: '',
  projectId: '',
  projectName: '',
  invoiceNumber: '',
  quotationNumber: '',
  lpoNumber: '',
  totalAmount: '',
  issueDate: '',
  dueDate: '',
  status: 'pending',
  paymentMethod: '',

  issuedFrom: {
    name: '',
    email: '',
    address: '',
    phone: '',
  },

  ownerName: '',
  ownerMobile: '',
  ownerEmail: '',
  ownerAddress: '',

  advanceAmount: '',
  additionalCharges: '',
  tax: '',
  gst: '',
  discount: '',

  pendingAmount: '',
  receivedAmount: '',

  paymentDate: '',

  firstInstallment: '',
  secondInstallment: '',
  thirdInstallment: '',

  assignedTo: '',
  progress: '',
  duration: '',
}

const InvoiceEditPage = () => {
  const params = useParams()
  const router = useRouter()

  const invoiceId = params?.id as string

  const [formData, setFormData] = useState<FormDataType>(initialState)

  const { data: invoiceData, isLoading: invoiceLoading } = useGetInvoiceByIdQuery(invoiceId)

  const { data: collectionData = [], isLoading, isError } = useGetCollectionQuery(undefined)

  const [updateInvoice, { isLoading: updateLoading }] = useUpdateInvoiceMutation()

  // =========================
  // Set Invoice Data
  // =========================
  useEffect(() => {
    if (invoiceData) {
      setFormData({
        ...initialState,
        ...invoiceData,

        issuedFrom: {
          ...initialState.issuedFrom,
          ...(invoiceData?.issuedFrom || {}),
        },
      })
    }
  }, [invoiceData])

  // =========================
  // Handle Change
  // =========================
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // =========================
  // Nested Change
  // =========================
  const handleIssuedFromChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,

      issuedFrom: {
        ...prev.issuedFrom,
        [name]: value,
      },
    }))
  }

  // =========================
  // Project Change
  // =========================
  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedProject = collectionData.find((project: any) => project._id === e.target.value)

    if (!selectedProject) return

    setFormData((prev) => ({
      ...prev,

      projectId: selectedProject?._id || '',
      projectName: selectedProject?.projectName || '',

      quotationNumber: selectedProject?.quotationNumber || '',
      lpoNumber: selectedProject?.lpoNumber || '',

      ownerName: selectedProject?.ownerName || '',
      ownerMobile: selectedProject?.ownerMobile || '',
      ownerEmail: selectedProject?.ownerEmail || '',
      ownerAddress: selectedProject?.ownerAddress || '',

      totalAmount: selectedProject?.totalAmount || '',

      advanceAmount: selectedProject?.advanceAmount || '',
      firstInstallment: selectedProject?.firstInstallment || '',
      secondInstallment: selectedProject?.secondInstallment || '',
      thirdInstallment: selectedProject?.thirdInstallment || '',

      additionalCharges: selectedProject?.additionalCharges || '',

      tax: selectedProject?.tax || '',
      gst: selectedProject?.gst || '',
      discount: selectedProject?.discount || '',

      paymentMethod: selectedProject?.paymentMethod || '',
    }))
  }

  // =========================
  // Calculations
  // =========================
  const calculations = useMemo(() => {
    const totalAmount = Number(formData.totalAmount) || 0
    const additionalCharges = Number(formData.additionalCharges) || 0
    const tax = Number(formData.tax) || 0
    const gst = Number(formData.gst) || 0
    const discount = Number(formData.discount) || 0

    const advanceAmount = Number(formData.advanceAmount) || 0
    const firstInstallment = Number(formData.firstInstallment) || 0
    const secondInstallment = Number(formData.secondInstallment) || 0
    const thirdInstallment = Number(formData.thirdInstallment) || 0

    const totalInstallments = advanceAmount + firstInstallment + secondInstallment + thirdInstallment

    const grandTotal = totalAmount + additionalCharges + tax + gst - discount

    const received = totalInstallments

    const pending = grandTotal - received

    return {
      grandTotal,
      received,
      pending,
    }
  }, [formData])

  // =========================
  // Submit
  // =========================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const payload = {
        ...formData,

        receivedAmount: calculations.received,
        pendingAmount: calculations.pending,

        // IMPORTANT FIX
        issuedFrom: {
          name: formData.issuedFrom.name,
          email: formData.issuedFrom.email,
          address: formData.issuedFrom.address,
          phone: formData.issuedFrom.phone,
        },
      }

      await updateInvoice(payload).unwrap()

      toast.success('Invoice updated successfully')

      router.push('/invoice/invoice-list')
    } catch (error) {
      console.error(error)
      toast.error('Something went wrong')
    }
  }

  // =========================
  // Loading
  // =========================
  if (isLoading || invoiceLoading) {
    return <h4 className="text-center py-5">Loading...</h4>
  }

  // =========================
  // Error
  // =========================
  if (isError) {
    return <h4 className="text-center py-5 text-danger">Failed to load data</h4>
  }

  return (
    <>
      <PageTItle title="INVOICE EDIT" />

      <Row className="justify-content-center">
        <Col lg={10}>
          <Card>
            <CardBody>
              <form onSubmit={handleSubmit}>
                <Row className="justify-content-between mb-4">
                  <Col lg={5}>
                    <div className="mb-3">
                      <label className="form-label">Select Project</label>

                      <select className="form-select" value={formData.projectId} onChange={handleProjectChange}>
                        <option value="">Select Project</option>

                        {collectionData?.map((project: any) => (
                          <option key={project._id} value={project._id}>
                            {project.projectName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">QT No / LPO No</label>

                      <input type="text" className="form-control" value={formData.quotationNumber || formData.lpoNumber} disabled />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Total Amount</label>

                      <input type="number" className="form-control" name="totalAmount" value={formData.totalAmount} disabled />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Status</label>

                      <select name="status" className="form-select" value={formData.status} onChange={handleChange}>
                        <option value="">Select Status</option>
                        <option value="paid">💰 Paid</option>
                        <option value="pending">⏳ Pending</option>
                        <option value="cancel">❌ Cancel</option>
                      </select>
                    </div>
                  </Col>

                  <Col lg={5}>
                    <div className="mb-3">
                      <label className="form-label">Invoice Number</label>

                      <input type="text" className="form-control" name="invoiceNumber" value={formData.invoiceNumber} onChange={handleChange} />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Issue Date</label>

                      <CustomFlatpickr
                        className="form-control"
                        placeholder="Select Date"
                        options={{ enableTime: false }}
                        value={formData.issueDate}
                        onChange={(_, dateStr) =>
                          setFormData((prev) => ({
                            ...prev,
                            issueDate: dateStr,
                          }))
                        }
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Due Date</label>

                      <CustomFlatpickr
                        className="form-control"
                        placeholder="Select Date"
                        options={{ enableTime: false }}
                        value={formData.dueDate}
                        onChange={(_, dateStr) =>
                          setFormData((prev) => ({
                            ...prev,
                            dueDate: dateStr,
                          }))
                        }
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Payment Method</label>

                      <input type="text" className="form-control" value={formData.paymentMethod} disabled />
                    </div>
                  </Col>
                </Row>

                <hr />

                {/* Sender From */}
                <Row className="justify-content-between mb-4">
                  <Col lg={5}>
                    <h4 className="mb-3">Sender From</h4>

                    <div className="mb-3">
                      <label className="form-label">Sender Name</label>

                      <input type="text" className="form-control" name="name" value={formData.issuedFrom.name} onChange={handleIssuedFromChange} />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Sender Address</label>

                      <textarea
                        className="form-control"
                        rows={3}
                        name="address"
                        value={formData.issuedFrom.address}
                        onChange={handleIssuedFromChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Sender Phone</label>

                      <input type="text" className="form-control" name="phone" value={formData.issuedFrom.phone} onChange={handleIssuedFromChange} />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Sender Email</label>

                      <input type="email" className="form-control" name="email" value={formData.issuedFrom.email} onChange={handleIssuedFromChange} />
                    </div>
                  </Col>

                  <Col lg={5}>
                    <h4 className="mb-3">Sender To</h4>

                    <div className="mb-3">
                      <label className="form-label">Sender Name</label>

                      <input type="text" className="form-control" value={formData.ownerName} disabled />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Sender Address</label>

                      <textarea className="form-control" rows={3} value={formData.ownerAddress} disabled />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Sender Phone</label>

                      <input type="text" className="form-control" value={formData.ownerMobile} disabled />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Sender Email</label>

                      <input type="text" className="form-control" value={formData.ownerEmail} disabled />
                    </div>
                  </Col>
                </Row>

                {/* Installments */}
                <Row className="mb-2">
                  <Col lg={12}>
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Advance Amount</th>
                          <th>1st Amount</th>
                          <th>2nd Amount</th>
                          <th>3rd Amount</th>
                        </tr>
                      </thead>

                      <tbody>
                        <tr>
                          <td>
                            <input type="text" className="form-control" value={formData.advanceAmount} disabled />
                          </td>

                          <td>
                            <input type="number" className="form-control" value={formData.firstInstallment} disabled />
                          </td>

                          <td>
                            <input type="number" className="form-control" value={formData.secondInstallment} disabled />
                          </td>

                          <td>
                            <input type="number" className="form-control" value={formData.thirdInstallment} disabled />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </Col>
                </Row>

                {/* Totals */}
                <Row className="justify-content-end">
                  <Col lg={4}>
                    <label className="form-label text-dark">Additional Charges :</label>

                    <div className="input-group mb-3">
                      <span className="input-group-text fs-20 bg-light text-dark">
                        <IconifyIcon icon="bx:rupee" />
                      </span>

                      <input type="text" className="form-control" value={formData.additionalCharges} disabled />
                    </div>

                    <label className="form-label text-dark">Estimated Tax :</label>

                    <div className="input-group mb-3">
                      <span className="input-group-text fs-20 bg-light text-dark">
                        <IconifyIcon icon="bx:rupee" />
                      </span>

                      <input type="number" className="form-control" value={formData.tax} disabled />
                    </div>

                    <label className="form-label text-dark">GST :</label>

                    <div className="input-group mb-3">
                      <span className="input-group-text fs-20 bg-light text-dark">
                        <IconifyIcon icon="bx:rupee" />
                      </span>

                      <input type="number" className="form-control" value={formData.gst} disabled />
                    </div>

                    <label className="form-label text-dark">Discount :</label>

                    <div className="input-group mb-3">
                      <span className="input-group-text fs-20 bg-light text-dark">
                        <IconifyIcon icon="bx:rupee" />
                      </span>

                      <input type="number" className="form-control" value={formData.discount} disabled />
                    </div>

                    <div className="border-top">
                      <label className="form-label text-dark pt-3">Grand Amount :</label>

                      <div className="input-group mb-3">
                        <span className="input-group-text fs-20 bg-light text-dark">
                          <IconifyIcon icon="bx:rupee" />
                        </span>

                        <input type="text" className="form-control" value={calculations.grandTotal} disabled />
                      </div>
                    </div>
                  </Col>
                </Row>

                <div className="text-end">
                  <button type="submit" className="btn btn-primary" disabled={updateLoading}>
                    {updateLoading ? 'Updating...' : 'Update Invoice'}
                  </button>
                </div>
              </form>

              <Row className="mt-4">
                <Col lg={12}>
                  <Alert className="alert-danger alert-icon p-2">
                    <div className="d-flex align-items-center">
                      <div className="avatar-sm rounded bg-danger d-flex justify-content-center align-items-center fs-18 me-2">
                        <IconifyIcon icon="bx-info-circle" className="text-white" />
                      </div>

                      <div className="flex-grow-1">All accounts are to be paid within 7 days from receipt of invoice.</div>
                    </div>
                  </Alert>
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default InvoiceEditPage
